"use client";

import { useRef } from "react";
import type { GtkItem } from "@/types/sisfo";
import { GtkPhotoCard } from "@/components/GtkPhotoCard";

export function GtkCarousel({ items }: { items: GtkItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.82));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <div>
      {/* Kontrol geser horizontal */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-xs font-semibold text-[var(--color-ink-muted)] sm:text-sm">
          Geser untuk melihat seluruh {items.length} pendidik dan tenaga
          kependidikan
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Geser daftar guru ke kiri"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border-control)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Geser daftar guru ke kanan"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border-control)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Jalur slide horizontal dengan native CSS scroll-snap */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Slide daftar guru dan tenaga kependidikan"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
      >
        {items.map((person) => (
          <div
            key={person.nama}
            className="w-[78vw] max-w-[270px] shrink-0 snap-start sm:w-[260px]"
          >
            <GtkPhotoCard person={person} />
          </div>
        ))}
      </div>
    </div>
  );
}
