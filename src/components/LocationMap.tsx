import { MapPin, Navigation, Mic2, HelpCircle, Music, Disc3, Phone, Clock } from "lucide-react";
import { OPENING_HOURS, VENUE_PHONE_DISPLAY, VENUE_PHONE_HREF } from "@/lib/venue";

export function LocationMap() {
  const address = "Plac Solny 13, Wrocław";
  const addressQuery = encodeURIComponent(address);
  const embedSrc = `https://www.google.com/maps?q=${addressQuery}&output=embed`;
  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;

  return (
    <section id="kontakt" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 rounded-3xl bg-[#161210] border border-white/12 p-7 flex flex-col justify-between">
          <div className="space-y-5">
            <div>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E88A3E] font-semibold">
                <MapPin aria-hidden="true" className="w-3.5 h-3.5" /> Jak trafić
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl text-white text-balance">
                Schody — Plac Solny 13
              </h2>
            </div>

            <div className="space-y-3 text-sm text-[#E5DDD3]">
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="w-4 h-4 text-[#E88A3E] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white">Adres</div>
                  <div className="text-[#B8ACA0]">{address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" className="w-4 h-4 text-[#E88A3E] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white">Telefon</div>
                  <a
                    href={VENUE_PHONE_HREF}
                    className="text-[#B8ACA0] underline underline-offset-2 hover:text-white transition"
                  >
                    {VENUE_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock aria-hidden="true" className="w-4 h-4 text-[#E88A3E] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white">Godziny otwarcia</div>
                  <ul className="text-[#B8ACA0]">
                    {OPENING_HOURS.map((row) => (
                      <li key={row.days}>
                        {row.days}: {row.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mic2 aria-hidden="true" className="w-4 h-4 text-[#E88A3E] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Poniedziałek:</span>{" "}
                  <span className="text-[#B8ACA0]">Improwizacja</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HelpCircle aria-hidden="true" className="w-4 h-4 text-[#E88A3E] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Wtorek:</span>{" "}
                  <span className="text-[#B8ACA0]">Pub quiz</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Music aria-hidden="true" className="w-4 h-4 text-[#E88A3E] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Muzyka na żywo:</span>{" "}
                  <span className="text-[#B8ACA0]">Według kalendarza</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Disc3 aria-hidden="true" className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Weekendy:</span>{" "}
                  <span className="text-[#93C5FD]">House DJs</span>
                </div>
              </div>
            </div>
          </div>

          <a
            href={externalMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition"
          >
            <Navigation aria-hidden="true" className="w-4 h-4 text-[#E88A3E]" />
            Otwórz w Mapach Google
          </a>
          <a
            href="#rezerwacja"
            className="mt-3 sm:mt-8 sm:ml-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E88A3E] text-[#0D0B0A] text-sm font-bold hover:bg-[#f2964b] transition"
          >
            Zarezerwuj stolik
          </a>
        </div>

        <div className="lg:col-span-7 min-h-[360px] rounded-3xl overflow-hidden border border-white/12 bg-[#161210]">
          <iframe
            title="Mapa Google — Schody, Plac Solny 13"
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[360px] border-0"
          />
        </div>
      </div>
    </section>
  );
}
