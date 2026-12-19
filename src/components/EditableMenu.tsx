"use client";

import React, { useEffect, useState } from "react";
import {
  Coffee,
  Wine,
  Utensils,
  Lock,
  Unlock,
  Pencil,
  Plus,
  Trash2,
  Check,
  X,
} from "lucide-react";
import type { MenuCategory, MenuItem } from "@/types/club";

interface EditableMenuProps {
  initialItems: MenuItem[];
}

const CATEGORY_META: Record<
  MenuCategory,
  { label: string; subtitle: string; icon: React.ComponentType<{ className?: string }> }
> = {
  kawa_ciasta: {
    label: "Kawa & Ciasta",
    subtitle: "Od porannego espresso po ciasto przy stoliku",
    icon: Coffee,
  },
  koktajle_bar: {
    label: "Koktajle & Bar",
    subtitle: "Wieczorne klasyki i weekendowe sety pod barem",
    icon: Wine,
  },
  przekaski: {
    label: "Przekąski",
    subtitle: "Na poniedziałkowe impro, wtorkowy quiz i dłuższe wieczory",
    icon: Utensils,
  },
};

export function EditableMenu({ initialItems }: EditableMenuProps) {
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("kawa_ciasta");

  const [unlocked, setUnlocked] = useState(false);
  // Przycisk edycji widzi tylko obsługa: strona otwarta z parametrem ?admin.
  const [adminMode, setAdminMode] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setAdminMode(params.has("admin"));
    const menu = params.get("menu");
    if (menu === "kawa_ciasta" || menu === "koktajle_bar" || menu === "przekaski") {
      setActiveCategory(menu);
    }
  }, []);
  const [pinPromptOpen, setPinPromptOpen] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newVibe, setNewVibe] = useState("codziennie");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const visibleItems = items.filter((item) => item.category === activeCategory);

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);
    try {
      const res = await fetch("/api/menu/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinInput.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setPinError(
          res.status === 401
            ? "Nieprawidłowy PIN."
            : data.error ?? "Nie udało się zalogować. Spróbuj ponownie."
        );
        return;
      }
      setUnlocked(true);
      setPinPromptOpen(false);
      setPinInput("");
      setStatusMsg("Odblokowano edycję menu.");
    } catch {
      setPinError("Błąd połączenia z serwerem.");
    }
  };

  // Po zalogowaniu serwer ustawia cookie sesji httpOnly; PIN nie jest
  // przechowywany w stanie komponentu ani wysyłany przy kolejnych operacjach.
  const authHeaders = () => ({
    "Content-Type": "application/json",
  });

  const handleLock = async () => {
    setUnlocked(false);
    setEditingId(null);
    try {
      await fetch("/api/menu/auth", { method: "DELETE" });
    } catch {
      // Sesja i tak wygaśnie po stronie serwera; UI jest już zablokowane.
    }
  };

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(String(item.price_pln));
    setEditDesc(item.description);
  };

  const saveEdit = async (id: string) => {
    setStatusMsg(null);
    const res = await fetch("/api/menu", {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({
        id,
        name: editName,
        price_pln: Number(editPrice),
        description: editDesc,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatusMsg(data.error ?? "Błąd zapisu zmian.");
      return;
    }
    setItems((prev) => prev.map((it) => (it.id === id ? data.item : it)));
    setEditingId(null);
    setStatusMsg("Zaktualizowano pozycję w menu.");
  };

  const toggleAvailability = async (item: MenuItem) => {
    const res = await fetch("/api/menu", {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ id: item.id, is_available: !item.is_available }),
    });
    const data = await res.json();
    if (res.ok) {
      setItems((prev) => prev.map((it) => (it.id === item.id ? data.item : it)));
    } else {
      setStatusMsg(data.error ?? "Nie udało się zmienić dostępności.");
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        category: activeCategory,
        name: newName,
        description: newDesc,
        price_pln: Number(newPrice),
        vibe_tag: newVibe,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatusMsg(data.error ?? "Nie udało się dodać pozycji.");
      return;
    }
    setItems((prev) => [...prev, data.item]);
    setNewName("");
    setNewPrice("");
    setNewDesc("");
    setStatusMsg("Dodano nową pozycję do menu.");
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/menu?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it.id !== id));
      setStatusMsg("Usunięto pozycję z menu.");
    } else {
      setStatusMsg("Nie udało się usunąć pozycji.");
    }
  };

  return (
    <section aria-label="Menu" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex justify-end">

        {!adminMode && !unlocked ? null : unlocked ? (
          <button
            type="button"
            onClick={handleLock}
            className="btn btn-primary cursor-pointer !py-2.5"
          >
            <Unlock aria-hidden="true" className="w-4 h-4" />
            Zablokuj edycję menu
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setPinPromptOpen((v) => !v);
              setPinError(null);
            }}
            className="btn btn-ghost cursor-pointer !py-2.5"
          >
            <Lock aria-hidden="true" className="w-4 h-4 text-[#C9A227]" />
            Edytuj menu
          </button>
        )}
      </div>

      {pinPromptOpen && !unlocked && (
        <form
          onSubmit={handleUnlockSubmit}
          className="frame frame--sm frame--velvet mb-6 flex max-w-md flex-col items-stretch gap-3 p-4 pt-8 sm:flex-row sm:items-center"
        >
          <input
            type="password"
            autoComplete="current-password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            aria-label="Hasło administratora"
              placeholder="Wpisz PIN lub hasło administratora"
            className="field text-sm tracking-widest"
          />
          <button
            type="submit"
            className="btn btn-primary cursor-pointer"
          >
            Odblokuj
          </button>
          {pinError && <span className="text-xs text-red-400">{pinError}</span>}
        </form>
      )}

      <div className="flex flex-wrap gap-2 mb-10">
        {(Object.keys(CATEGORY_META) as MenuCategory[]).map((cat) => {
          const Meta = CATEGORY_META[cat];
          const Icon = Meta.icon;
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                const url = new URL(window.location.href);
                url.searchParams.set("menu", cat);
                window.history.replaceState(null, "", url);
              }}
              aria-pressed={active}
              className={`frame frame-hover btn-squircle min-h-11 cursor-pointer px-5 py-3 uppercase tracking-wider ${
                active ? "frame--walnut outline outline-1 outline-offset-3 outline-[#C9A227]/80" : "frame--velvet"
              }`}
            >
              <span className="flex items-center gap-2 text-sm text-white font-semibold">
                <Icon aria-hidden="true" className={`w-4 h-4 ${active ? "text-[#C9A227]" : "text-[#BFAF8E]"}`} />
                {Meta.label}
              </span>
            </button>
          );
        })}
      </div>

      {statusMsg && (
        <div role="status" aria-live="polite" className="frame frame--sm frame--velvet mb-6 px-4 pb-3 pt-8 text-sm text-[#F3E9D2]">
          {statusMsg}
        </div>
      )}

      <div className="frame frame--paper p-7 pt-14 text-[#2A1E14] sm:p-12 sm:pt-16" data-reveal>
        <div className="divide-y divide-dashed divide-[#8A6D2F]/40">
          {visibleItems.length === 0 && (
            <p className="py-8 text-center text-sm text-[#1C2B20]/70">
              Menu chwilowo niedostępne online — pełną kartę znajdziesz w lokalu przy Placu Solnym 13.
            </p>
          )}
          {visibleItems.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <div
                key={item.id}
                className={`py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  !item.is_available ? "opacity-55" : ""
                }`}
              >
                {isEditing ? (
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <input
                      type="text"
                      aria-label="Nazwa pozycji"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="sm:col-span-5 field field-paper !px-3 !py-2 text-sm font-medium"
                    />
                    <input
                      type="number"
                      step="0.5"
                      aria-label="Cena pozycji w złotych"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="sm:col-span-2 field field-paper !px-3 !py-2 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      aria-label="Opis pozycji"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="sm:col-span-5 field field-paper !px-3 !py-2 text-sm"
                    />
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#2A1E14]">
                        {item.name}
                      </h3>
                      <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 border border-[#8A6D2F]/40 bg-[#1C2B20]/8 text-[#5A4632] font-medium">
                        {item.vibe_tag}
                      </span>
                      {!item.is_available && (
                        <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 border border-[#C83E2B]/40 bg-[#C83E2B]/15 text-[#C83E2B] font-semibold">
                          Chwilowo brak
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-sm text-[#5A4632] max-w-2xl">{item.description}</p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  {!isEditing && (
                    <span className="font-[family-name:var(--font-fraunces)] text-xl font-bold italic text-[#6E2434] tabular-nums">
                      {new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(item.price_pln)}
                    </span>
                  )}

                  {unlocked && (
                    <div className="flex items-center gap-1.5">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => saveEdit(item.id)}
                            className="btn-squircle inline-flex min-h-11 min-w-11 items-center justify-center bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
                            title="Zapisz"
                            aria-label={`Zapisz zmiany: ${item.name}`}
                          >
                            <Check aria-hidden="true" className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="btn-squircle inline-flex min-h-11 min-w-11 items-center justify-center bg-[#1C2B20]/10 text-[#1C2B20] hover:bg-[#1C2B20]/20 cursor-pointer"
                            title="Anuluj"
                            aria-label="Anuluj edycję"
                          >
                            <X aria-hidden="true" className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            className="btn-squircle inline-flex min-h-11 min-w-11 items-center justify-center bg-[#1C2B20]/10 text-[#1C2B20] hover:bg-[#1C2B20]/20 cursor-pointer"
                            title="Edytuj"
                            aria-label={`Edytuj: ${item.name}`}
                          >
                            <Pencil aria-hidden="true" className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleAvailability(item)}
                            className="btn-squircle inline-flex min-h-11 items-center px-3.5 text-xs font-medium bg-[#1C2B20]/10 text-[#1C2B20] hover:bg-[#1C2B20]/20 cursor-pointer"
                          >
                            {item.is_available ? "Ukryj" : "Przywróć"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirmDeleteId === item.id) {
                                setConfirmDeleteId(null);
                                handleDelete(item.id);
                              } else {
                                setConfirmDeleteId(item.id);
                              }
                            }}
                            className="btn-squircle inline-flex min-h-11 min-w-11 items-center justify-center bg-[#C83E2B]/12 text-[#C83E2B] hover:bg-[#C83E2B]/22 cursor-pointer"
                            title="Usuń"
                            aria-label={`Usuń: ${item.name}`}
                          >
                            {confirmDeleteId === item.id ? <span className="px-1 text-xs font-bold">Na pewno?</span> : <Trash2 aria-hidden="true" className="w-4 h-4" />}
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {unlocked && (
          <form
            onSubmit={handleAddItem}
            className="mt-8 pt-6 border-t border-[#1C2B20]/15 grid grid-cols-1 sm:grid-cols-12 gap-3"
          >
            <div className="sm:col-span-12 text-xs uppercase tracking-wider font-bold text-[#5A4632]">
              Dodaj pozycję do: {CATEGORY_META[activeCategory].label}
            </div>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              aria-label="Nazwa nowej pozycji"
              placeholder="Nazwa pozycji"
              className="field field-paper text-sm sm:col-span-4"
            />
            <input
              type="number"
              required
              step="0.5"
              min="0"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              aria-label="Cena nowej pozycji w złotych"
              placeholder="Cena (zł)"
              className="field field-paper text-sm sm:col-span-2"
            />
            <select
              aria-label="Pora dnia nowej pozycji"
              value={newVibe}
              onChange={(e) => setNewVibe(e.target.value)}
              className="field field-paper text-sm sm:col-span-2"
            >
              <option value="dzien">dzień</option>
              <option value="wieczor">wieczór</option>
              <option value="weekend">weekend</option>
              <option value="codziennie">codziennie</option>
            </select>
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              aria-label="Opis nowej pozycji"
              placeholder="Opis…"
              className="field field-paper text-sm sm:col-span-2"
            />
            <button
              type="submit"
              className="btn cursor-pointer border-[#1C2B20] bg-[#1C2B20] text-white hover:bg-[#33241A] sm:col-span-2"
            >
              <Plus aria-hidden="true" className="w-4 h-4" /> Dodaj
            </button>
          </form>
        )}
      </div>

      <div className="mt-8">
        <a
          href="/rezerwacja"
          className="btn btn-primary btn-squircle"
        >
          Zarezerwuj stolik i spróbuj na miejscu
        </a>
      </div>
    </section>
  );
}
