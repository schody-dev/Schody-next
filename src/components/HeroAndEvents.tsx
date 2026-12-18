"use client";

import { useEffect, useState } from "react";
import { Mic2, HelpCircle, Music, Disc3, Sparkles, ArrowRight } from "lucide-react";
import type { SeatingZone } from "@/types/club";

interface VenueEvent {
  id: string;
  dayLabel: string;
  /** Dni tygodnia wg JS (0 = niedziela); pusta lista = termin wg kalendarza. */
  weekdays: number[];
  title: string;
  description: string;
  icon: typeof Mic2;
  eventContext: string;
  zone: SeatingZone;
  accent: "warm" | "live" | "house";
}

const EVENTS: VenueEvent[] = [
  {
    id: "impro",
    dayLabel: "Poniedziałek",
    weekdays: [1],
    title: "Improwizacja",
    description: "Wieczory pełne spontanicznych scen, komedii i energii na żywo bez scenariusza.",
    icon: Mic2,
    eventContext: "Poniedziałkowa improwizacja",
    zone: "antresola_schody",
    accent: "warm",
  },
  {
    id: "quiz",
    dayLabel: "Wtorek",
    weekdays: [2],
    title: "Pub Quiz",
    description: "Zbierz ekipę, zarezerwuj stolik lub sofę i powalcz o punkty przy kawie, piwie lub drinku.",
    icon: HelpCircle,
    eventContext: "Wtorkowy pub quiz",
    zone: "loza_sofy",
    accent: "warm",
  },
  {
    id: "live",
    dayLabel: "Według kalendarza",
    weekdays: [],
    title: "Muzyka na żywo",
    description: "Koncerty i kameralne występy na żywo w wybrane dni tygodnia zgodnie z kalendarzem.",
    icon: Music,
    eventContext: "Muzyka na żywo (wg kalendarza)",
    zone: "sala_glowna",
    accent: "live",
  },
  {
    id: "house",
    dayLabel: "Weekendy (Pt–Sob)",
    weekdays: [5, 6],
    title: "House DJs",
    description: "Wieczorna i nocna selekcja muzyki House grana przez najlepszych DJ-ów.",
    icon: Disc3,
    eventContext: "Weekendowy House z DJ-em",
    zone: "parkiet_house",
    accent: "house",
  },
];

/** Dzisiejsza data i dzień tygodnia w strefie lokalu. */
function warsawNow(): { date: Date; weekday: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    date: new Date(Date.UTC(Number(get("year")), Number(get("month")) - 1, Number(get("day")))),
    weekday: weekdayMap[get("weekday")] ?? 0,
  };
}

/** Najbliższa data wydarzenia (dziś = 0) jako "YYYY-MM-DD" oraz za ile dni. */
function nextOccurrence(event: VenueEvent, today: Date, weekday: number): { iso: string; inDays: number } | null {
  if (event.weekdays.length === 0) return null;
  const inDays = Math.min(...event.weekdays.map((d) => (d - weekday + 7) % 7));
  const date = new Date(today.getTime() + inDays * 86_400_000);
  return { iso: date.toISOString().slice(0, 10), inDays };
}

function formatDayMonth(iso: string): string {
  const [, month, day] = iso.split("-");
  return `${Number(day)}.${month}`;
}

