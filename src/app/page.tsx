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
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:bg-[#C9A227] focus:px-4 focus:py-2 focus:font-bold focus:text-[#171008]"
      >
        Przejdź do treści
      </a>
      <Navbar />
      <main id="tresc" className="flex-1">
        <HeroAndEvents />
        {showNewYearsEve && (
          <section aria-label="Sylwester w Schodach" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="poster flex flex-col gap-3 border border-[#C9A227]/60 bg-[#4A1622] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-sm sm:text-base text-[#EFE3C8]">
                <strong className="font-[family-name:var(--font-fraunces)] text-lg text-white">
                  Sylwester w Schodach
                </strong>{" "}
                — czw. 31.12, 20:00. Odra Vice: disco, funk i house z winyli. Bilety od 60 zł,
                w cenie toast o północy.
              </p>
              <a
                href={VENUE_PHONE_HREF}
                className="inline-flex shrink-0 items-center justify-center border border-[#C9A227] bg-[#C9A227] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#171008] transition-colors hover:bg-[#DDB84E]"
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
      <footer className="rule-double space-y-2 bg-[#101D15] px-4 py-10 text-center text-sm text-[#BFAF8E]">
        <p>
          Schody • Plac Solny 13, Wrocław •{" "}
          <a href={VENUE_PHONE_HREF} className="underline underline-offset-2 hover:text-white transition">
            tel. {VENUE_PHONE_DISPLAY}
          </a>
        </p>
        <p>{OPENING_HOURS_SHORT}</p>
      </footer>
    </div>
  );
}
