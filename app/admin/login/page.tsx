import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { adminConfigured, getAdminEmail } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await getAdminEmail()) redirect("/admin");

  return (
    <div className="mx-auto max-w-md">
      <p className="kicker text-muted">Staff only</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Admin login</h1>
      <p className="mt-3 text-muted">Dashboard, applications, and payments.</p>
      <div className="mt-8">
        <AdminLoginForm configured={adminConfigured()} />
      </div>
    </div>
  );
}
