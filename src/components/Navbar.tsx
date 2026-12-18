import Link from "next/link";
import { CalendarDays, UtensilsCrossed, MapPin, Armchair } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-double border-[#C9A227]/60 bg-[#1A120B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-[family-name:var(--font-fraunces)] text-3xl font-black tracking-tight text-[#F3E9D2] flex items-center gap-2"
        >
          <span>Schody</span>
          <span className="hidden border border-[#C9A227]/50 px-2 py-0.5 font-[family-name:var(--font-jost)] text-[11px] uppercase tracking-widest text-[#DDB84E] sm:inline-block">
            Plac Solny 13
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-[#E4D6B8]">
          <a href="#wydarzenia" className="hover:text-white transition flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="w-4 h-4 text-[#C9A227]" /> Wydarzenia
          </a>
          <a href="#menu" className="hover:text-white transition flex items-center gap-1.5">
            <UtensilsCrossed aria-hidden="true" className="w-4 h-4 text-[#C9A227]" /> Menu
          </a>
          <a href="#kontakt" className="hover:text-white transition flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="w-4 h-4 text-[#C9A227]" /> Kontakt i mapa
          </a>
        </nav>

        <a
          href="#rezerwacja"
          className="inline-flex items-center gap-2 border border-[#C9A227] bg-[#C9A227] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-[#171008] transition-colors hover:bg-[#DDB84E]"
        >
          <Armchair aria-hidden="true" className="w-4 h-4" />
          <span>Zarezerwuj</span>
        </a>
      </div>
    </header>
  );
}
