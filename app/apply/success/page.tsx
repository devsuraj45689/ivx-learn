import type { Metadata } from "next";
import { ApplySuccess } from "@/components/apply/ApplySuccess";

export const metadata: Metadata = {
  title: "Application received",
  robots: { index: false, follow: false },
};

export default function ApplySuccessPage() {
  return <ApplySuccess />;
}
