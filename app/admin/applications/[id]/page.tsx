import { notFound, redirect } from "next/navigation";
import { LeadActions } from "@/components/admin/LeadActions";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin-auth";
import { getApplication } from "@/lib/applications";
import {
  batchLabels,
  experienceLabels,
  sourceLabels,
  statusLabels,
} from "@/lib/application-types";
import { getCourse } from "@/data/courses";
import { listPaymentsForApplication, paymentTotals } from "@/lib/payments";
import { formatInr } from "@/lib/money";
import { paymentKindLabels } from "@/lib/payment-types";

type Props = PageProps<"/admin/applications/[id]">;

function display(value: string) {
  return value.trim() ? value : "—";
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-line py-3 last:border-0">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 whitespace-pre-wrap break-words">{display(value)}</p>
    </div>
  );
}

export default async function ApplicationDetailPage({ params }: Props) {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");

  const { id } = await params;
  const row = await getApplication(id);
  if (!row) notFound();

  const payments = await listPaymentsForApplication(id);
  const money = paymentTotals(payments);
  const course = getCourse(row.course)?.shortName ?? row.course;
  const source =
    row.source === "referral" && row.referrer
      ? `${sourceLabels[row.source] ?? row.source} · ${row.referrer}`
      : (sourceLabels[row.source] ?? row.source);
  const whatsappDigits = row.whatsapp.replace(/\D/g, "");
  const whatsappHref = whatsappDigits.length >= 10 ? `https://wa.me/${whatsappDigits}` : null;

  return (
    <div className="mx-auto max-w-3xl">
      <ButtonLink href="/admin/applications" variant="ghost" size="sm" className="px-0">
        ← Applications
      </ButtonLink>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="kicker text-muted">{row.archived ? "Archived" : statusLabels[row.status]}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">{row.name || "Untitled lead"}</h1>
          <p className="mt-2 text-sm text-muted">{source}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {row.email ? (
            <ButtonLink href={`mailto:${row.email}`} variant="secondary" size="sm">
              Email
            </ButtonLink>
          ) : null}
          {whatsappHref ? (
            <ButtonLink href={whatsappHref} variant="secondary" size="sm">
              WhatsApp
            </ButtonLink>
          ) : null}
          <ButtonLink href={`/admin/applications/${row.id}/refund`} variant="secondary" size="sm">
            Refund
          </ButtonLink>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-elevated px-5">
        <Field label="Email" value={row.email} />
        <Field label="WhatsApp" value={row.whatsapp} />
        <Field label="Course" value={course} />
        <Field label="Preferred batch" value={batchLabels[row.preferredBatch] ?? row.preferredBatch} />
        <Field label="Experience" value={experienceLabels[row.experienceLevel] ?? row.experienceLevel} />
        <Field label="Current role" value={row.currentRole} />
        <Field label="Programming experience" value={row.programmingExperience} />
        <Field label="Product experience" value={row.productExperience} />
        <Field label="What they want to build" value={row.goal} />
        <Field label="Why they want to join" value={row.whyJoin} />
        <Field label="Weekly time" value={row.weeklyCommitment} />
        <Field label="GitHub" value={row.github} />
        <Field label="LinkedIn" value={row.linkedin} />
        <Field label="Portfolio" value={row.portfolio} />
        <Field label="Drive backup" value={row.driveBackup ? "Yes" : "No"} />
        <Field label="Created" value={new Date(row.createdAt).toLocaleString("en-IN")} />
        <Field label="Updated" value={new Date(row.updatedAt).toLocaleString("en-IN")} />
        <Field label="ID" value={row.id} />
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-elevated p-5">
        <h2 className="text-lg font-semibold tracking-tight">Payments</h2>
        <p className="mt-1 text-sm text-muted">
          Collected {formatInr(money.collected)} · Refunded {formatInr(money.refunded)} · Net{" "}
          {formatInr(money.net)}
        </p>
        {payments.length ? (
          <ul className="mt-4 divide-y divide-line">
            {payments.map((payment) => (
              <li key={payment.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <div>
                  <p className="font-medium">{paymentKindLabels[payment.kind]}</p>
                  <p className="text-muted">
                    {payment.method}
                    {payment.reference ? ` · ${payment.reference}` : ""}
                  </p>
                </div>
                <p className={payment.kind === "refund" ? "text-[#c43131]" : ""}>
                  {payment.kind === "refund" ? "−" : ""}
                  {formatInr(payment.amount)}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted">No payments recorded yet.</p>
        )}
      </div>

      <div className="mt-8">
        <LeadActions row={row} />
      </div>
    </div>
  );
}
