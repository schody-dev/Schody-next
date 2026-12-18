import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { ScenePhoto, SceneTitle } from "@/components/Scene";
import { RESERVATION_PHOTO } from "@/lib/photos";
import { EVENTS } from "@/lib/events";
import type { SeatingZone } from "@/types/club";

export const metadata: Metadata = {
  title: "Rezerwacja",
  description:
    "Zarezerwuj stolik w Schodach: sala główna, antresola przy schodach, pikowane sofy albo parkiet House.",
};

const ZONES: SeatingZone[] = ["sala_glowna", "antresola_schody", "loza_sofy", "parkiet_house"];

function validDate(value: string | undefined): string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? "" : value;
}

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ data?: string; klimat?: string; strefa?: string }>;
}) {
  const params = await searchParams;
  const event = EVENTS.find((e) => e.id === params.klimat);
  const zone = ZONES.includes(params.strefa as SeatingZone)
    ? (params.strefa as SeatingZone)
    : event?.zone;

  return (
    <>
      <SceneTitle
        title="Zarezerwuj miejsce"
        accent="na Schodach"
        lead="Najpierw termin i strefa, dane kontaktowe na końcu. Bez przedpłaty — rezerwację zapiszemy od razu."
      />
      <ScenePhoto src={RESERVATION_PHOTO} alt="Bar Schodów z ekspresem i neonową lampą w nastrojowym świetle" />
      <ReservationForm
        initialDate={validDate(params.data)}
        initialEventContext={event?.eventContext}
        initialZone={zone}
      />
    </>
  );
}
