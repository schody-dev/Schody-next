"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Armchair } from "lucide-react";

const LINKS = [
  { href: "/", label: "Start" },
  { href: "/wydarzenia", label: "Wydarzenia" },
  { href: "/menu", label: "Menu" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Navbar() {
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-double border-[#C9A227]/60 bg-[#1A120B]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-3xl font-black tracking-tight text-[#F3E9D2]"
        >
          <span>Schody</span>
          <span className="btn-squircle hidden border border-[#C9A227]/50 px-2.5 py-0.5 font-[family-name:var(--font-jost)] text-[11px] uppercase tracking-widest text-[#DDB84E] sm:inline-block">
            Plac Solny 13
          </span>
        </Link>

        <nav aria-label="Główna" className="hidden items-center gap-7 text-sm md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className={`btn-squircle px-3.5 py-2 uppercase tracking-wider transition-colors hover:bg-[#C9A227]/10 hover:text-white ${
                isCurrent(link.href)
                  ? "font-bold text-[#DDB84E] underline decoration-[#C9A227] decoration-2 underline-offset-8"
                  : "text-[#E4D6B8]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/rezerwacja" className="btn btn-primary btn-squircle !px-5 !py-3" aria-current={isCurrent("/rezerwacja") ? "page" : undefined}>
          <Armchair aria-hidden="true" className="h-4 w-4" />
          <span>Zarezerwuj</span>
        </Link>
      </div>

      {/* Nawigacja mobilna: drugi rząd, zawsze widoczna. */}
      <nav aria-label="Główna mobilna" className="flex justify-center gap-6 border-t border-[#C9A227]/25 px-4 py-2.5 text-[13px] md:hidden">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isCurrent(link.href) ? "page" : undefined}
            className={`btn-squircle px-3 py-1.5 uppercase tracking-wider ${
              isCurrent(link.href)
                ? "font-bold text-[#DDB84E] underline decoration-[#C9A227] decoration-2 underline-offset-4"
                : "text-[#E4D6B8]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
