import { site } from "@/data/site";

const defaultMessage =
  "Hi IVX Learn — I have a question about the programs and would like to talk on WhatsApp.";

function whatsappDigits() {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  return digits.length >= 10 ? digits : null;
}

export function getWhatsAppUrl(message = defaultMessage) {
  const digits = whatsappDigits();
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Desktop WhatsApp application. Mobile uses wa.me, which opens the phone app. */
export function getWhatsAppAppUrl(message = defaultMessage) {
  const digits = whatsappDigits();
  if (!digits) return null;
  return `whatsapp://send?phone=${digits}&text=${encodeURIComponent(message)}`;
}

export function prefersWhatsAppApp() {
  if (typeof navigator === "undefined") return false;
  return !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

export function openWhatsApp(message = defaultMessage) {
  const webUrl = getWhatsAppUrl(message);
  const appUrl = getWhatsAppAppUrl(message);
  if (!webUrl || !appUrl) return false;
  window.location.assign(prefersWhatsAppApp() ? appUrl : webUrl);
  return true;
}

export const whatsappUnavailable =
  "You can email us and we will get back to you.";
