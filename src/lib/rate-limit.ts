import type { NextRequest } from "next/server";

/**
 * Lekki rate limiter w pamięci procesu.
 *
 * Na platformach serverless każda instancja ma własną pamięć, więc nie jest to
 * twarda, globalna granica. Nadal znacząco utrudnia automatyczne zgadywanie
 * PIN-u i spam rezerwacyjny z jednego adresu. Przy większym ruchu warto
 * przenieść liczniki do współdzielonego magazynu (np. Redis/Upstash).
 */
const globalForRateLimit = globalThis as unknown as {
  rateLimitHits?: Map<string, number[]>;
};

const hits = globalForRateLimit.rateLimitHits ?? new Map<string, number[]>();
globalForRateLimit.rateLimitHits = hits;

const MAX_TRACKED_KEYS = 10_000;

export function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function recentHits(key: string, windowMs: number, now: number): number[] {
  const cutoff = now - windowMs;
  const recent = (hits.get(key) ?? []).filter((timestamp) => timestamp > cutoff);
  if (recent.length === 0) {
    hits.delete(key);
  } else {
    hits.set(key, recent);
  }
  return recent;
}

function pruneIfNeeded(now: number, windowMs: number) {
  if (hits.size < MAX_TRACKED_KEYS) return;
  for (const key of hits.keys()) {
    recentHits(key, windowMs, now);
    if (hits.size < MAX_TRACKED_KEYS) break;
  }
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

/** Sprawdza limit bez zapisywania kolejnej próby. */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const recent = recentHits(key, windowMs, now);
  if (recent.length < limit) {
    return { allowed: true, retryAfterSeconds: 0 };
  }
  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((recent[0] + windowMs - now) / 1000)
  );
  return { allowed: false, retryAfterSeconds };
}

/** Zapisuje próbę (np. nieudane logowanie). */
export function recordRateLimitHit(key: string, windowMs: number): void {
  const now = Date.now();
  pruneIfNeeded(now, windowMs);
  const recent = recentHits(key, windowMs, now);
  recent.push(now);
  hits.set(key, recent);
}

/** Sprawdza i od razu zapisuje próbę (np. wysłanie rezerwacji). */
export function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const result = checkRateLimit(key, limit, windowMs);
  if (result.allowed) {
    recordRateLimitHit(key, windowMs);
  }
  return result;
}

export function clearRateLimit(key: string): void {
  hits.delete(key);
}
