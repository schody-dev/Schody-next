export type MenuCategory = "kawa_ciasta" | "koktajle_bar" | "przekaski";

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price_pln: number;
  vibe_tag: string;
  is_available: boolean;
  sort_order: number;
}

export type SeatingZone =
  | "sala_glowna"
  | "antresola_schody"
  | "loza_sofy"
  | "parkiet_house";
