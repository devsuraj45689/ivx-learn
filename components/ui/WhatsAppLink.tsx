"use client";

import { getWhatsAppUrl, openWhatsApp, whatsappUnavailable } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { buttonClassName, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";

export function WhatsAppIcon({ className = "size-[1.15rem]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.5 2 2.01 6.49 2.01 12.02c0 1.76.46 3.48 1.34 5L2 22l5.1-1.34A10 10 0 0 0 12.04 22C17.57 22 22.06 17.51 22.06 12S17.57 2 12.04 2m0 18.15c-1.55 0-3.07-.42-4.4-1.2l-.32-.19-3.03.8.81-2.95-.2-.33A8.13 8.13 0 0 1 3.9 12.02c0-4.48 3.65-8.13 8.14-8.13s8.13 3.65 8.13 8.13-3.64 8.13-8.13 8.13m4.46-6.08c-.24-.12-1.44-.71-1.66-.79s-.39-.12-.55.12-.63.79-.78.96-.29.18-.53.06a6.8 6.8 0 0 1-2-1.24 7.5 7.5 0 0 1-1.38-1.72c-.14-.24 0-.37.11-.49.11-.11.24-.29.36-.43s.16-.24.24-.41.04-.3-.02-.43-.55-1.32-.75-1.81c-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3s-.86.84-.86 2.04.88 2.37 1 2.53 1.73 2.64 4.19 3.7c.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.44-.59 1.64-1.16s.2-1.06.14-1.16-.22-.18-.46-.3" />
    </svg>
  );
}

export function WhatsAppLink({
  message,
  children,
  className,
  variant = "whatsapp",
  size = "md",
  eventSource,
  ariaLabel,
}: {
  message?: string;
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  eventSource: string;
  ariaLabel?: string;
}) {
  const href = getWhatsAppUrl(message);

  return (
    <a
      href={href ?? "/talk"}
      className={buttonClassName({ variant, size, className })}
      aria-label={ariaLabel}
      onClick={(event) => {
        track("whatsapp_click", {
          source: eventSource,
          ...(href ? {} : { reason: "talk_page" }),
        });
        if (!href) return;
        event.preventDefault();
        openWhatsApp(message);
      }}
    >
      {variant === "whatsapp" ? <WhatsAppIcon /> : null}
      {children}
    </a>
  );
}

export function WhatsAppFallbackNote() {
  if (getWhatsAppUrl()) return null;
  return <p className="mt-3 text-sm text-muted">{whatsappUnavailable}</p>;
}
