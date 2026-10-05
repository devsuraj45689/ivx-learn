import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { EmailIcon } from "@/components/ui/EmailIcon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { TrackView } from "@/components/analytics/TrackView";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Talk to us",
  description:
    "Ask about IVX Learn live cohorts on WhatsApp — fit, batches, and next steps.",
  alternates: { canonical: "/talk" },
};

const prompts = [
  "Which program fits me — 30 days or 90 days?",
  "When does the first cohort start?",
  "What should I already know before joining?",
  "How does payment work after we talk?",
];

export default function TalkPage() {
  const whatsappReady = Boolean(getWhatsAppUrl());

  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <TrackView event="enquiry_view" />
      <div className="mx-auto max-w-2xl">
        <p className="kicker text-muted">Enquire</p>
        <h1 className="type-h1 mt-3 tracking-tight sm:text-[3rem]">
          Talk to us on WhatsApp.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          Ask about fit, batch dates, or how the programs work. If you already
          know you want a seat,{" "}
          <Link href="/apply" className="text-paper underline decoration-accent underline-offset-4">
            apply for the founding cohort
          </Link>{" "}
          instead.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={`mailto:${site.email}`} variant="secondary" size="lg">
            <EmailIcon />
            Email {site.email}
          </ButtonLink>
          {whatsappReady ? (
            <WhatsAppLink
              eventSource="talk_page"
              message="Hi IVX Learn — I have a question about the programs and would like to talk on WhatsApp."
              size="lg"
            >
              Talk with us on WhatsApp
            </WhatsAppLink>
          ) : null}
        </div>

        <h2 className="type-h3 mt-14 tracking-tight">What people usually ask</h2>
        <ul className="type-body mt-4 space-y-3 text-muted">
          {prompts.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-accent" aria-hidden>
                →
              </span>
              {item}
            </li>
          ))}
        </ul>

        <p className="lift-card mt-10 rounded-2xl border border-line bg-elevated p-5 text-base leading-7 text-muted">
          Ready to join?{" "}
          <Link href="/apply" className="text-paper underline decoration-accent underline-offset-4">
            Apply for the Founding Cohort
          </Link>
          . We review applications and then continue the conversation with you.
        </p>
      </div>
    </section>
  );
}
