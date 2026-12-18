# Schody — Klubokawiarnia (Plac Solny 13)

Aplikacja w **Next.js (App Router + TypeScript)** + **Tailwind CSS** + **PostgreSQL (Neon / Supabase)** + **Google Fonts** + **Lucide Icons**.

## Harmonogram i funkcje
- **Poniedziałek:** Improwizacja
- **Wtorek:** Pub quiz
- **Muzyka na żywo:** według kalendarza
- **Weekendy:** muzyka House grana przez DJ-ów
- **Edycja menu:** chroniona hasłem administratora z `MENU_ADMIN_PIN` (sesja w cookie httpOnly, limit nieudanych prób logowania)
- **Rezerwacje:** zapisywane do tabeli `reservations` przez `/api/reservations`
- **Lokalizacja:** Plac Solny 13 (widżet Google Maps + link nawigacji)

## Uruchomienie lokalne
1. Skopiuj `.env.example` do `.env.local` i uzupełnij `DATABASE_URL` oraz długie, losowe `MENU_ADMIN_PIN`.
2. Wykonaj `src/db/schema.sql` w bazie PostgreSQL.
3. Zainstaluj zależności: `npm install`
4. Uruchom: `npm run dev`

## Skrypty
- `npm run dev` — serwer deweloperski
- `npm run build` — build produkcyjny
- `npm run lint` — ESLint
- `npm run typecheck` — sprawdzenie typów TypeScript
