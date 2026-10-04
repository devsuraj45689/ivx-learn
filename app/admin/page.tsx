import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { listApplications } from "@/lib/applications";
import { applicationStatuses, sourceLabels, statusLabels } from "@/lib/application-types";
import { listPayments, paymentTotals } from "@/lib/payments";
import { formatInr } from "@/lib/money";
import { getCourse } from "@/data/courses";
import { countCreatedSince } from "@/lib/admin-list";
import { allowLocalDataStore, remoteLeadBackupConfigured, requireRemoteLeadBackup } from "@/lib/runtime";

function startOfWeek(date: Date) {
  const copy = new Date(date);
  const day = copy.getDay();
  const diff = day === 0 ? 6 : day - 1;
  copy.setHours(0, 0, 0, 0);
  copy.setDate(copy.getDate() - diff);
  return copy;
}

function weekKey(date: Date) {
  return startOfWeek(date).toISOString().slice(0, 10);
}

function weekLabel(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export default async function AdminDashboardPage() {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");

  const [applications, payments] = await Promise.all([listApplications(), listPayments()]);
  const active = applications.filter((row) => !row.archived);
  const newThisWeek = countCreatedSince(
    active.map((row) => row.createdAt),
    7 * 24 * 60 * 60 * 1000,
  );
  const paidOrBatch = active.filter((row) => row.status === "paid" || row.status === "in_batch").length;
  const money = paymentTotals(payments);
  const conversion = active.length ? Math.round((paidOrBatch / active.length) * 100) : 0;
  const durable = remoteLeadBackupConfigured() || allowLocalDataStore();
  const needsSheet = requireRemoteLeadBackup() && !remoteLeadBackupConfigured();

  const statusCounts = applicationStatuses.map((status) => ({
    label: statusLabels[status],
    value: active.filter((row) => row.status === status).length,
  }));

  const sourceCounts = Object.entries(
    active.reduce<Record<string, number>>((acc, row) => {
      const key = sourceLabels[row.source] ?? row.source;
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([label, value]) => ({ label, value }));

  const courseCounts = Object.entries(
    active.reduce<Record<string, number>>((acc, row) => {
      const key = getCourse(row.course)?.shortName ?? row.course ?? "Unsure";
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([label, value]) => ({ label, value }));

  const now = startOfWeek(new Date());
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const start = new Date(now);
    start.setDate(start.getDate() - (7 - i) * 7);
    return weekKey(start);
  });
  const byWeek = weeks.map((key) => ({
    label: weekLabel(key),
    value: applications.filter((row) => weekKey(new Date(row.createdAt)) === key).length,
  }));

  return (
    <div className="mx-auto max-w-6xl">
      <p className="kicker text-muted">Overview</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-sm text-muted">Pipeline, enrollments, and money collected.</p>
      {needsSheet ? (
        <p className="mt-4 rounded-xl border border-[#c43131]/40 bg-[#c43131]/10 px-4 py-3 text-sm">
          Production apply is paused until GOOGLE_SHEETS_WEBHOOK_URL is set. Local JSON will not survive a serverless deploy.
        </p>
      ) : !durable ? (
        <p className="mt-4 rounded-xl border border-line px-4 py-3 text-sm text-muted">
          Leads are only on this machine&apos;s disk. Set the Google Sheet webhook before you rely on this board in production.
        </p>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Active leads" value={String(active.length)} hint={`${newThisWeek} new this week`} />
        <Stat label="Paid or in batch" value={String(paidOrBatch)} hint={`${conversion}% of active leads`} />
        <Stat label="Collected" value={formatInr(money.collected)} hint={`${formatInr(money.refunded)} refunded`} />
        <Stat label="Net" value={formatInr(money.net)} hint="Collected minus refunds" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Applications by week">
          <ColumnChart items={byWeek} />
        </ChartCard>
        <ChartCard title="Pipeline">
          <BarList items={statusCounts} />
        </ChartCard>
        <ChartCard title="Source">
          <BarList items={sourceCounts} />
        </ChartCard>
        <ChartCard title="Course interest">
          <BarList items={courseCounts} />
        </ChartCard>
      </div>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-line bg-elevated p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-muted">{hint}</p>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-elevated p-5">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function BarList({ items }: { items: { label: string; value: number }[] }) {
  const max = Math.max(...items.map((item) => item.value), 1);
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.label}>
          <div className="flex justify-between text-sm">
            <span>{item.label}</span>
            <span className="text-muted">{item.value}</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-line">
            <div
              className="h-2 rounded-full bg-accent"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ColumnChart({ items }: { items: { label: string; value: number }[] }) {
  const max = Math.max(...items.map((item) => item.value), 1);
  return (
    <div>
      <div className="flex h-40 items-end gap-2">
        {items.map((item) => (
          <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div
              className="w-full max-w-8 rounded-t-md bg-accent"
              style={{ height: `${Math.max(6, (item.value / max) * 100)}%` }}
              title={`${item.label}: ${item.value}`}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        {items.map((item) => (
          <p key={item.label} className="type-fine min-w-0 flex-1 truncate text-center text-muted">
            {item.label}
          </p>
        ))}
      </div>
    </div>
  );
}
