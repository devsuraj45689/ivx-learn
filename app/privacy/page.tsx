import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="type-fine mt-6 text-muted">Last updated: September 2026</p>
      <div className="mt-8 space-y-4 text-muted leading-7">
        <p>
          {site.legalName} ({site.name}) collects the details you submit on the apply form:
          name, WhatsApp number, email, program interest, experience level, weekly time
          commitment, what you want to ship, and optional GitHub. We use this to judge fit and
          to contact you about a live cohort.
        </p>
        <p>
          By ticking the consent box you agree we may message that WhatsApp number and email
          about your application. We do not sell this information. We do not collect card
          numbers, UPI PINs, or bank passwords on this website.
        </p>
        <p>
          Applications may be stored on the server used to run this site and copied to a
          private Google Sheet so we do not lose leads if a deploy wipes local files. Only
          people operating {site.name} should see that sheet.
        </p>
        <p>
          We also count anonymous visits and actions, such as which page was opened and whether
          the apply form was started or submitted. Those counts are not linked to your name,
          email, phone number, or IP address.
        </p>
        <p>
          Email {site.email} to ask what we hold about you, or to request deletion of an
          application that has not become an active enrollment.
        </p>
      </div>
    </article>
  );
}
