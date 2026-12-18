import { pool } from "@/db";
import { dedupeMenuItems } from "@/lib/menu-items";
import type { MenuItem } from "@/types/club";

/** Menu z bazy; przy braku połączenia zwraca pustą listę (stan pusty w UI). */
export async function getMenuItems(): Promise<MenuItem[]> {
  try {
    const { rows } = await pool.query(
      `SELECT id, category, name, description, price_pln::float AS price_pln, vibe_tag, is_available, sort_order
       FROM menu_items
       ORDER BY sort_order ASC, name ASC`,
    );
    return dedupeMenuItems(rows as MenuItem[]);
  } catch {
    return [];
  }
}

/** Dzisiejsza data w strefie lokalu jako "YYYY-MM-DD". */
export function warsawToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
