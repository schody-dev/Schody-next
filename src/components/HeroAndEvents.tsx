import { Mic2, HelpCircle, Music, Disc3, Sparkles } from "lucide-react";

export function HeroAndEvents() {
  return (
    <>
      <section className="relative pt-14 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#1C1512] via-[#14100E] to-[#0E1322] border border-white/12 p-7 sm:p-12 shadow-2xl overflow-hidden relative">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/12 text-xs text-[#E88A3E] font-medium">
              <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
              Klubokawiarnia • Plac Solny 13
            </div>

            <h1 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-6xl font-semibold leading-[1.08] text-white text-balance">
              Kawa, schody i wieczory z charakterem.
            </h1>

            <p className="text-base sm:text-lg text-[#D5C9BC] leading-relaxed">
              W tygodniu spotykamy się na kulturze: w <strong className="text-white">poniedziałki</strong> na
              improwizacji, we <strong className="text-white">wtorki</strong> na pub quizie, a na{" "}
              <strong className="text-white">muzykę na żywo</strong> zaglądamy według kalendarza. W weekendy
              podkręcamy bar i parkiet w rytmie <strong className="text-[#93C5FD]">House</strong> z najlepszymi DJ-ami.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#rezerwacja"
                className="px-6 py-3 rounded-xl bg-[#E88A3E] text-[#0D0B0A] font-bold text-sm hover:bg-[#f2964b] transition"
              >
                Zarezerwuj stolik
              </a>
              <a
                href="#menu"
                className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition"
              >
                Zobacz menu
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="wydarzenia" className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-[0.2em] text-[#E88A3E] font-semibold">
            Rytm miejsca
          </span>
          <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl text-white text-balance">
            Tydzień kulturalny i weekendowy House
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-[#171210] border border-white/10">
            <div className="flex items-center gap-2 text-[#E88A3E] text-xs font-bold uppercase tracking-wider">
              <Mic2 aria-hidden="true" className="w-4 h-4" /> Poniedziałek
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl text-white">
              Improwizacja
            </h3>
            <p className="mt-2 text-sm text-[#B8ACA0]">
              Wieczory pełne spontanicznych scen, komedii i energii na żywo bez scenariusza.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171210] border border-white/10">
            <div className="flex items-center gap-2 text-[#E88A3E] text-xs font-bold uppercase tracking-wider">
              <HelpCircle aria-hidden="true" className="w-4 h-4" /> Wtorek
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl text-white">
              Pub Quiz
            </h3>
            <p className="mt-2 text-sm text-[#B8ACA0]">
              Zbierz ekipę, zarezerwuj stolik lub sofę i powalcz o punkty przy kawie, piwie lub drinku.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171210] border border-white/10">
            <div className="flex items-center gap-2 text-[#E88A3E] text-xs font-bold uppercase tracking-wider">
              <Music aria-hidden="true" className="w-4 h-4" /> Według kalendarza
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl text-white">
              Muzyka na żywo
            </h3>
            <p className="mt-2 text-sm text-[#B8ACA0]">
              Koncerty i kameralne występy na żywo w wybrane dni tygodnia zgodnie z kalendarzem.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#131C33] to-[#171210] border border-[#3B82F6]/35">
            <div className="flex items-center gap-2 text-[#60A5FA] text-xs font-bold uppercase tracking-wider">
              <Disc3 aria-hidden="true" className="w-4 h-4" /> Weekendy (Pt–Sob)
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl text-white">
              House DJs
            </h3>
            <p className="mt-2 text-sm text-[#C7D2FE]">
              Wieczorna i nocna selekcja muzyki House grana przez najlepszych DJ-ów.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#rezerwacja"
            className="px-6 py-3 rounded-xl bg-[#E88A3E] text-[#0D0B0A] font-bold text-sm hover:bg-[#f2964b] transition"
          >
            Zarezerwuj stolik na wydarzenie
          </a>
          <span className="text-sm text-[#A89C90]">Na quiz i impro stoliki znikają najszybciej.</span>
        </div>
      </section>
    </>
  );
}
