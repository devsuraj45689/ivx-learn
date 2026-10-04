import { redirect } from "next/navigation";

type Props = PageProps<"/admin/leads/[id]">;

export default async function LegacyLeadPage({ params }: Props) {
  const { id } = await params;
  redirect(`/admin/applications/${id}`);
}
