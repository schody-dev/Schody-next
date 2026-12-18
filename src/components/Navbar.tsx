import Link from "next/link";
import { CalendarDays, UtensilsCrossed, MapPin, Armchair } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0D0B0A]/85 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold tracking-tight text-white flex items-center gap-2"
        >
          <span>Schody</span>
          <span className="text-[11px] font-[family-name:var(--font-jakarta)] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#E88A3E]/15 text-[#E88A3E] border border-[#E88A3E]/30">
            Plac Solny 13
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-[#D6CCC0]">
          <a href="#wydarzenia" className="hover:text-white transition flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="w-4 h-4 text-[#E88A3E]" /> Wydarzenia
          </a>
          <a href="#menu" className="hover:text-white transition flex items-center gap-1.5">
            <UtensilsCrossed aria-hidden="true" className="w-4 h-4 text-[#E88A3E]" /> Menu
          </a>
          <a href="#kontakt" className="hover:text-white transition flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="w-4 h-4 text-[#E88A3E]" /> Kontakt i mapa
          </a>
        </nav>

        <a
          href="#rezerwacja"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E88A3E] text-[#0D0B0A] text-sm font-bold hover:bg-[#f2964b] transition"
        >
          <Armchair aria-hidden="true" className="w-4 h-4" />
          <span>Zarezerwuj</span>
        </a>
      </div>
    </header>
  );
}
