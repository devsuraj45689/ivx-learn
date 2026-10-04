import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { Payment, PaymentKind } from "@/lib/payment-types";
import { seedPayments } from "@/lib/seed-payments";
import { shouldSeedDemoData } from "@/lib/runtime";

const filePath = path.join(process.cwd(), "data", "payments.json");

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

function normalize(value: unknown): Payment | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.id !== "string" || typeof row.applicationId !== "string") return null;
  const kind: PaymentKind = row.kind === "refund" ? "refund" : "collected";
  const amount = Number(row.amount);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return {
    id: row.id,
    applicationId: row.applicationId,
    kind,
    amount,
    method: asString(row.method),
    reference: asString(row.reference),
    notes: asString(row.notes),
    createdAt: asString(row.createdAt) || new Date().toISOString(),
  };
}

async function readAll(): Promise<Payment[]> {
  try {
    const raw = JSON.parse(await readFile(filePath, "utf8")) as unknown;
    if (!Array.isArray(raw)) return [];
    return raw.map(normalize).filter((row): row is Payment => Boolean(row));
  } catch {
    return [];
  }
}

async function ensureSeeded() {
  const rows = await readAll();
  if (rows.length) return rows;
  if (!shouldSeedDemoData()) return [];
  await writeAll(seedPayments);
  return seedPayments;
}

async function writeAll(rows: Payment[]) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(rows, null, 2), "utf8");
}

export async function listPayments() {
  const rows = await ensureSeeded();
  return [...rows].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listPaymentsForApplication(applicationId: string) {
  const rows = await listPayments();
  return rows.filter((row) => row.applicationId === applicationId);
}

export async function createPayment(input: Omit<Payment, "id" | "createdAt"> & { createdAt?: string }) {
  return enqueue(async () => {
    const row: Payment = {
      id: randomUUID(),
      createdAt: input.createdAt ?? new Date().toISOString(),
      applicationId: input.applicationId,
      kind: input.kind,
      amount: input.amount,
      method: input.method,
      reference: input.reference,
      notes: input.notes,
    };
    const rows = await ensureSeeded();
    rows.push(row);
    await writeAll(rows);
    return row;
  });
}

export function paymentTotals(rows: Payment[]) {
  const collected = rows.filter((row) => row.kind === "collected").reduce((sum, row) => sum + row.amount, 0);
  const refunded = rows.filter((row) => row.kind === "refund").reduce((sum, row) => sum + row.amount, 0);
  return { collected, refunded, net: collected - refunded };
}
