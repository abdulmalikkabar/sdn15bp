"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { GaleriItem } from "@/types/sisfo";

export function GaleriClient({ items }: { items: GaleriItem[] }) {
  const [selectedKategori, setSelectedKategori] = useState("Semua");
  const [activePhoto, setActivePhoto] = useState<GaleriItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.kategori) set.add(item.kategori);
    });
    return ["Semua", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    if (selectedKategori === "Semua") return items;
    return items.filter((i) => i.kategori === selectedKategori);
  }, [items, selectedKategori]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activePhoto && !dialog.open) {
      dialog.showModal();
    } else if (!activePhoto && dialog.open) {
      dialog.close();
    }
  }, [activePhoto]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setActivePhoto(null);
    const handleClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleClick);
    };
  }, []);

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
        <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
          Belum ada foto kegiatan di galeri
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Dokumentasi kegiatan sekolah diambil dari tab{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
            WEB_Galeri
          </code>{" "}
          di Google Spreadsheet SISFO. Unggah foto kegiatan ke Google Drive
          sekolah (akses Pelihat), lalu tempelkan tautannya di kolom{" "}
          <strong>Foto_URL</strong> dengan <strong>Status</strong> diisi{" "}
          <strong>Publik</strong>.
        </p>
      </div>
    );
  }

  return (
    <>
      {categories.length > 2 ? (
        <div
          role="group"
          aria-label="Filter kategori galeri"
          className="mb-6 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedKategori === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedKategori(cat)}
                className={`inline-flex min-h-[44px] items-center rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--color-border-control)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <figure
            key={item.id}
            className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(item)}
              aria-label={`Perbesar foto ${item.judul}`}
              className="block aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface)] text-left"
            >
              <img
                src={item.fotoUrl}
                alt={item.judul}
                width={640}
                height={480}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-150 hover:scale-[1.02]"
              />
            </button>
            <figcaption className="p-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
                <span className="font-semibold text-[var(--color-primary)]">
                  {item.kategori}
                </span>
                {item.tanggal ? <time>{item.tanggal}</time> : null}
              </div>
              <p className="mt-1.5 font-serif text-base font-bold text-[var(--color-ink)]">
                {item.judul}
              </p>
              {item.keterangan ? (
                <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                  {item.keterangan}
                </p>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="galeri-dialog-judul"
        className="school-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activePhoto ? (
          <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white shadow-xl">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] px-5 py-3.5">
              <h2
                id="galeri-dialog-judul"
                className="font-serif text-lg font-bold text-[var(--color-ink)]"
              >
                {activePhoto.judul}
              </h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
              >
                Tutup
              </button>
            </div>
            <div className="bg-[var(--color-surface)]">
              <img
                src={activePhoto.fotoUrl}
                alt={activePhoto.judul}
                width={960}
                height={640}
                className="max-h-[68dvh] w-full object-contain"
              />
            </div>
            {activePhoto.keterangan || activePhoto.tanggal ? (
              <div className="px-5 py-4 text-sm text-[var(--color-ink-muted)]">
                {activePhoto.keterangan ? <p>{activePhoto.keterangan}</p> : null}
                {activePhoto.tanggal ? (
                  <p className="mt-1 text-xs">Tanggal: {activePhoto.tanggal}</p>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
