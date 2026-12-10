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
  const progressPct = Math.round(((index + 1) / total) * 100);

  function goPrev() {
    setIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    setIndex((prev) => (prev + 1) % total);
  }

  // Ambil 5 thumbnail sekitar slide aktif untuk navigasi cepat
  const thumbIndices: number[] = [];
  const visibleThumbs = Math.min(5, total);
  const half = Math.floor(visibleThumbs / 2);
  for (let offset = -half; offset < visibleThumbs - half; offset++) {
    thumbIndices.push((index + offset + total) % total);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Slideshow foto pendidik dan tenaga kependidikan SDN 15 Bunga Pasang"
      className="on-dark overflow-hidden rounded-2xl border border-white/15 bg-[#0A203D] shadow-[0_20px_48px_rgba(5,16,33,0.45)]"
    >
      {/* Bingkai foto utama */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A203D]">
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
              className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ${
                active
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-[1.03] opacity-0"
              }`}
            />
          );
        })}

        {/* Lencana urutan slide di kanan atas */}
        <div className="absolute right-3 top-3 rounded-md bg-[#0E2A4F]/90 px-2.5 py-1 text-xs font-bold text-white tabular-nums">
          {index + 1} / {total}
        </div>

        {/* Scrim bawah kontras tinggi untuk identitas guru aktif */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081A33] via-[#081A33]/92 to-transparent px-5 pb-4 pt-12 text-white">
          <p className="font-serif text-lg font-bold leading-snug text-white sm:text-xl">
            {current.nama}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#E2E8F0] sm:text-sm">
            {current.peran}
          </p>

          {/* Bilah progres posisi slide */}
          <div
            className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/20"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Baris thumbnail mini + kontrol aksesibel */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0B2241] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-label="Pilih slide cepat">
          {thumbIndices.map((slideIdx) => {
            const slide = slides[slideIdx];
            const active = slideIdx === index;
            return (
              <button
                key={`${slide.src}-${slideIdx}`}
                type="button"
                onClick={() => setIndex(slideIdx)}
                aria-label={`Tampilkan foto ${slide.nama}`}
                aria-current={active ? "true" : undefined}
                className={`relative h-11 w-11 overflow-hidden rounded-lg border-2 transition-all ${
                  active
                    ? "border-[var(--color-accent)] opacity-100"
                    : "border-white/20 opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={slide.src}
                  alt=""
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Foto sebelumnya"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20"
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
            onClick={() => setIsPlaying((p) => !p)}
            aria-pressed={!isPlaying}
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-accent)] px-3.5 py-2 text-xs font-bold text-[var(--color-primary-dark)] hover:brightness-95"
          >
            {isPlaying ? "Jeda" : "Putar"}
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Foto berikutnya"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20"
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
    </div>
  );
}
