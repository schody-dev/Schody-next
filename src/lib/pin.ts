import { createHmac, timingSafeEqual } from "crypto";

export function pinMatches(candidate: unknown): boolean {
  const expected = process.env.MENU_ADMIN_PIN;
  if (!expected || typeof candidate !== "string" || candidate.length === 0) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const MENU_SESSION_COOKIE = "schody_menu_admin";
export const MENU_SESSION_MAX_AGE_SECONDS = 8 * 60 * 60;

function sessionSecret(): string | null {
  return process.env.MENU_SESSION_SECRET || process.env.MENU_ADMIN_PIN || null;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

/**
 * Tworzy podpisany token sesji administratora menu. Sam PIN nie trafia do
 * przeglądarki poza jednorazowym wysłaniem formularza logowania; cookie jest
 * ustawiane jako httpOnly w endpoincie /api/menu/auth.
 */
export function createMenuSessionToken(): string | null {
  const secret = sessionSecret();
  if (!secret) return null;
  const expiresAt = Math.floor(Date.now() / 1000) + MENU_SESSION_MAX_AGE_SECONDS;
  const payload = `v1.${expiresAt}`;
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyMenuSessionToken(token: string | undefined): boolean {
  const secret = sessionSecret();
  if (!secret || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;

  const expiresAt = Number(parts[1]);
  if (!Number.isInteger(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  const payload = `${parts[0]}.${parts[1]}`;
  const expected = Buffer.from(sign(payload, secret));
  const actual = Buffer.from(parts[2]);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
