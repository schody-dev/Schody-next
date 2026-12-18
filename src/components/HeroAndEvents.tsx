"use client";

import { useEffect, useState } from "react";
import { Mic2, HelpCircle, Music, Disc3, ArrowRight } from "lucide-react";
import { HERO_IMAGE_SRC } from "@/lib/hero-image";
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
      <section className="relative overflow-hidden">
        {/* Ciepłe światło lampy nad sceną. */}
        <div aria-hidden="true" className="lamp-glow pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#D9A441]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-20">
          <div className="relative z-10 lg:col-span-7 lg:-mr-16">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DDB84E]">
              Klubokawiarnia · Plac Solny 13
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-fraunces)] text-5xl font-black leading-[0.98] text-[#F3E9D2] text-balance sm:text-7xl">
              Kawa, schody
              <span className="block font-medium italic text-[#DDB84E]">i wieczory z charakterem.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E4D6B8] sm:text-lg">
              Stare fotele, mosiężne lampy i drewno, które pamięta niejedną rozmowę.
              Od porannej kawy, przez wieczorną kulturę w tygodniu, po weekendowy
              parkiet w rytmie <strong className="text-[#E8B4B8]">House</strong>.
              Wejdź po schodach i zostań na dłużej.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#rezerwacja"
                className="rounded-none border border-[#C9A227] bg-[#C9A227] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#171008] transition-colors hover:bg-[#DDB84E]"
              >
                Zarezerwuj stolik
              </a>
              <a
                href="#menu"
                className="rounded-none border border-[#C9A227]/60 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#F3E9D2] transition-colors hover:bg-[#C9A227]/10"
              >
                Zobacz menu
              </a>
            </div>
            <p className="rule-double mt-10 max-w-md pt-4 text-sm text-[#BFAF8E]">
              Impro w poniedziałki, pub quiz we wtorki, muzyka na żywo według
              kalendarza, a w piątki i soboty House do czwartej rano.
            </p>
          </div>
          <figure className="relative lg:col-span-5">
            <div className="brass-frame overflow-hidden rounded-t-[999px]">
              {/* eslint-disable-next-line @next/next/no-img-element -- ilustracja osadzona jako data URI */}
              <img
                src={HERO_IMAGE_SRC}
                alt="Ilustracja wnętrza klubokawiarni: drewniane schody, zielone aksamitne fotele, lampy i winyle"
                width={800}
                height={1000}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 text-center font-[family-name:var(--font-fraunces)] text-sm italic text-[#BFAF8E]">
              Antresola, loża i parkiet — wybierz swój kąt.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="wydarzenia" className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl font-semibold text-[#F3E9D2] text-balance">
          Tydzień kulturalny i weekendowy House
        </h2>
        <p className="mt-2 text-sm text-[#BFAF8E]">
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
                ? "bg-[#2E1A20] border-[#8E3B46]/50"
                : event.accent === "live"
                  ? "bg-[#24382A] border-white/14"
                  : "bg-[#1C2B20] border-white/10";
            return (
              <a
                key={event.id}
                href="#rezerwacja"
                onClick={() => pickEvent(event, occurrence)}
                aria-label={`Zarezerwuj: ${event.title}${occurrence ? `, najbliżej ${formatDayMonth(occurrence.iso)}` : ""}`}
                className={`poster group block rounded-t-[7rem] border p-6 pt-10 text-center hover:border-[#C9A227]/70 ${palette} ${stepOffset} ${
                  isNearest ? "ring-1 ring-[#C9A227]/70" : ""
                }`}
              >
                <div
                  className={`flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
                    event.accent === "house" ? "text-[#E0A3A8]" : "text-[#C9A227]"
                  }`}
                >
                  <Icon aria-hidden="true" className="w-4 h-4" /> {event.dayLabel}
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl text-white">
                  {event.title}
                </h3>
                <p className={`mt-2 text-sm ${event.accent === "house" ? "text-[#EFD3CE]" : "text-[#CBBFA3]"}`}>
                  {event.description}
                </p>
                {occurrence && (
                  <p className="mt-4 text-xs font-semibold text-white">
                    {occurrence.inDays === 0
                      ? `Dziś · ${formatDayMonth(occurrence.iso)}`
                      : `${isNearest ? "Najbliższe" : "Najbliżej"} · ${formatDayMonth(occurrence.iso)}`}
                  </p>
                )}
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#DDB84E]">
                  Zarezerwuj na to wydarzenie
                  <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            );
          })}
        </div>

        <p className="mt-2 text-sm text-[#BFAF8E]">Na quiz i impro stoliki znikają najszybciej.</p>
      </section>
    </>
  );
}
