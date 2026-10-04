export const ADMIN_COOKIE = "ivx_admin";
export const ADMIN_MAX_AGE_SEC = 60 * 60 * 12;

const SALT = "ivx-admin-session-v1";

export type AdminSession = { email: string; sid: string; exp: number };

export function adminCookieName() {
  return process.env.NODE_ENV === "production" ? `__Host-${ADMIN_COOKIE}` : ADMIN_COOKIE;
}

export function minAdminSecretLength() {
  return process.env.NODE_ENV === "production" ? 32 : 16;
}

function bytesToB64(bytes: Uint8Array) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function b64ToBytes(value: string) {
  const pad = value.length % 4 === 0 ? "" : "=".repeat(4 - (value.length % 4));
  const b64 = value.replaceAll("-", "+").replaceAll("_", "/") + pad;
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function sameString(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function aesKey(secret: string) {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    "HKDF",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "HKDF", hash: "SHA-256", salt: new TextEncoder().encode(SALT), info: new Uint8Array() },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function passwordStamp(secret: string, password: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`admin-password:${password}`),
  );
  return bytesToB64(new Uint8Array(sig));
}

export async function createAdminToken(email: string, secret: string) {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!password || secret.length < minAdminSecretLength()) return null;
  const sid = crypto.randomUUID();
  const exp = Date.now() + ADMIN_MAX_AGE_SEC * 1000;
  const body = JSON.stringify({
    email,
    exp,
    sid,
    stamp: await passwordStamp(secret, password),
  });
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(secret), new TextEncoder().encode(body)),
  );
  const packed = new Uint8Array(iv.length + cipher.length);
  packed.set(iv, 0);
  packed.set(cipher, iv.length);
  return { token: bytesToB64(packed), sid, exp };
}

export async function readAdminToken(token: string | undefined, secret: string): Promise<AdminSession | null> {
  const expectedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!token || !secret || secret.length < minAdminSecretLength() || !expectedEmail || !password) return null;
  try {
    const packed = b64ToBytes(token);
    if (packed.length < 13) return null;
    const iv = packed.subarray(0, 12);
    const cipher = packed.subarray(12);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, await aesKey(secret), cipher);
    const data = JSON.parse(new TextDecoder().decode(plain)) as {
      email?: string;
      exp?: number;
      sid?: string;
      stamp?: string;
    };
    if (!data.email || data.email !== expectedEmail) return null;
    if (typeof data.exp !== "number" || data.exp < Date.now()) return null;
    if (!data.sid || !/^[0-9a-f-]{36}$/i.test(data.sid)) return null;
    const stamp = await passwordStamp(secret, password);
    if (!data.stamp || !sameString(data.stamp, stamp)) return null;
    return { email: data.email, sid: data.sid, exp: data.exp };
  } catch {
    return null;
  }
}
