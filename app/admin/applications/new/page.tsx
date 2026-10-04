import { redirect } from "next/navigation";
import { AddLeadForm } from "@/components/admin/AddLeadForm";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewApplicationPage() {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");

  return (
    <div className="mx-auto max-w-3xl">
      <ButtonLink href="/admin/applications" variant="ghost" size="sm" className="px-0">
        ← Applications
      </ButtonLink>
      <p className="kicker mt-6 text-muted">Applications</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Add lead</h1>
      <p className="mt-2 text-muted">
        Use this for referrals and anyone who did not apply through the website form.
      </p>
      <div className="mt-8">
        <AddLeadForm />
      </div>
    </div>
  );
}
