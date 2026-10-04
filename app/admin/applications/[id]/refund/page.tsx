import { notFound, redirect } from "next/navigation";
import { RefundForm } from "@/components/admin/RefundForm";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin-auth";
import { getApplication } from "@/lib/applications";
import { listPaymentsForApplication, paymentTotals } from "@/lib/payments";
import { formatInr } from "@/lib/money";

type Props = PageProps<"/admin/applications/[id]/refund">;

export default async function RefundPage({ params }: Props) {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");

  const { id } = await params;
  const row = await getApplication(id);
  if (!row) notFound();

  const money = paymentTotals(await listPaymentsForApplication(id));

  return (
    <div className="mx-auto max-w-xl">
      <ButtonLink href={`/admin/applications/${id}`} variant="ghost" size="sm" className="px-0">
        ← {row.name || "Application"}
      </ButtonLink>
      <p className="kicker mt-6 text-muted">Payments</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Record refund</h1>
      <p className="mt-2 text-muted">
        Collected {formatInr(money.collected)} · already refunded {formatInr(money.refunded)} · net{" "}
        {formatInr(money.net)}.
      </p>
      <div className="mt-8">
        <RefundForm applicationId={id} />
      </div>
    </div>
  );
}
