# Rejestr assetów (licence ledger)

Zdjęcia lokalu Schody — materiały właściciela (użytkownik prowadzi lokal).
Pobrano 2026-12-18, przycięto do ram i skompresowano do WebP; osadzone jako
data URI w `src/lib/photos.ts` (snapshot-push przyjmuje tylko UTF-8).
Zdjęć gości ani przewodników nie użyto.

| Scena | Stała | Źródło | Uwaga |
|---|---|---|---|
| Hero `/` | `HERO_PHOTO` | Profil lokalu w Google Maps przez Corner: https://www.corner.inc/place/pxJo7UnB3eyW (photo by Klubokawiarnia Schody) | Wnętrze po remoncie (aktualizacja X 2026) |
| Wydarzenia `/wydarzenia` | `EVENTS_PHOTO` | Oficjalna strona: https://schodydonikad.pl/wp-content/uploads/2024/11/dancefloorCOL-scaled.jpg | Parkiet sprzed remontu (2024) — do wymiany na zdjęcie po remoncie |
| Menu `/menu` | `MENU_PHOTO` | Profil lokalu w Google Maps przez Corner (jak wyżej) | Espresso, po remoncie |
| Rezerwacja `/rezerwacja` | `RESERVATION_PHOTO` | Profil lokalu w Google Maps przez Corner (jak wyżej) | Bar z neonem, po remoncie |
| Kontakt `/kontakt` | `CONTACT_PHOTO` | Profil lokalu w Google Maps przez Corner (jak wyżej) | Wejście Plac Solny 13 |

Pominięto zdjęcie gościa z galerii Corner (Amadeusz Drabiniok).
Wcześniejsza generowana ilustracja (`src/lib/hero-image.ts`) zostaje w repo
jako zapas, nie jest używana. Stockowe zdjęcia klimatyczne z pierwszej wersji
zostały usunięte na rzecz zdjęć lokalu.