export function HeroAndEvents() {
  const [now, setNow] = useState<{ date: Date; weekday: number } | null>(null);
  useEffect(() => setNow(warsawNow()), []);

  const occurrences = EVENTS.map((event) =>
    now ? nextOccurrence(event, now.date, now.weekday) : null,
  );
  const nearestInDays = Math.min(
    ...occurrences.filter((o): o is NonNullable<typeof o> => o !== null).map((o) => o.inDays),
    Number.POSITIVE_INFINITY,
  );

  const pickEvent = (event: VenueEvent, occurrence: { iso: string } | null) => {
    window.dispatchEvent(
      new CustomEvent("schody:wybierz-wydarzenie", {
        detail: { date: occurrence?.iso ?? "", eventContext: event.eventContext, zone: event.zone },
      }),
    );
  };

  return (
    <>
      <section className="relative pt-14 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#1C1512] via-[#14100E] to-[#0E1322] border border-white/12 p-7 sm:p-12 shadow-2xl overflow-hidden relative">
          {/* Sygnatura miejsca: stopnie wznoszące się ku parkietowi. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-end gap-1.5 pr-6 sm:pr-10 opacity-70">
            {[10, 22, 36, 54, 76, 104].map((height, i) => (
              <div
                key={height}
                style={{ height }}
                className={`w-8 sm:w-12 rounded-t-md ${i === 5 ? "bg-[#3B82F6]/35" : "bg-[#E88A3E]/25"}`}
              />
            ))}
          </div>
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/12 text-xs text-[#E88A3E] font-medium">
              <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
              Klubokawiarnia • Plac Solny 13
            </div>

            <h1 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-6xl font-semibold leading-[1.08] text-white text-balance">
              Kawa, schody i wieczory z charakterem.
            </h1>

            <p className="text-base sm:text-lg text-[#D5C9BC] leading-relaxed">
              Od porannej kawy, przez wieczorną kulturę w tygodniu, po weekendowy parkiet w rytmie{" "}
              <strong className="text-[#93C5FD]">House</strong>. Wejdź po schodach i zostań na dłużej.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#rezerwacja"
                className="px-6 py-3 rounded-xl bg-[#E88A3E] text-[#0D0B0A] font-bold text-sm hover:bg-[#f2964b] transition"
              >
                Zarezerwuj stolik
              </a>
              <a
                href="#menu"
                className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition"
              >
                Zobacz menu
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="wydarzenia" className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl text-white text-balance">
          Tydzień kulturalny i weekendowy House
        </h2>
        <p className="mt-2 text-sm text-[#A89C90]">
          Wybierz wydarzenie — datę i strefę ustawimy w formularzu rezerwacji.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:pb-14">
          {EVENTS.map((event, index) => {
            const occurrence = occurrences[index];
            const isNearest = occurrence !== null && occurrence.inDays === nearestInDays;
            const Icon = event.icon;
            const stepOffset = ["lg:mt-14", "lg:mt-9", "lg:mt-5", "lg:mt-0"][index];
            const palette =
              event.accent === "house"
                ? "bg-gradient-to-br from-[#131C33] to-[#171210] border-[#3B82F6]/35"
                : event.accent === "live"
                  ? "bg-[#1E1813] border-white/14"
                  : "bg-[#171210] border-white/10";
            return (
              <a
                key={event.id}
                href="#rezerwacja"
                onClick={() => pickEvent(event, occurrence)}
                aria-label={`Zarezerwuj: ${event.title}${occurrence ? `, najbliżej ${formatDayMonth(occurrence.iso)}` : ""}`}
                className={`group block p-6 rounded-2xl border transition hover:border-[#E88A3E]/60 ${palette} ${stepOffset} ${
                  isNearest ? "ring-1 ring-[#E88A3E]/70" : ""
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                    event.accent === "house" ? "text-[#60A5FA]" : "text-[#E88A3E]"
                  }`}
                >
                  <Icon aria-hidden="true" className="w-4 h-4" /> {event.dayLabel}
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl text-white">
                  {event.title}
                </h3>
                <p className={`mt-2 text-sm ${event.accent === "house" ? "text-[#C7D2FE]" : "text-[#B8ACA0]"}`}>
                  {event.description}
                </p>
                {occurrence && (
                  <p className="mt-4 text-xs font-semibold text-white">
                    {occurrence.inDays === 0
                      ? `Dziś · ${formatDayMonth(occurrence.iso)}`
                      : `${isNearest ? "Najbliższe" : "Najbliżej"} · ${formatDayMonth(occurrence.iso)}`}
                  </p>
                )}
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E88A3E]">
                  Zarezerwuj na to wydarzenie
                  <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            );
          })}
        </div>

        <p className="mt-2 text-sm text-[#A89C90]">Na quiz i impro stoliki znikają najszybciej.</p>
      </section>
    </>
  );
}
