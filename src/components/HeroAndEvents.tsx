"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mic2, HelpCircle, Music, Disc3, ArrowRight } from "lucide-react";
import {
  EVENTS,
  formatDayMonth,
  nextOccurrence,
  reservationHref,
  warsawNow,
  type VenueEvent,
} from "@/lib/events";

const EVENT_ICONS: Record<string, typeof Mic2> = {
  impro: Mic2,
  quiz: HelpCircle,
  live: Music,
  house: Disc3,
};

function useWarsawNow() {
  const [now, setNow] = useState<{ date: Date; weekday: number } | null>(null);
  useEffect(() => setNow(warsawNow()), []);
  return now;
}

/** Scena otwierająca stronę główną: kadr z ilustracją w łukowej ramie. */
export function Hero({ photoSrc }: { photoSrc: string }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="lamp-glow pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#D9A441]/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-20">
        <div className="relative z-10 lg:col-span-7 lg:-mr-16" data-reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DDB84E]">
            Klubokawiarnia · Plac Solny 13
          </p>
          <h1 className="mt-5 font-[family-name:var(--font-fraunces)] text-5xl font-black leading-[0.98] text-[#F3E9D2] text-balance sm:text-7xl">
            Kawa, schody
            <span className="block font-medium italic text-[#DDB84E]">i wieczory z charakterem.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E4D6B8] sm:text-lg">
            Po remoncie: surowe wnętrze, lustra, kula dyskotekowa i bar z niebieskim blatem.
            Od porannej kawy, przez wieczorną kulturę w tygodniu, po weekendowy
            parkiet w rytmie <strong className="text-[#E8B4B8]">House</strong>.
            Wejdź po schodach i zostań na dłużej.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/rezerwacja" className="btn btn-primary btn-squircle">Zarezerwuj stolik</Link>
            <Link href="/menu" className="btn btn-ghost">Zobacz menu</Link>
          </div>
          <p className="rule-double mt-10 max-w-md pt-4 text-sm text-[#BFAF8E]">
            Impro w poniedziałki, pub quiz we wtorki, muzyka na żywo według
            kalendarza, a w piątki i soboty House do czwartej rano.
          </p>
        </div>
        <figure className="relative lg:col-span-5" data-reveal>
          <div className="frame frame--lg overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element -- ilustracja osadzona jako data URI */}
            <img
              src={photoSrc}
              alt="Wnętrze Schodów po remoncie: pikowana sofa, stoliki i bar w ciepłym świetle"
              width={800}
              height={1000}
              fetchPriority="high"
              className="hero-parallax aspect-[4/5] w-full object-cover"
            />
          </div>
          <figcaption className="mt-4 text-center font-[family-name:var(--font-fraunces)] text-sm italic text-[#BFAF8E]">
            Nowe wnętrze, ten sam adres — Plac Solny 13.
          </figcaption>
        </figure>
      </div>
      <div aria-hidden="true" className="film-strip" />
    </section>
  );
}

function EventCard({
  event,
  occurrence,
  isNearest,
  stepOffset,
}: {
  event: VenueEvent;
  occurrence: { iso: string; inDays: number } | null;
  isNearest: boolean;
  stepOffset: string;
}) {
  const Icon = EVENT_ICONS[event.id] ?? Music;
  const tone =
    event.accent === "house"
      ? "frame--bordeaux"
      : event.accent === "live"
        ? "bg-[#24382A]"
        : "frame--velvet";
  return (
    <Link
      href={reservationHref(event, occurrence)}
      aria-label={`Zarezerwuj: ${event.title}${occurrence ? `, najbliżej ${formatDayMonth(occurrence.iso)}` : ""}`}
      className={`frame frame-hover group block p-6 pt-12 text-center ${tone} ${stepOffset} ${
        isNearest ? "outline outline-1 outline-offset-4 outline-[#C9A227]/80" : ""
      }`}
      data-reveal
    >
      <div
        className={`flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
          event.accent === "house" ? "text-[#E0A3A8]" : "text-[#C9A227]"
        }`}
      >
        <Icon aria-hidden="true" className="h-4 w-4" /> {event.dayLabel}
      </div>
      <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl text-white">{event.title}</h3>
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
      <span className="btn-squircle mt-4 inline-flex min-h-11 items-center gap-1.5 border border-[#C9A227]/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#DDB84E] transition-colors group-hover:bg-[#C9A227]/15">
        Zarezerwuj na to wydarzenie
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/** Plakaty wydarzeń wznoszące się jak stopnie; klik prowadzi do rezerwacji z prefill. */
export function EventsBoard() {
  const now = useWarsawNow();
  const occurrences = EVENTS.map((event) => (now ? nextOccurrence(event, now.date, now.weekday) : null));
  const nearestInDays = Math.min(
    ...occurrences.filter((o): o is NonNullable<typeof o> => o !== null).map((o) => o.inDays),
    Number.POSITIVE_INFINITY,
  );
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:pb-14">
        {EVENTS.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            occurrence={occurrences[index]}
            isNearest={occurrences[index] !== null && occurrences[index]!.inDays === nearestInDays}
            stepOffset={["lg:mt-14", "lg:mt-9", "lg:mt-5", "lg:mt-0"][index]}
          />
        ))}
      </div>
      <p className="mt-2 text-sm text-[#BFAF8E]">Na quiz i impro stoliki znikają najszybciej.</p>
    </div>
  );
}

/** Zapowiedź dzisiejszego / najbliższego wydarzenia na stronie głównej. */
export function TonightCard() {
  const now = useWarsawNow();
  if (!now) return null;
  const withOccurrence = EVENTS.map((event) => ({
    event,
    occurrence: nextOccurrence(event, now.date, now.weekday),
  })).filter((x): x is { event: VenueEvent; occurrence: { iso: string; inDays: number } } => x.occurrence !== null);
  const nearest = withOccurrence.sort((a, b) => a.occurrence.inDays - b.occurrence.inDays)[0];
  if (!nearest) return null;
  const { event, occurrence } = nearest;
  return (
    <div className="frame frame--sm frame--walnut flex flex-col items-start gap-4 p-7 pt-9 sm:flex-row sm:items-center sm:justify-between sm:p-9 sm:pt-12" data-reveal>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#DDB84E]">
          {occurrence.inDays === 0 ? `Dziś w Schodach · ${formatDayMonth(occurrence.iso)}` : `Najbliższe wydarzenie · ${formatDayMonth(occurrence.iso)}`}
        </p>
        <p className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-white">
          {event.title}
          <span className="ml-3 align-middle font-[family-name:var(--font-jost)] text-sm font-normal text-[#CBBFA3]">
            {event.dayLabel}
          </span>
        </p>
        <p className="mt-1 max-w-xl text-sm text-[#D8C9A8]">{event.description}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <Link href={reservationHref(event, occurrence)} className="btn btn-primary btn-squircle">Zarezerwuj na dziś</Link>
        <Link href="/wydarzenia" className="btn btn-ghost">Cały tydzień</Link>
      </div>
    </div>
  );
}
