"use client";

import { useEffect, useRef, useState } from "react";
import type { BeritaItem } from "@/types/sisfo";

export function BeritaClient({ items }: { items: BeritaItem[] }) {
  const [selected, setSelected] = useState<BeritaItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setSelected(null);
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
          Belum ada berita atau pengumuman yang diterbitkan
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Daftar berita pada halaman ini terhubung langsung ke tab{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
            WEB_Berita
          </code>{" "}
          di Google Spreadsheet SISFO sekolah. Untuk menerbitkan pengumuman baru,
          operator sekolah cukup menambahkan baris di tab{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
            WEB_Berita
          </code>{" "}
          dengan kolom <strong>Status</strong> diisi <strong>Publik</strong>.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-white"
          >
            {item.fotoUrl ? (
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface)]">
                <img
                  src={item.fotoUrl}
                  alt={item.judul}
                  width={640}
                  height={400}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                <span className="rounded-md bg-[var(--color-surface)] px-2.5 py-1 font-semibold text-[var(--color-primary)]">
                  {item.kategori}
                </span>
                {item.tanggal ? <time>{item.tanggal}</time> : null}
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold leading-snug text-[var(--color-ink)]">
                {item.judul}
              </h2>
              {item.ringkasan ? (
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {item.ringkasan}
                </p>
              ) : null}
              <div className="mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface)]"
                >
                  Baca selengkapnya
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="berita-dialog-judul"
        className="school-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {selected ? (
          <div className="max-h-[85dvh] overflow-y-auto rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                  <span className="rounded-md bg-[var(--color-surface)] px-2.5 py-1 font-semibold text-[var(--color-primary)]">
                    {selected.kategori}
                  </span>
                  {selected.tanggal ? <time>{selected.tanggal}</time> : null}
                </div>
                <h2
                  id="berita-dialog-judul"
                  className="mt-2 font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl"
                >
                  {selected.judul}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg border border-[var(--color-border-control)] px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
              >
                Tutup
              </button>
            </div>

            {selected.fotoUrl ? (
              <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-lg bg-[var(--color-surface)]">
                <img
                  src={selected.fotoUrl}
                  alt={selected.judul}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
              {(selected.isi || selected.ringkasan)
                .split(/\r?\n+/)
                .filter(Boolean)
                .map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
