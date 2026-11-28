# Schody — Klubokawiarnia (Plac Solny 13)

Aplikacja w **Next.js (App Router + TypeScript)** + **Tailwind CSS** + **PostgreSQL (Neon / Supabase)** + **Google Fonts** + **Lucide Icons**.

## Harmonogram i funkcje
- **Poniedziałek:** Improwizacja
- **Wtorek:** Pub quiz
- **Muzyka na żywo:** według kalendarza
- **Weekendy:** muzyka House grana przez DJ-ów
- **Edycja menu:** chroniona PIN-em `<własny PIN>` (również w API `/api/menu` przez `MENU_ADMIN_PIN`)
- **Rezerwacje:** zapisywane do tabeli `reservations` przez `/api/reservations`
- **Lokalizacja:** Plac Solny 13 (widżet Google Maps + link nawigacji)

## Uruchomienie lokalne
1. Skopiuj `.env.example` do `.env.local` i uzupełnij `DATABASE_URL` oraz `MENU_ADMIN_PIN=<własny PIN>`.
2. Wykonaj `src/db/schema.sql` w bazie PostgreSQL.
3. Zainstaluj zależności: `npm install`
4. Uruchom: `npm run dev`
