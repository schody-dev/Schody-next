import { NextRequest, NextResponse } from "next/server";
import { pinMatches } from "@/lib/pin";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  if (!pinMatches(body?.pin)) {
    return NextResponse.json({ error: "Nieprawidłowy PIN." }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}
