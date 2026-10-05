import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppLink";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { applyCtaLong, foundingCohort, pricingNote } from "@/data/site";

export function FoundingCohort({ highlighted = false }: { highlighted?: boolean }) {
  if (highlighted) {
    return (
      <Section id="founding">
        <div
          className="cta-banner rounded-2xl px-6 py-10 sm:px-10 sm:py-14"
          style={{ color: "#F4F1EA" }}
        >
          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="kicker mb-3" style={{ color: "#F4F1EA" }}>
                Founding cohort
              </p>
              <h2
                className="type-h2 max-w-xl text-balance sm:text-[2rem]"
                style={{ color: "#F4F1EA" }}
              >
                Be part of the first IVX Learn cohort.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8" style={{ color: "#E2E8F0" }}>
                We&apos;re opening the first cohort to a limited number of developers. Because this
                is our first cohort, the experience will be highly hands-on and closely guided.
              </p>
              <div className="mt-6 rounded-xl bg-black/25 p-5">
                <p className="text-lg leading-7" style={{ color: "#F4F1EA" }}>
                  {pricingNote}
                </p>
                <p className="mt-3 leading-7" style={{ color: "#E2E8F0" }}>
                  Apply, then we talk. We confirm the right program from your goal and the time you
                  can give, and share batch details and pricing before enrollment.
                </p>
              </div>
            </div>
            <div>
              <ul className="grid gap-3">
                {foundingCohort.map((item) => (
                  <li
                    key={item}
                    className="lift-card type-sub rounded-xl border border-white/25 bg-white/10 px-4 py-3"
                    style={{ color: "#F4F1EA" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href="/apply" variant="banner" size="lg">
                  {applyCtaLong}
                </ButtonLink>
                <ButtonLink href="/talk" variant="bannerSecondary" size="lg">
                  <WhatsAppIcon />
                  Talk to us
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section id="founding" className="border-t border-line">
      <Eyebrow>Founding cohort</Eyebrow>
      <SectionHeading>Be part of the first IVX Learn cohort.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        We&apos;re opening the first cohort to a limited number of developers. Because this is
        our first cohort, the experience will be highly hands-on and closely guided.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {foundingCohort.map((item) => (
          <li key={item} className="lift-card type-sub rounded-xl border border-line bg-elevated px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-lg text-paper">{pricingNote}</p>
      <p className="mt-3 max-w-2xl text-muted">
        Apply, then we talk. We confirm the right program from your goal and the time you can
        give, and share batch details and pricing before enrollment.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/apply">{applyCtaLong}</ButtonLink>
        <ButtonLink href="/talk" variant="secondary">
          <WhatsAppIcon />
          Talk to us
        </ButtonLink>
      </div>
    </Section>
  );
}
