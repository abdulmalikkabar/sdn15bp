"use client";

import { useEffect, useState } from "react";
import type { SlideshowPhoto } from "@/lib/local-photos";

export function HeroSlideshow({ slides }: { slides: SlideshowPhoto[] }) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const total = slides.length;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || total <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, total]);

  if (total === 0) return null;

  const current = slides[index];

  function goPrev() {
    setIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    setIndex((prev) => (prev + 1) % total);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Slideshow foto pendidik dan tenaga kependidikan SDN 15 Bunga Pasang"
      className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-primary-dark)]">
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={`${slide.nama}, ${slide.peran}`}
              width={800}
              height={600}
              fetchPriority={i === 0 ? "high" : "low"}
              loading={i === 0 ? "eager" : "lazy"}
              aria-hidden={!active}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
          );
        })}

        {/* Scrim gelap kontras tinggi agar teks keterangan selalu terbaca */}
        <div className="absolute inset-x-0 bottom-0 bg-[#0E2A4F]/90 px-4 py-3 text-white">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-serif text-base font-bold text-white">
                {current.nama}
              </p>
              <p className="truncate text-xs text-[#E2E8F0]">{current.peran}</p>
            </div>
            <span className="tabular-nums shrink-0 rounded bg-white/15 px-2 py-0.5 text-xs font-semibold text-white">
              {index + 1} / {total}
            </span>
          </div>
        </div>
      </div>

      {/* Kontrol aksesibel: Sebelumnya, Jeda/Putar (WCAG 2.2.2), Berikutnya */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] bg-white px-3 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Foto sebelumnya"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-white px-3 py-2 text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Foto berikutnya"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-white px-3 py-2 text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
          >
            Berikutnya
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-pressed={!isPlaying}
          className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--color-primary)] hover:bg-[#EDF2F8]"
        >
          {isPlaying ? "Jeda Slideshow" : "Putar Slideshow"}
        </button>
      </div>
    </div>
  );
}
