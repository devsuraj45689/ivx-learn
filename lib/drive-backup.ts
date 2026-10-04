import type { Application } from "@/lib/application-types";
import { remoteLeadBackupConfigured, sheetsWebhookSecret, sheetsWebhookUrl } from "@/lib/runtime";

export function leadBackupReady() {
  return remoteLeadBackupConfigured();
}

export async function backupApplicationToDrive(row: Application) {
  const webhook = sheetsWebhookUrl();
  if (!webhook) return false;

  const secret = sheetsWebhookSecret();
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: secret || undefined,
      id: row.id,
      createdAt: row.createdAt,
      status: row.status,
      name: row.name,
      whatsapp: row.whatsapp,
      email: row.email,
      course: row.course,
      experienceLevel: row.experienceLevel,
      currentRole: row.currentRole,
      programmingExperience: row.programmingExperience,
      productExperience: row.productExperience,
      goal: row.goal,
      whyJoin: row.whyJoin || row.weeklyCommitment,
      preferredBatch: row.preferredBatch,
      github: row.github,
      linkedin: row.linkedin,
      portfolio: row.portfolio,
      source: row.source,
      referrer: row.referrer,
    }),
  });

  if (!res.ok) {
    throw new Error(`Drive backup failed (${res.status})`);
  }
  return true;
}
