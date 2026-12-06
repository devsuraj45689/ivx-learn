import { site } from "@/data/site";

/** Public @username only. Invite links (t.me/+…) cannot carry a prefilled note. */
function telegramUsername() {
  let raw = site.telegramUsername.trim();
  raw = raw.replace(/^@/, "");
  raw = raw.replace(/^https?:\/\/(?:t\.me|telegram\.me)\//i, "");
  raw = raw.split(/[/?#]/)[0] ?? "";
  if (!/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(raw)) return null;
  return raw;
}

export function getTelegramUrl(message: string) {
  const username = telegramUsername();
  if (!username) return null;
  return `https://t.me/${username}?text=${encodeURIComponent(message)}`;
}

export const telegramUnavailable =
  "Telegram is not set up yet. You can email us and we will get back to you.";
