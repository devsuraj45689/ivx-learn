import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Terms</h1>
      <p className="type-fine mt-6 text-muted">Last updated: September 2026</p>
      <div className="mt-8 space-y-4 text-muted leading-7">
        <p>
          {site.legalName} offers live cohort programs. Submitting an application does not
          guarantee a seat and does not create a payment obligation. Enrollment is confirmed
          only after we agree a batch in writing (usually WhatsApp) and receive the payment
          we specify there.
        </p>
        <p>
          Classes are live on Google Meet. Day-to-day communication is WhatsApp. This site is
          for learning about the programs and applying. Payment happens after your seat is
          confirmed, using the details we send you.
        </p>
        <p>
          Curriculum outlines describe the intended program. Session dates are shared with
          confirmed students. If we cancel a cohort before it starts, paid fees for that
          cohort are refunded in full (see Refund Policy).
        </p>
        <p>
          Work you build in the program remains yours. We may ask to mention a shipped
          project as a student example; we will not publish your name or product without
          asking.
        </p>
        <p>
          Questions: {site.email}
        </p>
      </div>
    </article>
  );
}
