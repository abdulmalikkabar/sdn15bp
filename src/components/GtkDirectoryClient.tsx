"use client";

import { useMemo, useState } from "react";
import type { GtkItem, GtkKategori } from "@/types/sisfo";
import { GtkPhotoCard } from "@/components/GtkPhotoCard";

const KATEGORI_OPTIONS: ("Semua" | GtkKategori)[] = [
  "Semua",
  "Kepala Sekolah",
  "Guru Kelas",
  "Guru Mata Pelajaran",
  "Tenaga Kependidikan",
];

export function GtkDirectoryClient({ items }: { items: GtkItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<
    "Semua" | GtkKategori
  >("Semua");

  const counts = useMemo(() => {
    const map: Record<string, number> = { Semua: items.length };
    for (const item of items) {
      map[item.kategori] = (map[item.kategori] || 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat =
        selectedKategori === "Semua" || item.kategori === selectedKategori;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.nama.toLowerCase().includes(q) ||
        item.jabatan.toLowerCase().includes(q) ||
        item.mapel.toLowerCase().includes(q) ||
        item.tugasTambahan.toLowerCase().includes(q)
      );
    });
  }, [items, query, selectedKategori]);

  return (
    <div>
      {/* Kontrol Pencarian & Filter */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <label
              htmlFor="cari-gtk"
              className="block text-sm font-semibold text-[var(--color-ink)]"
            >
              Cari nama, jabatan, atau mata pelajaran
            </label>
            <input
              id="cari-gtk"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: PAI, PJOK, Pustakawan, atau nama guru"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-white px-3.5 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
            />
          </div>

          <div className="md:col-span-7">
            <span className="block text-sm font-semibold text-[var(--color-ink)]">
              Saring berdasarkan kategori
            </span>
            <div
              role="group"
              aria-label="Filter kategori guru dan tenaga kependidikan"
              className="mt-1.5 flex flex-wrap gap-2"
            >
              {KATEGORI_OPTIONS.map((kat) => {
                const active = selectedKategori === kat;
                const count = counts[kat] || 0;
                return (
                  <button
                    key={kat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedKategori(kat)}
                    className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                        : "border-[var(--color-border-control)] bg-white text-[var(--color-ink)] hover:bg-[#EDF2F8]"
                    }`}
                  >
                    <span>{kat}</span>
                    <span
                      className={`tabular-nums rounded px-1.5 py-0.5 text-xs ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[var(--color-surface)] text-[var(--color-ink-muted)]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Ringkasan hasil */}
      <p
        aria-live="polite"
        className="mt-5 text-sm font-medium text-[var(--color-ink-muted)]"
      >
        Menampilkan{" "}
        <strong className="tabular-nums text-[var(--color-ink)]">
          {filtered.length}
        </strong>{" "}
        dari{" "}
        <strong className="tabular-nums text-[var(--color-ink)]">
          {items.length}
        </strong>{" "}
        pendidik dan tenaga kependidikan.
      </p>

      {/* Daftar Kartu Foto GTK atau Empty State */}
      {filtered.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((person) => (
            <GtkPhotoCard key={person.nama} person={person} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
          <h2 className="font-serif text-lg font-bold text-[var(--color-ink)]">
            Tidak ada guru atau tenaga kependidikan yang cocok
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-ink-muted)]">
            Pencarian dengan kata kunci &ldquo;{query}&rdquo; pada kategori{" "}
            {selectedKategori} tidak menemukan hasil. Coba kata kunci lain atau
            tampilkan seluruh daftar.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedKategori("Semua");
            }}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
          >
            Tampilkan semua GTK
          </button>
        </div>
      )}
    </div>
  );
}
