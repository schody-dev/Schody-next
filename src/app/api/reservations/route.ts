import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/db";
import { consumeRateLimit, getClientIp } from "@/lib/rate-limit";
import { NEW_YEARS_EVE_DATE, NEW_YEARS_EVE_MESSAGE } from "@/lib/venue";

const ALLOWED_ZONES = new Set([
  "sala_glowna",
  "antresola_schody",
  "loza_sofy",
  "parkiet_house",
]);

const RESERVATION_LIMIT = 10;
const RESERVATION_WINDOW_MS = 60 * 60 * 1000;

/** Bieżąca data i godzina w strefie lokalu jako "YYYY-MM-DDTHH:mm". */
function warsawNow(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

export async function POST(req: NextRequest) {
  try {
    const limit = consumeRateLimit(
      `reservations:${getClientIp(req)}`,
      RESERVATION_LIMIT,
      RESERVATION_WINDOW_MS
    );
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Zbyt wiele prób rezerwacji. Spróbuj ponownie później." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
      );
    }

    const body = await req.json().catch(() => ({}));

    // Honeypot: pole ukryte w formularzu, wypełniają je tylko boty.
    if (String(body.company_website ?? "").trim().length > 0) {
      return NextResponse.json({ error: "Nie udało się zapisać rezerwacji." }, { status: 400 });
    }

    const guestName = String(body.guest_name ?? "").trim();
    const guestEmail = String(body.guest_email ?? "").trim();
    const guestPhone = String(body.guest_phone ?? "").trim();
    const reservationDate = String(body.reservation_date ?? "").trim();
    const reservationTime = String(body.reservation_time ?? "").trim();
    const guestsCount = Number(body.guests_count);
    const zone = String(body.zone ?? "sala_glowna");
    const eventContext = String(body.event_context ?? "").trim().slice(0, 120);
    const notes = String(body.notes ?? "").trim().slice(0, 500);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    const timeRegex = /^\d{2}:\d{2}$/;

    if (guestName.length < 2 || guestName.length > 120) {
      return NextResponse.json({ error: "Podaj imię i nazwisko (min. 2 znaki)." }, { status: 400 });
    }
    if (guestEmail.length > 160 || (guestEmail.length > 0 && !emailRegex.test(guestEmail))) {
      return NextResponse.json({ error: "Podaj poprawny adres e-mail." }, { status: 400 });
    }
    if (guestPhone.length > 40 || guestPhone.replace(/\D/g, "").length < 7) {
      return NextResponse.json({ error: "Podaj poprawny numer telefonu." }, { status: 400 });
    }
    if (!dateRegex.test(reservationDate) || !timeRegex.test(reservationTime)) {
      return NextResponse.json({ error: "Wybierz poprawną datę i godzinę." }, { status: 400 });
    }
    if (reservationDate === NEW_YEARS_EVE_DATE) {
      return NextResponse.json({ error: NEW_YEARS_EVE_MESSAGE }, { status: 400 });
    }
    const [hour, minute] = reservationTime.split(":").map(Number);
    const parsed = new Date(`${reservationDate}T${reservationTime}:00Z`);
    if (
      hour > 23 ||
      minute > 59 ||
      Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== reservationDate ||
      `${reservationDate}T${reservationTime}` <= warsawNow()
    ) {
      return NextResponse.json({ error: "Wybierz poprawną, przyszłą datę i godzinę." }, { status: 400 });
    }
    if (!Number.isInteger(guestsCount) || guestsCount < 1 || guestsCount > 30) {
      return NextResponse.json({ error: "Liczba osób musi mieścić się w przedziale 1–30." }, { status: 400 });
    }
    if (!ALLOWED_ZONES.has(zone)) {
      return NextResponse.json({ error: "Wybierz poprawną strefę lokalu." }, { status: 400 });
    }

    const { rows } = await pool.query(
      `INSERT INTO reservations
        (guest_name, guest_email, guest_phone, reservation_date, reservation_time, guests_count, zone, event_context, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, guest_name, reservation_date, reservation_time, guests_count, zone, status, created_at`,
      [
        guestName,
        guestEmail,
        guestPhone,
        reservationDate,
        reservationTime,
        guestsCount,
        zone,
        eventContext,
        notes,
      ]
    );

    return NextResponse.json(
      {
        reservation: rows[0],
        message: "Rezerwacja została zapisana. Do zobaczenia na Schodach przy Placu Solnym 13!",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/reservations error:", err);
    return NextResponse.json({ error: "Nie udało się zapisać rezerwacji." }, { status: 500 });
  }
}
