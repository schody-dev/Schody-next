CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category VARCHAR(32) NOT NULL CHECK (category IN ('kawa_ciasta', 'koktajle_bar', 'przekaski')),
  name VARCHAR(120) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price_pln NUMERIC(8, 2) NOT NULL CHECK (price_pln >= 0),
  vibe_tag VARCHAR(40) NOT NULL DEFAULT 'codziennie',
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name VARCHAR(120) NOT NULL,
  guest_email VARCHAR(160) NOT NULL,
  guest_phone VARCHAR(40) NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  guests_count INTEGER NOT NULL CHECK (guests_count BETWEEN 1 AND 30),
  zone VARCHAR(40) NOT NULL DEFAULT 'sala_glowna',
  event_context VARCHAR(120) DEFAULT '',
  notes TEXT DEFAULT '',
  status VARCHAR(24) NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed startowego menu. Idempotentny: ponowne uruchomienie tego pliku
-- nie dodaje duplikatów pozycji o tej samej kategorii i nazwie.
INSERT INTO menu_items (category, name, description, price_pln, vibe_tag, sort_order)
SELECT seed.category, seed.name, seed.description, seed.price_pln, seed.vibe_tag, seed.sort_order
FROM (VALUES
  ('kawa_ciasta', 'Espresso / Double', 'Intensywne ziarna speciality, podawane ze szklanką wody.', 11.00, 'dzien', 1),
  ('kawa_ciasta', 'Flat White / Cappuccino', 'Aksamitna mleczna pianka na podwójnym espresso.', 16.00, 'dzien', 2),
  ('kawa_ciasta', 'Ciepłe Ciasto Czekoladowe', 'Wilgotne ciasto czekoladowe z chrupiącą skórką — idealne przy stoliku.', 22.00, 'dzien', 3),
  ('koktajle_bar', 'Schody Spritz / Negroni', 'Klasyki i autorskie drinki podawane przy pustakowym barze.', 29.00, 'wieczor', 4),
  ('koktajle_bar', 'Weekend House Tonic', 'Orzeźwiający drink na piątkowe i sobotnie sety DJ-skie.', 31.00, 'weekend', 5),
  ('przekaski', 'Deska do Quizu / Ekipy', 'Chrupiące przekąski do dzielenia podczas pub quizu lub impro.', 38.00, 'wieczor', 6)
) AS seed(category, name, description, price_pln, vibe_tag, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM menu_items existing
  WHERE existing.category = seed.category
    AND existing.name = seed.name
);
