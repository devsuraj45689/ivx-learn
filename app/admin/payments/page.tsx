import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { listApplications } from "@/lib/applications";
import { listPayments, paymentTotals } from "@/lib/payments";
import { formatInr } from "@/lib/money";
import { paymentKindLabels, type PaymentKind } from "@/lib/payment-types";
import { getCourse } from "@/data/courses";

export default async function PaymentsPage({ searchParams }: PageProps<"/admin/payments">) {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");

  const params = await searchParams;
  const kindFilter = typeof params.kind === "string" ? params.kind : "all";
  const [payments, applications] = await Promise.all([listPayments(), listApplications()]);
  const byId = new Map(applications.map((row) => [row.id, row]));
  const money = paymentTotals(payments);
  const filtered =
    kindFilter === "collected" || kindFilter === "refund"
      ? payments.filter((row) => row.kind === kindFilter)
      : payments;

  return (
    <div className="mx-auto max-w-6xl">
      <p className="kicker text-muted">Money</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Payments</h1>
      <p className="mt-2 text-sm text-muted">Collected enrollments and refunds recorded from WhatsApp / PhonePe.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-elevated p-5">
          <p className="text-sm text-muted">Collected</p>
          <p className="mt-2 text-2xl font-semibold">{formatInr(money.collected)}</p>
        </div>
        <div className="rounded-2xl border border-line bg-elevated p-5">
          <p className="text-sm text-muted">Refunded</p>
          <p className="mt-2 text-2xl font-semibold">{formatInr(money.refunded)}</p>
        </div>
        <div className="rounded-2xl border border-line bg-elevated p-5">
          <p className="text-sm text-muted">Net</p>
          <p className="mt-2 text-2xl font-semibold">{formatInr(money.net)}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <KindLink href="/admin/payments" active={kindFilter === "all"}>
          All ({payments.length})
        </KindLink>
        <KindLink href="/admin/payments?kind=collected" active={kindFilter === "collected"}>
          Collected ({payments.filter((row) => row.kind === "collected").length})
        </KindLink>
        <KindLink href="/admin/payments?kind=refund" active={kindFilter === "refund"}>
          Refunds ({payments.filter((row) => row.kind === "refund").length})
        </KindLink>
      </div>

      {filtered.length ? (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-elevated">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead className="border-b border-line bg-ink">
              <tr>
                <th className="px-4 py-3 font-semibold text-muted">Date</th>
                <th className="px-4 py-3 font-semibold text-muted">Person</th>
                <th className="px-4 py-3 font-semibold text-muted">Course</th>
                <th className="px-4 py-3 font-semibold text-muted">Type</th>
                <th className="px-4 py-3 font-semibold text-muted">Method</th>
                <th className="px-4 py-3 font-semibold text-muted">Reference</th>
                <th className="px-4 py-3 font-semibold text-muted">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const lead = byId.get(row.applicationId);
                return (
                  <tr key={row.id} className="border-b border-line last:border-0">
                    <td className="whitespace-nowrap px-4 py-3 text-muted">
                      {new Date(row.createdAt).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-3">
                      {lead ? (
                        <Link href={`/admin/applications/${lead.id}`} className="hover:underline">
                          {lead.name}
                        </Link>
                      ) : (
                        row.applicationId
                      )}
                      <p className="text-muted">{lead?.email ?? ""}</p>
                    </td>
                    <td className="px-4 py-3">
                      {(lead && (getCourse(lead.course)?.shortName ?? lead.course)) || "—"}
                    </td>
                    <td className="px-4 py-3">{paymentKindLabels[row.kind as PaymentKind]}</td>
                    <td className="px-4 py-3">{row.method || "—"}</td>
                    <td className="px-4 py-3">{row.reference || "—"}</td>
                    <td className={`px-4 py-3 ${row.kind === "refund" ? "text-[#c43131]" : ""}`}>
                      {row.kind === "refund" ? "−" : ""}
                      {formatInr(row.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-8 text-muted">No payments yet.</p>
      )}
    </div>
  );
}

function KindLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-3 py-1 text-sm ${
        active ? "border-accent bg-accent text-on-accent" : "border-line text-paper hover:border-accent"
      }`}
    >
      {children}
    </Link>
  );
}
