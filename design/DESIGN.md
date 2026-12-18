# DESIGN.md — kontrakt systemu Schodów

## Mapa podstron
- `/` — scena otwierająca: hero, najbliższe wydarzenie, zapowiedź menu, wejścia do scen.
- `/wydarzenia` — plakaty tygodnia; klik = rezerwacja z prefill (data/klimat/strefa w URL).
- `/menu` — papierowa karta; `?admin` edycja, `?menu=` deep-link kategorii.
- `/rezerwacja` — księga rezerwacji; parametry `data`, `klimat`, `strefa` walidowane.
- `/kontakt` — adres, telefon, godziny, mapa.
Wspólny shell: navbar (aria-current), pasek sylwestrowy do 31.12.2026, stopka,
letterbox taśmy filmowej. Stare anchory `/#menu` itd. przekierowywane na podstrony.

## System ram (jeden kształt)
Łukowa rama mosiężna: eliptyczny łuk u góry (`border-radius: 50% 50% 1.1rem 1.1rem /
var(--frame-arch) …`), podwójna listwa (border 1px brass + inset shadow),
cień przesunięty. Klasa `.frame`, skala łuku `.frame--sm` 3.2rem / domyślnie 7rem /
`.frame--lg` 11rem. Tony: `--velvet`, `--walnut`, `--paper`, `--bordeaux` —
tylko ton i skala, nigdy inny kształt. Karty, plakaty, panele, zdjęcia, mapa,
alerty i zakładki używają `.frame`. Przyciski (`.btn`) i pola (`.field`) są
świadomie prostokątne — język starego druku. Wyjątek: przyciski rezerwacji
(`.btn-squircle`) mają kształt squircle (superelipsa, `corner-shape: squircle`
z fallbackiem dużego `border-radius`), żeby główna akcja odróżniała się kształtem.
Nowy wariant ramy = najpierw edycja
tego pliku.

## Kino
Sceny z wielkimi tytułami Fraunces i letterboxem perforowanej taśmy, ziarno
filmowe + ciepła winieta, przejścia View Transitions między podstronami
(fallback: zwykła nawigacja), reveal IntersectionObserver (transform/opacity),
paralaksa hero przez CSS scroll-timeline. Budżet ruchu: 3 rodziny.
`prefers-reduced-motion` wyłącza wszystkie. Treść czytelna bez JS.

## Komponenty i warianty
- button: primary / ghost (2); kształt squircle tylko dla CTA rezerwacji
- frame: 4 tony × 3 skale łuku
- field: ciemne / papierowe (2)
Stany: hover (tylko hover:hover), focus-visible mosiężny outline, disabled,
aria-current w nawigacji, aria-pressed w zakładkach i strefach.
