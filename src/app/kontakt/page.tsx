import type { Metadata } from "next";
import { LocationMap } from "@/components/LocationMap";
import { ScenePhoto, SceneTitle } from "@/components/Scene";
import { CONTACT_PHOTO } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Schody, Plac Solny 13 we Wrocławiu — adres, telefon 512 599 169, godziny otwarcia i mapa dojazdu.",
};

export default function ContactPage() {
  return (
    <>
      <SceneTitle
        title="Plac Solny 13"
        accent="wejdź po schodach"
        lead="Jesteśmy w samym sercu Wrocławia. Zadzwoń, sprawdź godziny i wpadnij — drzwi są otwarte od dziesiątej."
      />
      <ScenePhoto src={CONTACT_PHOTO} alt="Wejście do Schodów przy Placu Solnym 13 z szyldem nad schodami" />
      <LocationMap />
    </>
  );
}
