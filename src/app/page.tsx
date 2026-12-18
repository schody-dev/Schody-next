import { Navbar } from "@/components/Navbar";
import { HeroAndEvents } from "@/components/HeroAndEvents";
import { EditableMenu } from "@/components/EditableMenu";
import { ReservationForm } from "@/components/ReservationForm";
import { LocationMap } from "@/components/LocationMap";
import { pool } from "@/db";
import { dedupeMenuItems } from "@/lib/menu-items";
import {
  NEW_YEARS_EVE_DATE,
  OPENING_HOURS_SHORT,
  VENUE_PHONE_DISPLAY,
  VENUE_PHONE_HREF,
} from "@/lib/venue";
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

/** Dzisiejsza data w strefie lokalu jako "YYYY-MM-DD". */
function warsawToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default async function HomePage() {
  const initialMenu = await getMenuItems();
  const showNewYearsEve = warsawToday() <= NEW_YEARS_EVE_DATE;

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
        {showNewYearsEve && (
          <section aria-label="Sylwester w Schodach" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="rounded-3xl border border-[#E88A3E]/50 bg-[#231B16] px-6 py-5 sm:px-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm sm:text-base text-[#E5DDD3]">
                <strong className="font-[family-name:var(--font-fraunces)] text-lg text-white">
                  Sylwester w Schodach
                </strong>{" "}
                — czw. 31.12, 20:00. Odra Vice: disco, funk i house z winyli. Bilety od 60 zł,
                w cenie toast o północy.
              </p>
              <a
                href={VENUE_PHONE_HREF}
                className="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#E88A3E] text-[#0D0B0A] text-sm font-bold hover:bg-[#f2964b] transition"
              >
                Rezerwacje: {VENUE_PHONE_DISPLAY}
              </a>
            </div>
          </section>
        )}
        <EditableMenu initialItems={initialMenu} />
        <ReservationForm />
        <LocationMap />
      </main>
      <footer className="border-t border-white/10 py-8 px-4 text-center text-xs text-[#9E9286] space-y-2">
        <p>
          Schody • Plac Solny 13, Wrocław •{" "}
          <a href={VENUE_PHONE_HREF} className="underline underline-offset-2 hover:text-white transition">
            tel. {VENUE_PHONE_DISPLAY}
          </a>
        </p>
        <p>{OPENING_HOURS_SHORT}</p>
        <p>Poniedziałek: Impro • Wtorek: Pub Quiz • Live wg kalendarza • Weekend: House DJs</p>
      </footer>
    </div>
  );
}
