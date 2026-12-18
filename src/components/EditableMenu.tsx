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
  Sparkles,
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
    <section id="menu" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E88A3E] font-semibold">
            <Sparkles aria-hidden="true" className="w-3.5 h-3.5" /> Karta lokalu
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl text-white text-balance">
            Menu Schodów
          </h2>
          <p className="mt-2 text-[#C9BEB2] max-w-xl">
            Wybrane pozycje: kawa z rana, ciasto przy stoliku, koktajle pod barem i przekąski na wieczorne wydarzenia. Pełna karta czeka w lokalu.
          </p>
        </div>

        {!adminMode && !unlocked ? null : unlocked ? (
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#E88A3E] text-[#0D0B0A] hover:bg-[#f2964b] transition cursor-pointer"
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
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#1A1512] text-[#F5EFE6] border border-white/15 hover:border-[#E88A3E]/60 transition cursor-pointer"
          >
            <Lock aria-hidden="true" className="w-4 h-4 text-[#E88A3E]" />
            Edytuj menu
          </button>
        )}
      </div>

      {pinPromptOpen && !unlocked && (
        <form
          onSubmit={handleUnlockSubmit}
          className="mb-6 p-4 rounded-2xl bg-[#1A1512] border border-[#E88A3E]/40 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md"
        >
          <input
            type="password"
            autoComplete="current-password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            aria-label="Hasło administratora"
              placeholder="Wpisz PIN lub hasło administratora"
            className="px-4 py-2.5 rounded-xl bg-[#0D0B0A] border border-white/15 text-white text-sm tracking-widest"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#E88A3E] text-[#0D0B0A] text-sm font-bold hover:bg-[#f2964b] cursor-pointer"
          >
            Odblokuj
          </button>
          {pinError && <span className="text-xs text-red-400">{pinError}</span>}
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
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
              className={`text-left p-4 rounded-2xl border transition cursor-pointer ${
                active
                  ? "bg-[#231B16] border-[#E88A3E]"
                  : "bg-[#14100E] border-white/10 hover:border-white/25"
              }`}
            >
              <div className="flex items-center gap-2.5 text-white font-semibold">
                <Icon aria-hidden="true" className={`w-4 h-4 ${active ? "text-[#E88A3E]" : "text-[#A89C90]"}`} />
                <span>{Meta.label}</span>
              </div>
              <p className="mt-1 text-xs text-[#A89C90]">{Meta.subtitle}</p>
            </button>
          );
        })}
      </div>

      {statusMsg && (
        <div role="status" aria-live="polite" className="mb-6 px-4 py-3 rounded-xl bg-[#1F1915] border border-[#E88A3E]/40 text-sm text-[#F5EFE6]">
          {statusMsg}
        </div>
      )}

      <div className="rounded-3xl bg-[#F6F1EA] text-[#171210] p-6 sm:p-8 shadow-2xl border border-white/10">
        <div className="divide-y divide-[#171210]/12">
          {visibleItems.length === 0 && (
            <p className="py-8 text-center text-sm text-[#171210]/70">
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
                      className="sm:col-span-5 px-3 py-2 rounded-lg bg-white border border-[#171210]/20 text-sm font-medium"
                    />
                    <input
                      type="number"
                      step="0.5"
                      aria-label="Cena pozycji w złotych"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="sm:col-span-2 px-3 py-2 rounded-lg bg-white border border-[#171210]/20 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      aria-label="Opis pozycji"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="sm:col-span-5 px-3 py-2 rounded-lg bg-white border border-[#171210]/20 text-sm"
                    />
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#171210]">
                        {item.name}
                      </h3>
                      <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#171210]/8 text-[#4A3F37] font-medium">
                        {item.vibe_tag}
                      </span>
                      {!item.is_available && (
                        <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C83E2B]/15 text-[#C83E2B] font-semibold">
                          Chwilowo brak
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-sm text-[#4A3F37] max-w-2xl">{item.description}</p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  {!isEditing && (
                    <span className="font-bold text-lg text-[#171210] tabular-nums">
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
                            className="p-2 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
                            title="Zapisz"
                            aria-label={`Zapisz zmiany: ${item.name}`}
                          >
                            <Check aria-hidden="true" className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="p-2 rounded-lg bg-[#171210]/10 text-[#171210] hover:bg-[#171210]/20 cursor-pointer"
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
                            className="p-2 rounded-lg bg-[#171210]/10 text-[#171210] hover:bg-[#171210]/20 cursor-pointer"
                            title="Edytuj"
                            aria-label={`Edytuj: ${item.name}`}
                          >
                            <Pencil aria-hidden="true" className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleAvailability(item)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#171210]/10 text-[#171210] hover:bg-[#171210]/20 cursor-pointer"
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
                            className="p-2 rounded-lg bg-[#C83E2B]/12 text-[#C83E2B] hover:bg-[#C83E2B]/22 cursor-pointer"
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
            className="mt-8 pt-6 border-t border-[#171210]/15 grid grid-cols-1 sm:grid-cols-12 gap-3"
          >
            <div className="sm:col-span-12 text-xs uppercase tracking-wider font-bold text-[#4A3F37]">
              Dodaj pozycję do: {CATEGORY_META[activeCategory].label}
            </div>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              aria-label="Nazwa nowej pozycji"
              placeholder="Nazwa pozycji"
              className="sm:col-span-4 px-3.5 py-2.5 rounded-xl bg-white border border-[#171210]/20 text-sm"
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
              className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#171210]/20 text-sm"
            />
            <select
              aria-label="Pora dnia nowej pozycji"
              value={newVibe}
              onChange={(e) => setNewVibe(e.target.value)}
              className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#171210]/20 text-sm"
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
              className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#171210]/20 text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#171210] text-white text-sm font-semibold hover:bg-[#2B221E] transition cursor-pointer"
            >
              <Plus aria-hidden="true" className="w-4 h-4" /> Dodaj
            </button>
          </form>
        )}
      </div>

      <div className="mt-8">
        <a
          href="#rezerwacja"
          className="inline-flex px-6 py-3 rounded-xl bg-[#E88A3E] text-[#0D0B0A] font-bold text-sm hover:bg-[#f2964b] transition"
        >
          Zarezerwuj stolik i spróbuj na miejscu
        </a>
      </div>
    </section>
  );
}
