"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { courses } from "@/data/courses";
import { createApplication, deleteApplication, updateApplication } from "@/lib/applications";
import { backupApplicationToDrive, leadBackupReady } from "@/lib/drive-backup";
import { indiaMobileError } from "@/lib/india-mobile";
import { requireRemoteLeadBackup } from "@/lib/runtime";

export type ApplyState = {
  error: string | null;
  fieldErrors: Record<string, string>;
};

const initial: ApplyState = { error: null, fieldErrors: {} };

const hits = new Map<string, number[]>();

function clean(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, "")
    .trim();
}

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function rateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= 8) return false;
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export async function submitApplication(
  _prev: ApplyState,
  formData: FormData,
): Promise<ApplyState> {
  const honeypot = clean(formData.get("company_website"));
  if (honeypot) {
    return initial;
  }

  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";

  if (!(await rateLimit(ip))) {
    return {
      error: "Too many attempts. Please try again in a few minutes or use Talk to us on WhatsApp.",
      fieldErrors: {},
    };
  }

  if (requireRemoteLeadBackup() && !leadBackupReady()) {
    return {
      error: "Applications are paused while we finish setup. Email us or use Talk to us on WhatsApp.",
      fieldErrors: {},
    };
  }

  const consent = String(formData.get("consent") ?? "") === "yes";
  const whatsapp = clean(formData.get("whatsapp"));
  const whatsappError = indiaMobileError(whatsapp, true);

  const payload = {
    name: clean(formData.get("name")),
    whatsapp: whatsappError ? whatsapp : `91${whatsapp}`,
    email: clean(formData.get("email")).toLowerCase(),
    course: clean(formData.get("course")),
    experienceLevel: clean(formData.get("experienceLevel")),
    currentRole: clean(formData.get("currentRole")),
    programmingExperience: "",
    productExperience: "",
    goal: clean(formData.get("goal")),
    whyJoin: "",
    preferredBatch: "next",
    github: clean(formData.get("github")),
    weeklyCommitment: clean(formData.get("weeklyCommitment")),
    linkedin: "",
    portfolio: "",
    source: "website_apply",
    referrer: "",
  };

  const fieldErrors: Record<string, string> = {};
  const slugs = [...courses.map((c) => c.slug), "unsure"];

  if (payload.name.length < 2) fieldErrors.name = "Enter your name.";
  if (whatsappError) fieldErrors.whatsapp = whatsappError;
  if (!validEmail(payload.email)) fieldErrors.email = "Enter a valid email.";
  if (!slugs.includes(payload.course)) fieldErrors.course = "Choose a program.";
  if (!payload.experienceLevel) fieldErrors.experienceLevel = "Select your level.";
  const weeklyOptions = ["3–5 hours", "5–8 hours", "8–12 hours", "12+ hours"];
  if (!weeklyOptions.includes(payload.weeklyCommitment)) {
    fieldErrors.weeklyCommitment = "Select how much time you can dedicate each week.";
  }
  if (payload.goal.length < 12) fieldErrors.goal = "In a sentence: what do you want to ship?";
  if (!consent) fieldErrors.consent = "Confirm we can message you about this application.";

  if (Object.keys(fieldErrors).length) {
    return { error: "Some fields need a correction.", fieldErrors };
  }

  let saved;
  try {
    saved = await createApplication(payload);
  } catch {
    return {
      error: "We could not save this application. Please try again or use Talk to us on WhatsApp.",
      fieldErrors: {},
    };
  }

  try {
    const backed = await backupApplicationToDrive(saved);
    if (backed) {
      await updateApplication(saved.id, { driveBackup: true });
    } else if (requireRemoteLeadBackup()) {
      await deleteApplication(saved.id);
      return {
        error: "We could not store your application. Please try again or use Talk to us on WhatsApp.",
        fieldErrors: {},
      };
    }
  } catch (error) {
    console.error("Drive backup skipped", error);
    if (requireRemoteLeadBackup()) {
      await deleteApplication(saved.id);
      return {
        error: "We could not store your application. Please try again or use Talk to us on WhatsApp.",
        fieldErrors: {},
      };
    }
  }

  redirect("/apply/success");
}
