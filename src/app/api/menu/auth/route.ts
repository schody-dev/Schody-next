import { NextRequest, NextResponse } from "next/server";
import {
  createMenuSessionToken,
  MENU_SESSION_COOKIE,
  MENU_SESSION_MAX_AGE_SECONDS,
  pinMatches,
} from "@/lib/pin";
import {
  checkRateLimit,
  clearRateLimit,
  getClientIp,
  recordRateLimitHit,
} from "@/lib/rate-limit";

const AUTH_FAILURE_LIMIT = 5;
const AUTH_FAILURE_WINDOW_MS = 15 * 60 * 1000;

function authRateLimitKey(req: NextRequest): string {
  return `menu-auth:${getClientIp(req)}`;
}

export async function POST(req: NextRequest) {
  const key = authRateLimitKey(req);
  const limit = checkRateLimit(key, AUTH_FAILURE_LIMIT, AUTH_FAILURE_WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Zbyt wiele nieudanych prób. Spróbuj ponownie później." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  const body = await req.json().catch(() => ({}));
  if (!pinMatches(body?.pin)) {
    recordRateLimitHit(key, AUTH_FAILURE_WINDOW_MS);
    return NextResponse.json({ error: "Nieprawidłowy PIN." }, { status: 401 });
  }

  const token = createMenuSessionToken();
  if (!token) {
    return NextResponse.json(
      { error: "Logowanie administratora nie jest skonfigurowane." },
      { status: 503 }
    );
  }

  clearRateLimit(key);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(MENU_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MENU_SESSION_MAX_AGE_SECONDS,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(MENU_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
