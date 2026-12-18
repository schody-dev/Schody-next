"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, Clock, Users, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { SeatingZone } from "@/types/club";
import { NEW_YEARS_EVE_DATE, NEW_YEARS_EVE_MESSAGE, VENUE_PHONE_HREF } from "@/lib/venue";

const ZONES: { id: SeatingZone; label: string; hint: string }[] = [
  { id: "sala_glowna", label: "Sala główna", hint: "Drewniane stoliki blisko baru" },
  { id: "antresola_schody", label: "Przy schodach", hint: "Klimatyczny kąt pod żyrandolem" },
  { id: "loza_sofy", label: "Pikowane sofy", hint: "Wygodna ekipa na quiz lub impro" },
  { id: "parkiet_house", label: "Weekend / House DJ", hint: "Blisko energii parkietu i baru" },
];

export function ReservationForm() {
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("19:30");
  const [guestsCount, setGuestsCount] = useState(4);
  const [zone, setZone] = useState<SeatingZone>("sala_glowna");
  const [eventContext, setEventContext] = useState("Kawa & ciasto w ciągu dnia");
  const [notes, setNotes] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  // Wybór wydarzenia z sekcji wydarzeń ustawia datę, klimat i strefę.
  useEffect(() => {
    const onPick = (e: Event) => {
      const detail = (e as CustomEvent<{ date: string; eventContext: string; zone: SeatingZone }>).detail;
      if (detail.date) setReservationDate(detail.date);
      setEventContext(detail.eventContext);
      setZone(detail.zone);
      setErrorMsg(null);
    };
    window.addEventListener("schody:wybierz-wydarzenie", onPick);
    return () => window.removeEventListener("schody:wybierz-wydarzenie", onPick);
  }, []);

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
    <section id="rezerwacja" className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="poster border border-[#C9A227]/45 bg-[#241811] p-6 sm:p-10">
        <div className="mb-8">
          <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl text-white text-balance">
            Zarezerwuj miejsce na Schodach
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#D8C9A8]">
            Najpierw termin i strefa, dane kontaktowe na końcu.
          </p>
        </div>

        {successMsg && (
          <div role="status" aria-live="polite" className="mb-6 p-4 rounded-none bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 flex items-start gap-3 text-sm">
            <CheckCircle2 aria-hidden="true" className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div ref={errorRef} tabIndex={-1} role="alert" className="mb-6 p-4 rounded-none bg-red-950/70 border border-red-500/40 text-red-200 flex items-start gap-3 text-sm">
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
              />
            </div>
          </div>

          {isNewYearsEve && (
            <div role="status" aria-live="polite" className="p-4 rounded-none bg-[#2A1E14] border border-[#C9A227]/60 text-[#EFE3C8] flex items-start gap-3 text-sm">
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
                    className={`rounded-t-[3.5rem] border p-4 pt-6 text-center transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#2A1E14] border-[#C9A227]"
                        : "bg-[#171008] border-white/10 hover:border-white/25"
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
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
                className="w-full px-4 py-3 rounded-none bg-[#171008] border border-white/15 text-white"
              />
            </div>
          </div>
          </div>

          <button
            type="submit"
            disabled={submitting || isNewYearsEve}
            className="w-full sm:w-auto px-8 py-3.5 rounded-none bg-[#C9A227] text-[#171008] font-bold text-sm hover:bg-[#DDB84E] disabled:opacity-60 transition cursor-pointer"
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
