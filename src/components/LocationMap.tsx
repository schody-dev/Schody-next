import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import { OPENING_HOURS, VENUE_PHONE_DISPLAY, VENUE_PHONE_HREF } from "@/lib/venue";

export function LocationMap() {
  const address = "Plac Solny 13, Wrocław";
  const addressQuery = encodeURIComponent(address);
  const embedSrc = `https://www.google.com/maps?q=${addressQuery}&output=embed`;
  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;

  return (
    <section id="kontakt" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="poster flex flex-col justify-between border border-[#C9A227]/40 bg-[#1C2B20] p-7 lg:col-span-5">
          <div className="space-y-5">
            <div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-3xl text-white text-balance">
                Schody — Plac Solny 13
              </h2>
            </div>

            <div className="space-y-3 text-sm text-[#EFE3C8]">
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="w-4 h-4 text-[#C9A227] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white">Adres</div>
                  <div className="text-[#CBBFA3]">{address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" className="w-4 h-4 text-[#C9A227] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white">Telefon</div>
                  <a
                    href={VENUE_PHONE_HREF}
                    className="text-[#CBBFA3] underline underline-offset-2 hover:text-white transition"
                  >
                    {VENUE_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock aria-hidden="true" className="w-4 h-4 text-[#C9A227] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white">Godziny otwarcia</div>
                  <ul className="text-[#CBBFA3]">
                    {OPENING_HOURS.map((row) => (
                      <li key={row.days}>
                        {row.days}: {row.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>

          <a
            href={externalMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 border border-[#C9A227]/50 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-[#F3E9D2] transition-colors hover:bg-[#C9A227]/10"
          >
            <Navigation aria-hidden="true" className="w-4 h-4 text-[#C9A227]" />
            Otwórz w Mapach Google
          </a>
          <a
            href="#rezerwacja"
            className="mt-3 inline-flex items-center justify-center gap-2 border border-[#C9A227] bg-[#C9A227] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#171008] transition-colors hover:bg-[#DDB84E] sm:ml-3 sm:mt-8"
          >
            Zarezerwuj stolik
          </a>
        </div>

        <div className="brass-frame min-h-[360px] overflow-hidden bg-[#1A2A20] lg:col-span-7">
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
