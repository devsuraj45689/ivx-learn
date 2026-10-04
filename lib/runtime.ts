export function isProduction() {
  return process.env.NODE_ENV === "production";
}

/** Demo rows only in development, unless SEED_DEMO_DATA=1. Never seed production. */
export function shouldSeedDemoData() {
  if (process.env.SEED_DEMO_DATA === "1") return true;
  if (process.env.SEED_DEMO_DATA === "0") return false;
  return !isProduction();
}

/** Persistent disk (local/VPS). Serverless hosts should leave this unset. */
export function allowLocalDataStore() {
  return !isProduction() || process.env.ALLOW_LOCAL_DATA_STORE === "1";
}

export function sheetsWebhookUrl() {
  return process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim() ?? "";
}

export function sheetsWebhookSecret() {
  return process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim() ?? "";
}

export function remoteLeadBackupConfigured() {
  return Boolean(sheetsWebhookUrl());
}

/** Public apply must land in Sheets unless this host has a real disk. */
export function requireRemoteLeadBackup() {
  return isProduction() && !allowLocalDataStore();
}
