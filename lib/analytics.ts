export type AnalyticsEvent =
  | "course_view"
  | "curriculum_view"
  | "faq_open"
  | "hero_cta_click"
  | "course_cta_click"
  | "program_selected"
  | "whatsapp_click"
  | "telegram_click"
  | "apply_click"
  | "application_started"
  | "application_submitted"
  | "application_failed"
  | "enrollment_intent"
  | "enquiry_view"
  | "join_view";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

const detailKeys = ["slug", "cta", "source", "course"] as const;

export function reportActivity(body: { kind: "page"; path: string } | { kind: "event"; name: string; detail?: string }) {
  if (typeof window === "undefined") return;
  const payload = JSON.stringify(body);
  void fetch("/api/activity", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => undefined);
}

export function track(event: AnalyticsEvent, params?: Record<string, string>) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });

  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }

  const detail = detailKeys.map((key) => params?.[key]).find((value) => value);
  reportActivity({ kind: "event", name: event, detail });
}
