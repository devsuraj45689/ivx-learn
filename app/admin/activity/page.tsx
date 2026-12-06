import { redirect } from "next/navigation";
import { activitySnapshot } from "@/lib/activity";
import { requireAdmin } from "@/lib/admin-auth";
import { allowLocalDataStore } from "@/lib/runtime";

const pageLabels: Record<string, string> = {
  "/": "Home",
  "/courses": "Programs",
  "/courses/30-day-ai-saas": "Build & Ship",
  "/courses/ai-product-engineer": "Build & Become",
  "/about": "About",
  "/curriculum": "Compare programs",
  "/faq": "FAQ",
  "/apply": "Apply",
  "/apply/success": "Apply success",
  "/talk": "Talk to us",
  "/join": "Join",
  "/privacy": "Privacy",
  "/terms": "Terms",
  "/refund": "Refund",
  other: "Other public pages",
};

const eventLabels: Record<string, string> = {
  course_view: "Program page opened",
  curriculum_view: "Curriculum opened",
  faq_open: "FAQ question opened",
  hero_cta_click: "Homepage button",
  course_cta_click: "Program card button",
  program_selected: "Program chosen on the form",
  whatsapp_click: "Talk to us",
  telegram_click: "Join on Telegram",
  apply_click: "Apply button",
  application_started: "Apply form opened",
  application_submitted: "Apply form submitted",
  application_failed: "Apply form error",
  enrollment_intent: "Apply page opened",
  enquiry_view: "Talk page opened",
  join_view: "Join page opened",
};

function labelFor(key: string) {
  const [name, detail] = key.split(":");
  const base = eventLabels[name ?? ""] ?? name;
  return detail ? `${base} · ${detail}` : base;
}

export default async function ActivityPage() {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");

  const stats = await activitySnapshot();
  const maxPage = Math.max(...stats.pageRows.map((row) => row.views), 1);
  const durable = allowLocalDataStore() || process.env.NODE_ENV !== "production";

  return (
    <div className="mx-auto max-w-6xl">
      <p className="kicker text-muted">Activity</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Site activity</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Visit and action counts only. These numbers are not tied to a name, email, phone number, or IP address.
      </p>
      {!durable ? (
        <p className="mt-4 rounded-xl border border-line px-4 py-3 text-sm text-muted">
          Counts are stored on this server&apos;s disk. A serverless host will not keep them unless the app has a persistent disk.
        </p>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Page visits" value={String(stats.totalViews)} hint={`${stats.todayViews} today`} />
        <Stat label="Forms opened" value={String(stats.form.started)} hint="Apply form started" />
        <Stat
          label="Forms submitted"
          value={String(stats.form.submitted)}
          hint={`${stats.form.failed} stopped by a validation error`}
        />
      </div>

      <section className="mt-8 rounded-2xl border border-line bg-elevated p-5">
        <h2 className="text-lg font-semibold tracking-tight">Visits by day</h2>
        <div className="mt-5 flex h-40 items-end gap-2">
          {stats.days.map((day) => (
            <div key={day.key} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <div
                className="w-full max-w-8 rounded-t-md bg-accent"
                style={{
                  height: `${Math.max(6, (day.views / Math.max(...stats.days.map((item) => item.views), 1)) * 100)}%`,
                }}
                title={`${day.key}: ${day.views}`}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          {stats.days.map((day) => (
            <p key={day.key} className="type-fine min-w-0 flex-1 truncate text-center text-muted">
              {day.key.slice(5)}
            </p>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-elevated p-5">
          <h2 className="text-lg font-semibold tracking-tight">Visits by page</h2>
          <ul className="mt-5 space-y-3">
            {stats.pageRows.map((row) => (
              <li key={row.path}>
                <div className="flex justify-between gap-3 text-sm">
                  <span>{pageLabels[row.path] ?? row.path}</span>
                  <span className="text-muted">{row.views}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-line">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${(row.views / maxPage) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-elevated p-5">
          <h2 className="text-lg font-semibold tracking-tight">What people explore</h2>
          {stats.eventRows.length ? (
            <ul className="mt-5 space-y-3">
              {stats.eventRows.map((row) => (
                <li key={row.key} className="flex justify-between gap-3 text-sm">
                  <span>{labelFor(row.key)}</span>
                  <span className="text-muted">{row.count}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-muted">No actions recorded yet. Counts appear after someone uses the public site.</p>
          )}
        </section>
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
