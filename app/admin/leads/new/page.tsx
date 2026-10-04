import { redirect } from "next/navigation";

export default function LegacyNewLeadPage() {
  redirect("/admin/applications/new");
}
