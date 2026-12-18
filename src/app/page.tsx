import Link from "next/link";
import { Hero, TonightCard } from "@/components/HeroAndEvents";
import { getMenuItems } from "@/lib/menu-data";
import { HERO_PHOTO } from "@/lib/photos";

export const dynamic = "force-dynamic";

const SCENES = [
  {
    href: "/wydarzenia",
    title: "Wydarzenia",
    text: "Impro, pub quiz, muzyka na żywo i weekendowy House — cały tydzień na plakatach.",
  },
  {
    href: "/menu",
    title: "Menu",
    text: "Kawa i ciasta za dnia, koktajle pod barem wieczorem, przekąski na dłuższe siedzenie.",
  },
  {
    href: "/kontakt",
    title: "Kontakt",
    text: "Plac Solny 13, godziny otwarcia i mapa — znajdziesz nas po schodach.",
  },
];

export default async function HomePage() {
  const menu = await getMenuItems();
  const teaser = menu.filter((item) => item.is_available).slice(0, 3);

  return (
    <>
      <Hero photoSrc={HERO_PHOTO} />
      <section aria-label="Najbliższe wydarzenie" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <TonightCard />
      </section>

      {teaser.length > 0 && (
        <section aria-label="Z karty Schodów" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="frame frame--paper p-7 pt-12 text-[#2A1E14] sm:p-10 sm:pt-14" data-reveal>
            <h2 className="text-center font-[family-name:var(--font-fraunces)] text-3xl font-semibold sm:text-4xl">
              Z karty <span className="italic text-[#6E2434]">Schodów</span>
            </h2>
            <ul className="mx-auto mt-6 max-w-2xl divide-y divide-dashed divide-[#8A6D2F]/40">
              {teaser.map((item) => (
                <li key={item.id} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="font-[family-name:var(--font-fraunces)] text-xl font-semibold">{item.name}</span>
                  <span className="font-[family-name:var(--font-fraunces)] text-lg font-bold italic text-[#6E2434] tabular-nums">
                    {new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(item.price_pln)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center">
              <Link href="/menu" className="btn border-[#8A6D2F] text-[#2A1E14] hover:bg-[#8A6D2F]/10">
                Pełne menu
              </Link>
            </p>
          </div>
        </section>
      )}

      <section aria-label="Sceny Schodów" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SCENES.map((scene, index) => (
            <Link
              key={scene.href}
              href={scene.href}
              className={`frame frame-hover frame--velvet block p-7 pt-12 text-center ${index === 1 ? "md:mt-8" : ""}`}
              data-reveal
            >
              <h2 className="font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-white">
                {scene.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CBBFA3]">{scene.text}</p>
              <span className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#DDB84E]">
                Wejdź
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
