"use client";

import React, { useRef, useState } from "react";
import { Calendar, Clock, Users, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { SeatingZone } from "@/types/club";
import { NEW_YEARS_EVE_DATE, NEW_YEARS_EVE_MESSAGE, VENUE_PHONE_HREF } from "@/lib/venue";

const ZONES: { id: SeatingZone; label: string; hint: string }[] = [
  { id: "sala_glowna", label: "Sala główna", hint: "Drewniane stoliki blisko baru" },
  { id: "antresola_schody", label: "Przy schodach", hint: "Klimatyczny kąt pod żyrandolem" },
  { id: "loza_sofy", label: "Pikowane sofy", hint: "Wygodna ekipa na quiz lub impro" },
  { id: "parkiet_house", label: "Weekend / House DJ", hint: "Blisko energii parkietu i baru" },
];

export function ReservationForm({
  initialDate = "",
  initialEventContext,
  initialZone,
}: {
  initialDate?: string;
  initialEventContext?: string;
  initialZone?: SeatingZone;
}) {
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [reservationDate, setReservationDate] = useState(initialDate);
  const [reservationTime, setReservationTime] = useState("19:30");
  const [guestsCount, setGuestsCount] = useState(4);
  const [zone, setZone] = useState<SeatingZone>(initialZone ?? "sala_glowna");
  const [eventContext, setEventContext] = useState(initialEventContext ?? "Kawa & ciasto w ciągu dnia");
  const [notes, setNotes] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);


  const isNewYearsEve = reservationDate === NEW_YEARS_EVE_DATE;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isNewYearsEve) {
      setSuccessMsg(null);
      setErrorMsg(NEW_YEARS_EVE_MESSAGE);
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }
    setSubmitting(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest_name: guestName,
          guest_email: guestEmail,
          guest_phone: guestPhone,
          reservation_date: reservationDate,
          reservation_time: reservationTime,
          guests_count: guestsCount,
          zone,
          event_context: eventContext,
          notes,
          company_website: companyWebsite,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Nie udało się utworzyć rezerwacji. Sprawdź pola i spróbuj ponownie.");
        requestAnimationFrame(() => errorRef.current?.focus());
      } else {
        setSuccessMsg(data.message);
        setGuestName("");
        setGuestEmail("");
        setGuestPhone("");
        setNotes("");
      }
    } catch {
      setErrorMsg("Błąd połączenia z serwerem. Spróbuj ponownie za chwilę.");
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-label="Formularz rezerwacji" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="frame frame--lg frame--walnut p-6 pt-14 sm:p-10 sm:pt-16" data-reveal>

        {successMsg && (
          <div role="status" aria-live="polite" className="frame frame--sm mb-6 flex items-start gap-3 bg-[#123524] p-4 pt-8 text-sm text-emerald-100">
            <CheckCircle2 aria-hidden="true" className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div ref={errorRef} tabIndex={-1} role="alert" className="frame frame--sm frame--bordeaux mb-6 flex items-start gap-3 p-4 pt-8 text-sm text-red-100">
            <AlertCircle aria-hidden="true" className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot antyspamowy: niewidoczny dla ludzi, boty zwykle go wypełniają. */}
          <div aria-hidden="true" className="hidden">
            <label>
              Strona firmy
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="reservation-date" className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                <Calendar aria-hidden="true" className="w-3.5 h-3.5 text-[#C9A227]" /> Data *
              </label>
              <input
                type="date"
                id="reservation-date"
                name="reservation-date"
                required
                value={reservationDate}
                onChange={(e) => setReservationDate(e.target.value)}
                className="field"
              />
            </div>

            <div>
              <label htmlFor="reservation-time" className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#C9A227]" /> Godzina *
              </label>
              <input
                type="time"
                id="reservation-time"
                name="reservation-time"
                required
                value={reservationTime}
                onChange={(e) => setReservationTime(e.target.value)}
                className="field"
              />
            </div>

            <div>
              <label htmlFor="guests-count" className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                <Users aria-hidden="true" className="w-3.5 h-3.5 text-[#C9A227]" /> Liczba osób *
              </label>
              <input
                type="number"
                id="guests-count"
                inputMode="numeric"
                name="guests-count"
                required
                min={1}
                max={30}
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="field"
              />
            </div>
          </div>

          {isNewYearsEve && (
            <div role="status" aria-live="polite" className="frame frame--sm frame--bordeaux flex items-start gap-3 p-4 pt-8 text-sm text-[#EFE3C8]">
              <AlertCircle aria-hidden="true" className="w-5 h-5 shrink-0 mt-0.5 text-[#C9A227]" />
              <span>
                {NEW_YEARS_EVE_MESSAGE}{" "}
                <a href={VENUE_PHONE_HREF} className="font-semibold text-white underline underline-offset-2">
                  Zadzwoń
                </a>
                , a na inny dzień wybierz inną datę.
              </span>
            </div>
          )}

          <div>
            <span id="zone-label" className="block text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
              Strefa lokalu
            </span>
            <div role="group" aria-labelledby="zone-label" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ZONES.map((z) => {
                const selected = zone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZone(z.id)}
                    aria-pressed={selected}
                    className={`frame frame-hover btn-squircle min-h-11 p-4 text-center cursor-pointer ${
                      selected
                        ? "frame--walnut outline outline-1 outline-offset-3 outline-[#C9A227]/80"
                        : "bg-[#171008]"
                    }`}
                  >
                    <div className="text-sm font-semibold text-white">{z.label}</div>
                    <div className="text-xs text-[#BFAF8E] mt-0.5">{z.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="event-context" className="block text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                Wydarzenie / klimat
              </label>
              <select
                id="event-context"
                name="event-context"
                value={eventContext}
                onChange={(e) => setEventContext(e.target.value)}
                className="field"
              >
                <option>Kawa &amp; ciasto w ciągu dnia</option>
                <option>Poniedziałkowa improwizacja</option>
                <option>Wtorkowy pub quiz</option>
                <option>Muzyka na żywo (wg kalendarza)</option>
                <option>Weekendowy House z DJ-em</option>
              </select>
            </div>

            <div>
              <label htmlFor="notes" className="block text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                Uwagi (opcjonalnie)
              </label>
              <input
                type="text"
                id="notes"
                name="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Np. nazwa drużyny na quiz…"
                className="field"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">Dane kontaktowe</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="guest-name" className="block text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                Imię i nazwisko *
              </label>
              <input
                type="text"
                id="guest-name"
                name="guest-name"
                autoComplete="name"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Jan Kowalski"
                className="field"
              />
            </div>

            <div>
              <label htmlFor="guest-email" className="block text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                E-mail (opcjonalnie)
              </label>
              <input
                type="email"
                id="guest-email"
                name="guest-email"
                autoComplete="email"
                spellCheck={false}
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="jan@domena.pl"
                className="field"
              />
            </div>

            <div>
              <label htmlFor="guest-phone" className="block text-xs uppercase tracking-wider text-[#CBBFA3] mb-2">
                Telefon *
              </label>
              <input
                type="tel"
                id="guest-phone"
                name="guest-phone"
                autoComplete="tel"
                inputMode="tel"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+48 600 000 000"
                className="field"
              />
            </div>
          </div>
          </div>

          <button
            type="submit"
            disabled={submitting || isNewYearsEve}
            className="btn btn-primary btn-squircle w-full cursor-pointer sm:w-auto"
          >
            {submitting ? (<><Loader2 aria-hidden="true" className="mr-2 inline h-4 w-4 animate-spin" />Zapisywanie…</>) : "Potwierdź rezerwację"}
          </button>
          <p className="text-xs text-[#BFAF8E]">
            Bez przedpłaty. Rezerwację zapiszemy od razu — jeśli plany się zmienią, daj nam znać telefonicznie.
          </p>
        </form>
      </div>
    </section>
  );
}
