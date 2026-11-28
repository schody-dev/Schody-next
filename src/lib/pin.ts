import { timingSafeEqual } from "crypto";

export function pinMatches(candidate: unknown): boolean {
  const expected = process.env.MENU_ADMIN_PIN;
  if (!expected || typeof candidate !== "string" || candidate.length === 0) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
