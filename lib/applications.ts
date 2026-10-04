import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import {
  applicationStatuses,
  type Application,
  type ApplicationStatus,
  type ApplicationWrite,
} from "@/lib/application-types";
import { seedApplications } from "@/lib/seed-applications";
import { shouldSeedDemoData } from "@/lib/runtime";

const filePath = path.join(process.cwd(), "data", "applications.json");

let chain = Promise.resolve();

function enqueue<T>(job: () => Promise<T>) {
  const next = chain.then(job, job);
  chain = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function normalize(value: unknown): Application | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.id !== "string") return null;
  if (typeof row.email !== "string" && typeof row.name !== "string") return null;
  const status = applicationStatuses.includes(row.status as ApplicationStatus)
    ? (row.status as ApplicationStatus)
    : "new";
  return {
    id: row.id,
    createdAt: asString(row.createdAt) || new Date().toISOString(),
    updatedAt: asString(row.updatedAt) || asString(row.createdAt),
    status,
    name: asString(row.name),
    whatsapp: asString(row.whatsapp),
    email: asString(row.email),
    course: asString(row.course),
    experienceLevel: asString(row.experienceLevel),
    currentRole: asString(row.currentRole),
    programmingExperience: asString(row.programmingExperience),
    productExperience: asString(row.productExperience),
    goal: asString(row.goal),
    whyJoin: asString(row.whyJoin),
    preferredBatch: asString(row.preferredBatch),
    github: asString(row.github),
    linkedin: asString(row.linkedin),
    portfolio: asString(row.portfolio),
    weeklyCommitment: asString(row.weeklyCommitment),
    source: asString(row.source) || "website_apply",
    referrer: asString(row.referrer),
    driveBackup: Boolean(row.driveBackup),
    notes: asString(row.notes),
    archived: Boolean(row.archived),
  };
}

async function readAll(): Promise<Application[]> {
  try {
    const raw = JSON.parse(await readFile(filePath, "utf8")) as unknown;
    if (!Array.isArray(raw)) return [];
    return raw.map(normalize).filter((row): row is Application => Boolean(row));
  } catch {
    return [];
  }
}

async function ensureSeeded() {
  const rows = await readAll();
  if (rows.length) return rows;
  if (!shouldSeedDemoData()) return [];
  await writeAll(seedApplications);
  return seedApplications;
}

async function writeAll(rows: Application[]) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(rows, null, 2), "utf8");
}

export async function listApplications() {
  const rows = await ensureSeeded();
  return [...rows].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getApplication(id: string) {
  const rows = await ensureSeeded();
  return rows.find((row) => row.id === id) ?? null;
}

export async function createApplication(input: ApplicationWrite) {
  return enqueue(async () => {
    const now = new Date().toISOString();
    const row: Application = {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      status: "new",
      name: input.name,
      whatsapp: input.whatsapp,
      email: input.email,
      course: input.course ?? "",
      experienceLevel: input.experienceLevel ?? "",
      currentRole: input.currentRole ?? "",
      programmingExperience: input.programmingExperience ?? "",
      productExperience: input.productExperience ?? "",
      goal: input.goal ?? "",
      whyJoin: input.whyJoin ?? "",
      preferredBatch: input.preferredBatch ?? "",
      github: input.github ?? "",
      linkedin: input.linkedin ?? "",
      portfolio: input.portfolio ?? "",
      weeklyCommitment: input.weeklyCommitment ?? "",
      source: input.source ?? "website_apply",
      referrer: input.referrer ?? "",
      driveBackup: false,
      notes: input.notes ?? "",
      archived: false,
    };
    const rows = await ensureSeeded();
    rows.push(row);
    await writeAll(rows);
    return row;
  });
}

export async function updateApplication(
  id: string,
  patch: Partial<Pick<Application, "status" | "notes" | "driveBackup" | "archived" | "referrer" | "source">>,
) {
  return enqueue(async () => {
    const rows = await ensureSeeded();
    const index = rows.findIndex((row) => row.id === id);
    if (index === -1) return null;
    if (patch.status && !applicationStatuses.includes(patch.status)) return rows[index];
    const next = {
      ...rows[index],
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    rows[index] = next;
    await writeAll(rows);
    return next;
  });
}

export async function deleteApplication(id: string) {
  return enqueue(async () => {
    const rows = await ensureSeeded();
    const next = rows.filter((row) => row.id !== id);
    if (next.length === rows.length) return false;
    await writeAll(next);
    return true;
  });
}

export function isStatus(value: string): value is ApplicationStatus {
  return (applicationStatuses as readonly string[]).includes(value);
}
