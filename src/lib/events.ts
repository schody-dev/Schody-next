import type { SeatingZone } from "@/types/club";

export interface VenueEvent {
  id: string;
  dayLabel: string;
  /** Dni tygodnia wg JS (0 = niedziela); pusta lista = termin wg kalendarza. */
  weekdays: number[];
  title: string;
  description: string;
  eventContext: string;
  zone: SeatingZone;
  accent: "warm" | "live" | "house";
}

export const EVENTS: VenueEvent[] = [
  {
    id: "impro",
    dayLabel: "Poniedziałek",
    weekdays: [1],
    title: "Improwizacja",
    description: "Wieczory pełne spontanicznych scen, komedii i energii na żywo bez scenariusza.",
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
    eventContext: "Weekendowy House z DJ-em",
    zone: "parkiet_house",
    accent: "house",
  },
];

/** Dzisiejsza data i dzień tygodnia w strefie lokalu. */
export function warsawNow(): { date: Date; weekday: number } {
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
export function nextOccurrence(
  event: VenueEvent,
  today: Date,
  weekday: number,
): { iso: string; inDays: number } | null {
  if (event.weekdays.length === 0) return null;
  const inDays = Math.min(...event.weekdays.map((d) => (d - weekday + 7) % 7));
  const date = new Date(today.getTime() + inDays * 86_400_000);
  return { iso: date.toISOString().slice(0, 10), inDays };
}

export function formatDayMonth(iso: string): string {
  const [, month, day] = iso.split("-");
  return `${Number(day)}.${month}`;
}

/** Link do rezerwacji z prefill wydarzenia (parametry walidowane na podstronie). */
export function reservationHref(event: VenueEvent, occurrence: { iso: string } | null): string {
  const params = new URLSearchParams({ klimat: event.id, strefa: event.zone });
  if (occurrence) params.set("data", occurrence.iso);
  return `/rezerwacja?${params.toString()}`;
}

export const EVENT_CONTEXTS = [
  "Kawa & ciasto w ciągu dnia",
  ...EVENTS.map((e) => e.eventContext),
] as const;
