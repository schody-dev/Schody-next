# Commit-sheet — Schody vintage redesign (2026-12-18)

1. **Peak:** Łukowa „witryna" z malarską ilustracją wnętrza (schody, zielony aksamit,
   lampy z frędzlami, winyle) oprawiona jak obraz w mosiężnej ramie, zestawiona
   z ogromnym Fraunces italic. Gość ma poczuć zapach drewna i kawy, zanim przeczyta.
2. **Color:** Committed. Zieleń aksamitu OKLCH(0.28 0.05 160) jako pole strony,
   orzech OKLCH(0.30 0.05 55), mosiądz OKLCH(0.72 0.11 85), bordo OKLCH(0.38 0.09 15),
   papier tylko jako karta menu. Nie lawenda, nie kremowe tło (papier jest przedmiotem,
   nie tłem), nie „ciemna kawiarnia z pomarańczem" — to był poprzedni reflex.
   Średnia jasność tła L≈0.24, ale nasycona zielenią, nie prawie-czarna.
3. **Type:** Fraunces (display, italic akcenty, latin-ext) + Jost (geometryczny
   deco-sans do UI i etykiet). Dlaczego nie Inter: Jost ma głos epoki (Futura 1927),
   Inter nie ma żadnego.
4. **Grid break:** Hero asymetryczne 7/5 — tekst wchodzi na łuk ilustracji;
   karty wydarzeń jak plakaty o różnych wysokościach wznoszące się jak stopnie;
   menu jako papierowa karta przesunięta względem osi sekcji.
5. **Motion budget:** 2 rodziny — (a) powolne „oddychanie" światła lampy w hero
   (opacity, 6 s), (b) hover-lift kart plakatów (transform 160 ms). Reduced motion
   wyłącza obie. Żadnych fade-inów na każdej sekcji.
6. **Reflex check:** (a) Generyczne AI: ciemna strona, pomarańczowy akcent,
   identyczne karty, gradient hero — dokładnie to, co było. (b) AI unikające (a):
   kremowy editorial z serifem i beżem. (c) My: nasycona zieleń aksamitu + tapeta
   adamaszkowa rysowana SVG, papier tylko jako fizyczna karta menu, ilustracja
   malarska zamiast zdjęcia stockowego.
7. **House tells broken:** (1) prawie-czarne tło → nasycona zieleń z wzorem tapety;
   (2) bursztynowy akcent → mosiądz + bordo, dwa akcenty o różnych rolach;
   (3) glow jako głębia → rama, cień przesunięty i faktura ziarna zamiast poświaty.

## Aktualizacja 2026-12-19 — podstrony i kino
Peak/moment of care: każda podstrona otwiera się jak scena filmu — letterbox
taśmy, wielki Fraunces, zdjęcie w łukowej ramie; przejścia View Transitions.
System ram ujednolicony do jednego łuku mosiężnego (DESIGN.md). Zdjęcia
klimatyczne z Pexels zamiast ilustracji (ASSETS.md). Motion: reveal,
paralaksa hero, oddychanie lampy — 3 rodziny, reduced-motion je wyłącza.
