import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "How IVX Learn live cohorts work: Google Meet sessions, WhatsApp, and founding-cohort enrollment.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <FaqSection />
      <FinalCta />
    </>
  );
}
