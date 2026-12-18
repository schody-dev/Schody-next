import type { Metadata } from "next";
import { EventsBoard } from "@/components/HeroAndEvents";
import { ScenePhoto, SceneTitle } from "@/components/Scene";
import { EVENTS_PHOTO } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Wydarzenia",
  description:
    "Tydzień w Schodach: poniedziałkowa improwizacja, wtorkowy pub quiz, muzyka na żywo według kalendarza i weekendowy House z DJ-ami.",
};

export default function EventsPage() {
  return (
    <>
      <SceneTitle
        title="Tydzień kulturalny"
        accent="i weekendowy House"
        lead="Cztery plakaty, cztery wieczory. Wybierz wydarzenie — datę, klimat i strefę ustawimy w formularzu rezerwacji."
      />
      <ScenePhoto src={EVENTS_PHOTO} alt="Parkiet Schodów podczas weekendowej imprezy" />
      <section aria-label="Wydarzenia tygodnia" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <EventsBoard />
      </section>
    </>
  );
}
