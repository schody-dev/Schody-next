import { Navbar } from "@/components/Navbar";
import { HeroAndEvents } from "@/components/HeroAndEvents";
import { EditableMenu } from "@/components/EditableMenu";
import { ReservationForm } from "@/components/ReservationForm";
import { LocationMap } from "@/components/LocationMap";
import { pool } from "@/db";
import { dedupeMenuItems } from "@/lib/menu-items";
import type { MenuItem } from "@/types/club";

export const dynamic = "force-dynamic";

async function getMenuItems(): Promise<MenuItem[]> {
  try {
    const { rows } = await pool.query(
      `SELECT id, category, name, description, price_pln::float AS price_pln, vibe_tag, is_available, sort_order
       FROM menu_items
       ORDER BY sort_order ASC, name ASC`
    );
    return dedupeMenuItems(rows as MenuItem[]);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const initialMenu = await getMenuItems();

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#tresc"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-xl focus:bg-[#E88A3E] focus:px-4 focus:py-2 focus:font-bold focus:text-[#0D0B0A]"
      >
        Przejdź do treści
      </a>
      <Navbar />
      <main id="tresc" className="flex-1">
        <HeroAndEvents />
        <EditableMenu initialItems={initialMenu} />
        <ReservationForm />
        <LocationMap />
      </main>
      <footer className="border-t border-white/10 py-8 px-4 text-center text-xs text-[#9E9286]">
        Schody • Plac Solny 13 • Poniedziałek: Impro • Wtorek: Pub Quiz • Live wg kalendarza • Weekend: House DJs
      </footer>
    </div>
  );
}
