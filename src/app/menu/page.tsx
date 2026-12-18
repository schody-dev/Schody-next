import type { Metadata } from "next";
import { EditableMenu } from "@/components/EditableMenu";
import { ScenePhoto, SceneTitle } from "@/components/Scene";
import { MENU_PHOTO } from "@/lib/photos";
import { getMenuItems } from "@/lib/menu-data";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Menu klubokawiarni Schody: kawa i ciasta, koktajle i bar oraz przekąski na wieczorne wydarzenia.",
};

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const initialMenu = await getMenuItems();
  return (
    <>
      <SceneTitle
        title="Menu"
        accent="jak z papierowej karty"
        lead="Wybrane pozycje: kawa z rana, ciasto przy stoliku, koktajle pod barem i przekąski na wieczorne wydarzenia. Pełna karta czeka w lokalu."
      />
      <ScenePhoto src={MENU_PHOTO} alt="Espresso nalewane z ekspresu do filiżanek w Schodach" />
      <EditableMenu initialItems={initialMenu} />
    </>
  );
}
