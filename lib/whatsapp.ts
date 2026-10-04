import { site } from "@/data/site";

const defaultMessage =
  "Hi IVX Learn — I have a question about the programs and would like to talk on WhatsApp.";

export function getWhatsAppUrl(message = defaultMessage) {
  if (!site.whatsappNumber) return null;
  const digits = site.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const whatsappUnavailable =
  "You can email us and we will get back to you.";
