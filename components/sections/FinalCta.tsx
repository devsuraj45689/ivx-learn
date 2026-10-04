import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppLink";
import { Section } from "@/components/ui/Section";
import { applyCtaLong } from "@/data/site";

export function FinalCta() {
  return (
    <Section>
      <div className="cta-banner rounded-2xl px-6 py-10 sm:px-10 sm:py-14">
        <h2 className="measure type-h2 sm:text-[2rem]" style={{ color: "#F4F1EA" }}>
          Ready to build something real?
        </h2>
        <p className="cta-banner-body mt-4 max-w-xl text-lg" style={{ color: "#E2E8F0" }}>
          Apply for the IVX Learn founding cohort. We&apos;ll review your application, talk through
          the right program, and share the batch details before enrollment.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/apply" variant="banner" size="lg">
            {applyCtaLong}
          </ButtonLink>
          <ButtonLink href="/talk" variant="bannerSecondary" size="lg">
            <WhatsAppIcon />
            Talk to us
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
