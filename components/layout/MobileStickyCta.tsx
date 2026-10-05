"use client";

import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon, WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { applyCtaLong } from "@/data/site";
import { track } from "@/lib/analytics";
import { useMobileNav } from "@/lib/mobile-nav";

export function MobileStickyCta() {
  const { open } = useMobileNav();
  if (open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink px-3 py-1 xl:hidden">
      <div className="relative z-10 mx-auto flex max-w-6xl items-center gap-2">
        <WhatsAppLink
          variant="ghost"
          size="sm"
          className="min-h-10 min-w-10 px-2.5"
          eventSource="mobile_sticky"
          ariaLabel="Talk with us on WhatsApp"
        >
          <WhatsAppIcon />
        </WhatsAppLink>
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
