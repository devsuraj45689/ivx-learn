import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(process.cwd(), "data", "activity.json");

const pages = [
  "/",
  "/courses",
  "/courses/30-day-ai-saas",
  "/courses/ai-product-engineer",
  "/about",
  "/faq",
  "/apply",
  "/apply/success",
  "/talk",
  "/join",
  "/privacy",
  "/terms",
  "/refund",
] as const;

const events = [
  "course_view",
  "curriculum_view",
  "faq_open",
  "hero_cta_click",
  "course_cta_click",
  "program_selected",
  "whatsapp_click",
  "telegram_click",
  "apply_click",
  "application_started",
  "application_submitted",
  "application_failed",
  "enrollment_intent",
  "enquiry_view",
  "join_view",
] as const;

const details = [
  "30-day-ai-saas",
  "ai-product-engineer",
  "unsure",
  "none",
  "apply",
  "courses",
  "header",
  "header_mobile",
  "footer",
  "mobile_sticky",
  "talk_page",
  "join_page",
  "comparison",
  "apply_success",
  "faq",
  "course_30-day-ai-saas",
  "course_ai-product-engineer",
  "course_30-day-ai-saas_format",
  "course_ai-product-engineer_format",
] as const;

export const activityPages = pages;
export const activityEvents = events;

type DayCounts = { views: number };

type ActivityFile = {
  pages: Record<string, number>;
  events: Record<string, number>;
  days: Record<string, DayCounts>;
};

let chain = Promise.resolve();

function enqueue<T>(job: () => Promise<T>) {
  const next = chain.then(job, job);
  chain = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

function emptyFile(): ActivityFile {
  return { pages: {}, events: {}, days: {} };
}

function dayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function asCountMap(value: unknown) {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, number> = {};
  for (const [key, count] of Object.entries(value as Record<string, unknown>)) {
    if (typeof count === "number" && Number.isFinite(count) && count >= 0) {
      out[key] = Math.floor(count);
    }
  }
  return out;
}

async function readFileStore(): Promise<ActivityFile> {
  try {
    const raw = JSON.parse(await readFile(filePath, "utf8")) as unknown;
    if (!raw || typeof raw !== "object") return emptyFile();
    const row = raw as Record<string, unknown>;
    const daysRaw = row.days && typeof row.days === "object" ? (row.days as Record<string, unknown>) : {};
    const days: Record<string, DayCounts> = {};
    for (const [key, value] of Object.entries(daysRaw)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !value || typeof value !== "object") continue;
      const views = (value as { views?: unknown }).views;
      days[key] = { views: typeof views === "number" && views >= 0 ? Math.floor(views) : 0 };
    }
    return {
      pages: asCountMap(row.pages),
      events: asCountMap(row.events),
      days,
    };
  } catch {
    return emptyFile();
  }
}

async function writeFileStore(store: ActivityFile) {
  await mkdir(path.dirname(filePath), { recursive: true });
  const cutoff = new Date();
  cutoff.setUTCDate(cutoff.getUTCDate() - 90);
  const min = cutoff.toISOString().slice(0, 10);
  const days = Object.fromEntries(Object.entries(store.days).filter(([key]) => key >= min));
  await writeFile(filePath, JSON.stringify({ ...store, days }, null, 2), "utf8");
}

export function publicPath(value: string) {
  const pathOnly = value.split("?")[0]?.split("#")[0] ?? "";
  if (pathOnly.length > 80 || !pathOnly.startsWith("/")) return null;
  if (pathOnly.startsWith("/admin") || pathOnly.startsWith("/api")) return null;
  return (pages as readonly string[]).includes(pathOnly) ? pathOnly : "other";
}

export function publicEvent(name: string, detail?: string) {
  if (!(events as readonly string[]).includes(name)) return null;
  if (!detail || !(details as readonly string[]).includes(detail)) return name;
  return `${name}:${detail}`;
}

export async function recordPageView(pathname: string) {
  const key = publicPath(pathname);
  if (!key) return false;
  return enqueue(async () => {
    const store = await readFileStore();
    store.pages[key] = (store.pages[key] ?? 0) + 1;
    const day = dayKey();
    store.days[day] = { views: (store.days[day]?.views ?? 0) + 1 };
    await writeFileStore(store);
    return true;
  });
}

export async function recordEvent(name: string, detail?: string) {
  const key = publicEvent(name, detail);
  if (!key) return false;
  return enqueue(async () => {
    const store = await readFileStore();
    store.events[key] = (store.events[key] ?? 0) + 1;
    await writeFileStore(store);
    return true;
  });
}

export async function activitySnapshot() {
  const store = await readFileStore();
  const today = dayKey();
  const days = Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() - (13 - index));
    const key = dayKey(date);
    return { key, views: store.days[key]?.views ?? 0 };
  });
  const pageRows = [...pages, "other"].map((path) => ({
    path,
    views: store.pages[path] ?? 0,
  }));
  const eventRows = Object.entries(store.events)
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count);
  const totalViews = pageRows.reduce((sum, row) => sum + row.views, 0);
  return {
    totalViews,
    todayViews: store.days[today]?.views ?? 0,
    pageRows,
    eventRows,
    days,
    form: {
      started: store.events.application_started ?? 0,
      submitted: store.events.application_submitted ?? 0,
      failed: store.events.application_failed ?? 0,
    },
  };
}
