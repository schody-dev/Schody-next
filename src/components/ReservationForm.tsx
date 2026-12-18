"use client";

import React, { useState } from "react";
import { Calendar, Clock, Users, CheckCircle2, AlertCircle, Armchair } from "lucide-react";
import type { SeatingZone } from "@/types/club";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
        setErrorMsg(data.error ?? "Nie udało się utworzyć rezerwacji.");
      } else {
        setSuccessMsg(data.message);
        setGuestName("");
        setGuestEmail("");
        setGuestPhone("");
        setNotes("");
      }
    } catch {
      setErrorMsg("Błąd połączenia z serwerem.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rezerwacja" className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="rounded-3xl bg-[#161210] border border-white/12 p-6 sm:p-10 shadow-2xl">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#3B82F6] font-semibold">
            <Armchair className="w-3.5 h-3.5" /> Rezerwacja stolika
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl text-white">
            Zarezerwuj miejsce na Schodach
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#C9BEB2]">
            Poniedziałkowa improwizacja, wtorkowy pub quiz, koncert według kalendarza lub weekendowy House.
          </p>
        </div>

        {successMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 flex items-start gap-3 text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-red-950/70 border border-red-500/40 text-red-200 flex items-start gap-3 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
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
              <label className="block text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                Imię i nazwisko *
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Jan Kowalski"
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                E-mail *
              </label>
              <input
                type="email"
                required
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="jan@domena.pl"
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                Telefon *
              </label>
              <input
                type="tel"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+48 600 000 000"
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                <Calendar className="w-3.5 h-3.5 text-[#E88A3E]" /> Data *
              </label>
              <input
                type="date"
                required
                value={reservationDate}
                onChange={(e) => setReservationDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                <Clock className="w-3.5 h-3.5 text-[#E88A3E]" /> Godzina *
              </label>
              <input
                type="time"
                required
                value={reservationTime}
                onChange={(e) => setReservationTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                <Users className="w-3.5 h-3.5 text-[#E88A3E]" /> Liczba osób *
              </label>
              <input
                type="number"
                required
                min={1}
                max={30}
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
              Strefa lokalu
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ZONES.map((z) => {
                const selected = zone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZone(z.id)}
                    className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                      selected
                        ? "bg-[#231B16] border-[#E88A3E]"
                        : "bg-[#0D0B0A] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="text-sm font-semibold text-white">{z.label}</div>
                    <div className="text-xs text-[#A89C90] mt-0.5">{z.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                Wydarzenie / klimat
              </label>
              <select
                value={eventContext}
                onChange={(e) => setEventContext(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              >
                <option>Kawa &amp; ciasto w ciągu dnia</option>
                <option>Poniedziałkowa improwizacja</option>
                <option>Wtorkowy pub quiz</option>
                <option>Muzyka na żywo (wg kalendarza)</option>
                <option>Weekendowy House z DJ-em</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#B8ACA0] mb-2">
                Uwagi (opcjonalnie)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Np. nazwa drużyny na quiz..."
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A] border border-white/15 text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#E88A3E] text-[#0D0B0A] font-bold text-sm hover:bg-[#f2964b] disabled:opacity-60 transition cursor-pointer"
          >
            {submitting ? "Zapisywanie..." : "Potwierdź rezerwację"}
          </button>
        </form>
      </div>
    </section>
  );
}
