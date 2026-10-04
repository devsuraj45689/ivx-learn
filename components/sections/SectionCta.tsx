"use client";

import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon, WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { applyCtaLong, talkCta } from "@/data/site";
import { track } from "@/lib/analytics";

export function SectionCta({
  heading,
  body,
  source,
  variant = "inline",
  whatsappMessage,
}: {
  heading: string;
  body?: string;
  source: string;
  variant?: "inline" | "banner";
  whatsappMessage?: string;
}) {
  const size = variant === "banner" ? "lg" : "md";
  const actions = (
    <div className={`flex flex-col gap-3 sm:flex-row ${body || heading ? "mt-6" : "mt-3"}`}>
      <ButtonLink
        href="/apply"
        variant={variant === "banner" ? "banner" : "primary"}
        size={size}
        onClick={() => track("apply_click", { source })}
      >
        {applyCtaLong}
      </ButtonLink>
      <WhatsAppLink
        variant={variant === "banner" ? "bannerSecondary" : "secondary"}
        size={size}
        eventSource={source}
        message={whatsappMessage}
      >
        <WhatsAppIcon />
        {talkCta}
      </WhatsAppLink>
    </div>
  );

  if (variant === "banner") {
    return (
      <div className="cta-banner mt-12 rounded-2xl px-6 py-8 sm:px-8 sm:py-10">
        <h3 className="type-h3 tracking-tight" style={{ color: "#F4F1EA" }}>
          {heading}
        </h3>
        {body ? (
          <p className="cta-banner-body mt-3 max-w-2xl text-lg" style={{ color: "#E2E8F0" }}>
            {body}
          </p>
        ) : null}
        {actions}
      </div>
    );
  }

  return (
    <div className="mt-10">
      <p className="text-paper">{heading}</p>
      {body ? <p className="type-sub mt-2 max-w-2xl text-muted">{body}</p> : null}
      {actions}
    </div>
  );
}
