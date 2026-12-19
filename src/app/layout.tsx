import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ClientFx } from "@/components/ClientFx";
import { warsawToday } from "@/lib/menu-data";
import {
  NEW_YEARS_EVE_DATE,
  OPENING_HOURS_SHORT,
  VENUE_PHONE_DISPLAY,
  VENUE_PHONE_HREF,
} from "@/lib/venue";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Schody — Plac Solny 13 | Klubokawiarnia & House",
    template: "%s — Schody, Plac Solny 13",
  },
  description:
    "W poniedziałki improwizacja, we wtorki pub quiz, muzyka na żywo według kalendarza, a w weekendy muzyka House z DJ-ami.",
};

export const viewport: Viewport = {
  themeColor: "#14231B",
  width: "device-width",
  initialScale: 1,
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const showNewYearsEve = warsawToday() <= NEW_YEARS_EVE_DATE;
  return (
    <html lang="pl" className={`${fraunces.variable} ${jost.variable} scroll-smooth`}>
      <body className="grain vignette flex min-h-screen flex-col font-[family-name:var(--font-jost)] text-[#F3E9D2] antialiased">
        <a
          href="#tresc"
          className="btn-squircle sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:bg-[#C9A227] focus:px-4 focus:py-2 focus:font-bold focus:text-[#171008]"
        >
          Przejdź do treści
        </a>
        <ClientFx />
        <Navbar />
        {showNewYearsEve && (
          <section aria-label="Sylwester w Schodach" className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
            <div className="frame frame--sm frame--bordeaux flex flex-col gap-3 px-6 pb-6 pt-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-sm text-[#EFE3C8] sm:text-base">
                <strong className="font-[family-name:var(--font-fraunces)] text-lg text-white">
                  Sylwester w Schodach
                </strong>{" "}
                — czw. 31.12, 20:00. Odra Vice: disco, funk i house z winyli. Bilety od 60 zł,
                w cenie toast o północy.
              </p>
              <a href={VENUE_PHONE_HREF} className="btn btn-primary shrink-0">
                Rezerwacje: {VENUE_PHONE_DISPLAY}
              </a>
            </div>
          </section>
        )}
        <main id="tresc" className="flex-1">
          {children}
        </main>
        <div aria-hidden="true" className="film-strip" />
        <footer className="space-y-2 bg-[#101D15] px-4 py-10 text-center text-sm text-[#BFAF8E]">
          <p className="font-[family-name:var(--font-fraunces)] text-xl italic text-[#E4D6B8]">
            Schody — kawa, kultura i House
          </p>
          <p>
            Plac Solny 13, Wrocław •{" "}
            <a href={VENUE_PHONE_HREF} className="underline underline-offset-2 transition hover:text-white">
              tel. {VENUE_PHONE_DISPLAY}
            </a>
          </p>
          <p>{OPENING_HOURS_SHORT}</p>
        </footer>
      </body>
    </html>
  );
}
