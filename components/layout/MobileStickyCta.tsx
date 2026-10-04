"use client";

import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppLink";
import { applyCtaLong, talkCta } from "@/data/site";
import { track } from "@/lib/analytics";
import { useMobileNav } from "@/lib/mobile-nav";

export function MobileStickyCta() {
  const { open } = useMobileNav();
  if (open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink px-3 py-1 xl:hidden">
      <div className="relative z-10 mx-auto flex max-w-6xl items-center gap-2">
        <ButtonLink
          href="/talk"
          variant="ghost"
          size="sm"
          className="min-h-10 min-w-10 px-2.5"
          aria-label={talkCta}
          onClick={() => track("whatsapp_click", { source: "mobile_sticky" })}
        >
          <WhatsAppIcon />
        </ButtonLink>
        <ButtonLink
          href="/apply"
          size="sm"
          className="min-h-10 flex-1"
          onClick={() => track("apply_click", { source: "mobile_sticky" })}
        >
          {applyCtaLong}
        </ButtonLink>
      </div>
    </div>
  );
}
