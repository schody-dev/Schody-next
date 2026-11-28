import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/db";
import { pinMatches, UUID_RE } from "@/lib/pin";

const ALLOWED_CATEGORIES = new Set(["kawa_ciasta", "koktajle_bar", "przekaski"]);

function isPinValid(req: NextRequest, bodyPin?: unknown): boolean {
  const headerPin = req.headers.get("x-menu-pin");
  const candidate = typeof bodyPin === "string" && bodyPin.length > 0 ? bodyPin : headerPin;
  return pinMatches(candidate);
}

export async function GET() {
  try {
    const { rows } = await pool.query(
      `SELECT id, category, name, description, price_pln::float AS price_pln, vibe_tag, is_available, sort_order
       FROM menu_items
       ORDER BY sort_order ASC, name ASC`
    );
    return NextResponse.json({ items: rows });
  } catch (err) {
    console.error("GET /api/menu error:", err);
    return NextResponse.json({ error: "Nie udało się pobrać menu." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    if (!isPinValid(req, body.pin)) {
      return NextResponse.json({ error: "Nieprawidłowy PIN." }, { status: 401 });
    }

    const category = String(body.category ?? "");
    const name = String(body.name ?? "").trim();
    const description = String(body.description ?? "").trim();
    const pricePln = Number(body.price_pln);
    const vibeTag = String(body.vibe_tag ?? "codziennie").trim().slice(0, 40);

    if (!ALLOWED_CATEGORIES.has(category)) {
      return NextResponse.json({ error: "Nieprawidłowa kategoria menu." }, { status: 400 });
    }
    if (name.length < 2 || name.length > 120) {
      return NextResponse.json({ error: "Nazwa pozycji musi mieć od 2 do 120 znaków." }, { status: 400 });
    }
    if (!Number.isFinite(pricePln) || pricePln < 0 || pricePln > 2000) {
      return NextResponse.json({ error: "Podaj poprawną cenę w PLN." }, { status: 400 });
    }

    const { rows } = await pool.query(
      `INSERT INTO menu_items (category, name, description, price_pln, vibe_tag)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, category, name, description, price_pln::float AS price_pln, vibe_tag, is_available, sort_order`,
      [category, name, description, pricePln, vibeTag || "codziennie"]
    );

    return NextResponse.json({ item: rows[0] }, { status: 201 });
  } catch (err) {
    console.error("POST /api/menu error:", err);
    return NextResponse.json({ error: "Błąd zapisu pozycji w menu." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    if (!isPinValid(req, body.pin)) {
      return NextResponse.json({ error: "Nieprawidłowy PIN." }, { status: 401 });
    }

    const id = String(body.id ?? "");
    if (!UUID_RE.test(id)) {
      return NextResponse.json({ error: "Brak lub nieprawidłowe ID pozycji." }, { status: 400 });
    }

    const { rows: existing } = await pool.query(`SELECT * FROM menu_items WHERE id = $1`, [id]);
    if (existing.length === 0) {
      return NextResponse.json({ error: "Nie znaleziono pozycji." }, { status: 404 });
    }

    const current = existing[0];
    const name = body.name !== undefined ? String(body.name).trim() : current.name;
    const description =
      body.description !== undefined ? String(body.description).trim() : current.description;
    const pricePln = body.price_pln !== undefined ? Number(body.price_pln) : Number(current.price_pln);
    const isAvailable =
      body.is_available !== undefined ? Boolean(body.is_available) : Boolean(current.is_available);

    if (name.length < 2 || name.length > 120 || !Number.isFinite(pricePln) || pricePln < 0 || pricePln > 2000) {
      return NextResponse.json({ error: "Nieprawidłowe dane edycji." }, { status: 400 });
    }

    const { rows } = await pool.query(
      `UPDATE menu_items
       SET name = $1, description = $2, price_pln = $3, is_available = $4, updated_at = NOW()
       WHERE id = $5
       RETURNING id, category, name, description, price_pln::float AS price_pln, vibe_tag, is_available, sort_order`,
      [name, description, pricePln, isAvailable, id]
    );

    return NextResponse.json({ item: rows[0] });
  } catch (err) {
    console.error("PATCH /api/menu error:", err);
    return NextResponse.json({ error: "Nie udało się zaktualizować pozycji." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!isPinValid(req)) {
      return NextResponse.json({ error: "Nieprawidłowy PIN." }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id") ?? "";
    if (!UUID_RE.test(id)) {
      return NextResponse.json({ error: "Brak lub nieprawidłowy parametr id." }, { status: 400 });
    }

    const result = await pool.query(`DELETE FROM menu_items WHERE id = $1`, [id]);
    if (result.rowCount === 0) {
      return NextResponse.json({ error: "Pozycja nie istnieje." }, { status: 404 });
    }

    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("DELETE /api/menu error:", err);
    return NextResponse.json({ error: "Nie udało się usunąć pozycji." }, { status: 500 });
  }
}
