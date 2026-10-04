"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  adminConfigured,
  clearAdminCookie,
  requireAdmin,
  setAdminCookie,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { courses } from "@/data/courses";
import {
  createApplication,
  deleteApplication,
  getApplication,
  isStatus,
  updateApplication,
} from "@/lib/applications";
import { createPayment } from "@/lib/payments";

export type LoginState = { error: string | null };
export type LeadFormState = { error: string | null; fieldErrors: Record<string, string> };
export type RefundFormState = { error: string | null; fieldErrors: Record<string, string> };

const loginHits = new Map<string, number[]>();

async function loginRateLimit() {
  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const recent = (loginHits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 12) return false;
  recent.push(now);
  loginHits.set(ip, recent);
  return true;
}

function clean(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, "")
    .trim();
}

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function loginAdmin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminConfigured()) {
    return { error: "Admin login is not configured on this server." };
  }
  if (!(await loginRateLimit())) {
    return { error: "Too many attempts. Try again in a few minutes." };
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!verifyAdminCredentials(email, password)) {
    return { error: "Email or password is wrong." };
  }

  await setAdminCookie(email.trim().toLowerCase());
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminCookie();
  redirect("/admin/login");
}

async function guardAdmin() {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");
}

export async function setApplicationStatus(formData: FormData) {
  await guardAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const notes = String(formData.get("notes") ?? "");
  if (!id || !isStatus(status)) return;
  await updateApplication(id, { status, notes: notes.slice(0, 2000) });
  redirect(`/admin/applications/${id}`);
}

export async function archiveLead(formData: FormData) {
  await guardAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await updateApplication(id, { archived: true });
  redirect("/admin/applications?status=archived");
}

export async function restoreLead(formData: FormData) {
  await guardAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await updateApplication(id, { archived: false });
  redirect("/admin/applications");
}

export async function deleteLead(formData: FormData) {
  await guardAdmin();
  const id = String(formData.get("id") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (!id || confirm !== "yes") return;
  await deleteApplication(id);
  redirect("/admin/applications");
}

export async function recordRefund(_prev: RefundFormState, formData: FormData): Promise<RefundFormState> {
  await guardAdmin();
  const applicationId = String(formData.get("applicationId") ?? "");
  const amount = Number(String(formData.get("amount") ?? "").replace(/[^\d.]/g, ""));
  const method = clean(formData.get("method"));
  const reference = clean(formData.get("reference"));
  const notes = clean(formData.get("notes")).slice(0, 2000);
  const fieldErrors: Record<string, string> = {};

  if (!applicationId) return { error: "Missing application.", fieldErrors: {} };
  const lead = await getApplication(applicationId);
  if (!lead) return { error: "Application not found.", fieldErrors: {} };
  if (!Number.isFinite(amount) || amount <= 0) fieldErrors.amount = "Enter a valid amount.";

  if (Object.keys(fieldErrors).length) {
    return { error: "Please fix the highlighted fields.", fieldErrors };
  }

  await createPayment({
    applicationId,
    kind: "refund",
    amount,
    method: method || "Other",
    reference,
    notes,
  });
  redirect("/admin/payments?kind=refund");
}

export async function addLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  await guardAdmin();

  const payload = {
    name: clean(formData.get("name")),
    whatsapp: clean(formData.get("whatsapp")).replace(/[^\d+]/g, ""),
    email: clean(formData.get("email")).toLowerCase(),
    course: clean(formData.get("course")),
    experienceLevel: clean(formData.get("experienceLevel")),
    currentRole: clean(formData.get("currentRole")),
    preferredBatch: clean(formData.get("preferredBatch")),
    source: clean(formData.get("source")),
    referrer: clean(formData.get("referrer")),
    notes: clean(formData.get("notes")).slice(0, 2000),
    programmingExperience: clean(formData.get("programmingExperience")),
    productExperience: clean(formData.get("productExperience")),
    goal: clean(formData.get("goal")),
    whyJoin: clean(formData.get("whyJoin")),
    github: clean(formData.get("github")),
    linkedin: clean(formData.get("linkedin")),
    portfolio: clean(formData.get("portfolio")),
  };

  const fieldErrors: Record<string, string> = {};
  const slugs = [...courses.map((c) => c.slug), "unsure", ""];
  const sources = ["referral", "whatsapp", "website_apply", "admin"];

  if (payload.name.length < 2) fieldErrors.name = "Enter a name.";
  if (!payload.email && payload.whatsapp.replace(/\D/g, "").length < 10) {
    fieldErrors.email = "Add an email or a valid WhatsApp number.";
    fieldErrors.whatsapp = "Add a WhatsApp number or an email.";
  }
  if (payload.email && !validEmail(payload.email)) fieldErrors.email = "Enter a valid email.";
  if (payload.whatsapp && payload.whatsapp.replace(/\D/g, "").length < 10) {
    fieldErrors.whatsapp = "Enter a valid WhatsApp number with country code.";
  }
  if (!slugs.includes(payload.course)) fieldErrors.course = "Choose a program, or leave as unsure.";
  if (!sources.includes(payload.source)) fieldErrors.source = "Choose how they came in.";
  if (payload.source === "referral" && payload.referrer.length < 2) {
    fieldErrors.referrer = "Who referred them?";
  }

  if (Object.keys(fieldErrors).length) {
    return { error: "Please fix the highlighted fields.", fieldErrors };
  }

  const saved = await createApplication({
    ...payload,
    course: payload.course || "unsure",
    source: payload.source || "admin",
  });
  redirect(`/admin/applications/${saved.id}`);
}
