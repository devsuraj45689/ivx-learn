import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminEmail } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const email = await getAdminEmail();
  return <AdminShell email={email}>{children}</AdminShell>;
}
