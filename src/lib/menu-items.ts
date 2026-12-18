import type { MenuItem } from "@/types/club";

/**
 * Usuwa dokładne duplikaty pozycji menu (te same pola poza `id`).
 *
 * Baza produkcyjna ma każdą pozycję startową zapisaną kilkukrotnie, bo
 * seed w schema.sql był uruchamiany wielokrotnie. Deduplikacja przy odczycie
 * sprawia, że strona i API pokazują jedną kopię, zanim duplikaty zostaną
 * fizycznie usunięte z bazy (src/db/dedupe-menu-items.sql). Pozycje różniące
 * się choćby ceną, opisem czy dostępnością zostają bez zmian.
 */
export function dedupeMenuItems(items: MenuItem[]): MenuItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = JSON.stringify([
      item.category,
      item.name,
      item.description,
      item.price_pln,
      item.vibe_tag,
      item.is_available,
      item.sort_order,
    ]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
