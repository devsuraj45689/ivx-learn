import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  ADMIN_MAX_AGE_SEC,
  adminCookieName,
  createAdminToken,
  minAdminSecretLength,
  readAdminToken,
} from "@/lib/admin-session";
import { adminSessionActive, replaceAdminSession, revokeAllAdminSessions } from "@/lib/admin-sessions";
import { allowLocalDataStore } from "@/lib/runtime";

export function adminConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
      process.env.ADMIN_PASSWORD &&
      (process.env.ADMIN_SECRET?.length ?? 0) >= minAdminSecretLength(),
  );
}

function digest(secret: string, value: string) {
  return createHmac("sha256", secret).update(value).digest();
}

function sameSecret(a: string, b: string) {
  const left = digest(process.env.ADMIN_SECRET ?? "x", a);
  const right = digest(process.env.ADMIN_SECRET ?? "x", b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function verifyAdminCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.ADMIN_SECRET ?? "";
  if (!expectedEmail || !expectedPassword || secret.length < minAdminSecretLength()) return false;

  return (
    sameSecret(email.trim().toLowerCase(), expectedEmail) &&
    sameSecret(password, expectedPassword)
  );
}

const cookieOptions = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: ADMIN_MAX_AGE_SEC,
};

export async function setAdminCookie(email: string) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return;
  const created = await createAdminToken(email, secret);
  if (!created) return;
  if (allowLocalDataStore()) await replaceAdminSession(created.sid, created.exp);
  const jar = await cookies();
  jar.set(adminCookieName(), created.token, cookieOptions);
  if (adminCookieName() !== ADMIN_COOKIE) jar.delete(ADMIN_COOKIE);
}

export async function clearAdminCookie() {
  if (allowLocalDataStore()) await revokeAllAdminSessions();
  const jar = await cookies();
  jar.delete(adminCookieName());
  if (adminCookieName() !== ADMIN_COOKIE) jar.delete(ADMIN_COOKIE);
}

export async function getAdminEmail() {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return null;
  const jar = await cookies();
  const raw = jar.get(adminCookieName())?.value;
  const session = await readAdminToken(raw, secret);
  if (!session) return null;
  if (allowLocalDataStore() && !(await adminSessionActive(session.sid))) return null;
  return session.email;
}

export async function requireAdmin() {
  const email = await getAdminEmail();
  if (!email) return null;
  return email;
}
