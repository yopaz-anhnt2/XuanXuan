import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "loc_xuan_admin";
const SESSION_SECONDS = 60 * 60 * 8;

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD);
}

function sameValue(left, right) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function verifyCredentials(username, password) {
  return (
    isAdminConfigured() &&
    typeof username === "string" &&
    typeof password === "string" &&
    sameValue(username, process.env.ADMIN_USERNAME) &&
    sameValue(password, process.env.ADMIN_PASSWORD)
  );
}

function signature(expiresAt) {
  const key = createHash("sha256")
    .update("loc-xuan-admin-session\0")
    .update(process.env.ADMIN_USERNAME)
    .update("\0")
    .update(process.env.ADMIN_PASSWORD)
    .digest();
  return createHmac("sha256", key).update(expiresAt).digest("hex");
}

export async function createAdminSession() {
  const expiresAt = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE_NAME, `${expiresAt}.${signature(expiresAt)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_SECONDS,
  });
}

export async function hasAdminSession() {
  if (!isAdminConfigured()) return false;
  const value = (await cookies()).get(COOKIE_NAME)?.value;
  if (!value) return false;
  const [expiresAt, receivedSignature, extra] = value.split(".");
  if (extra || !/^\d{13}$/.test(expiresAt ?? "")) return false;
  if (Number(expiresAt) <= Date.now()) return false;
  return sameValue(receivedSignature ?? "", signature(expiresAt));
}

export async function clearAdminSession() {
  (await cookies()).delete(COOKIE_NAME);
}
