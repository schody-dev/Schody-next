-- Jednorazowe usunięcie dokładnych duplikatów pozycji menu z bazy
-- produkcyjnej (seed był uruchamiany kilkukrotnie, więc każda pozycja
-- startowa występuje w kilku identycznych kopiach).
--
-- Uruchom w konsoli SQL dostawcy bazy (Neon/Supabase). Skrypt zostawia
-- jedną kopię każdej identycznej pozycji i usuwa pozostałe. Pozycje
-- różniące się choćby ceną, opisem czy dostępnością nie są ruszane.
-- Całość działa w transakcji: przed COMMIT sprawdź liczbę usuniętych
-- wierszy (dla obecnej produkcji powinno to być 24 z 30).

BEGIN;

WITH ranked AS (
  SELECT
    id,
    ROW_NUMBER() OVER (
      PARTITION BY category, name, description, price_pln, vibe_tag,
                   is_available, sort_order
      ORDER BY updated_at ASC, id ASC
    ) AS rn
  FROM menu_items
)
DELETE FROM menu_items
WHERE id IN (SELECT id FROM ranked WHERE rn > 1);

-- Kontrola: powinno zostać 6 pozycji startowych (plus ewentualne
-- pozycje dodane ręcznie przez panel edycji menu).
SELECT category, name, price_pln, sort_order
FROM menu_items
ORDER BY sort_order ASC, name ASC;

COMMIT;
