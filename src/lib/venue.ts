/** Dane lokalu współdzielone przez stronę, formularz i API rezerwacji. */

export const VENUE_PHONE_DISPLAY = "512 599 169";
export const VENUE_PHONE_HREF = "tel:+48512599169";

export const OPENING_HOURS: { days: string; hours: string }[] = [
  { days: "poniedziałek", hours: "10:00–23:00" },
  { days: "wtorek–środa", hours: "10:00–00:00" },
  { days: "czwartek", hours: "10:00–01:00" },
  { days: "piątek–sobota", hours: "10:00–04:00" },
  { days: "niedziela", hours: "10:00–22:00" },
];

export const OPENING_HOURS_SHORT =
  "pn. 10:00–23:00 · wt.–śr. 10:00–00:00 · czw. 10:00–01:00 · pt.–sob. 10:00–04:00 · niedz. 10:00–22:00";

/** Wieczór sylwestrowy: wydarzenie biletowane, zwykłe rezerwacje nie obowiązują. */
export const NEW_YEARS_EVE_DATE = "2026-12-31";

export const NEW_YEARS_EVE_MESSAGE =
  "31 grudnia to wieczór sylwestrowy w Schodach — wydarzenie biletowane, więc zwykła rezerwacja stolika nie obowiązuje. Bilety i rezerwacje sylwestrowe: 512 599 169.";
