"use client";

import { useEffect, useState } from "react";

export interface SlideSectionItem {
  id: string;
  label: string;
}

const SECTIONS: SlideSectionItem[] = [
  { id: "beranda", label: "Beranda" },
  { id: "sambutan", label: "Sambutan" },
  { id: "guru", label: "Guru & Tendik" },
  { id: "berita", label: "Berita" },
  { id: "profil-rombel", label: "Profil & Rombel" },
  { id: "alumni", label: "Alumni" },
  { id: "ppdb", label: "PPDB" },
];

export function SlideNavRail() {
  const [activeId, setActiveId] = useState<string>("beranda");

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeId);

  function goStep(delta: -1 | 1) {
    const nextIdx = Math.min(
      SECTIONS.length - 1,
      Math.max(0, activeIndex + delta)
    );
    scrollToSection(SECTIONS[nextIdx].id);
  }

  return (
    <aside
      aria-label="Navigasi slide halaman"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
    >
      <div className="flex flex-col items-end gap-1.5 rounded-xl border border-[var(--color-border)] bg-white/95 p-2 shadow-[0_8px_24px_rgba(14,42,79,0.12)]">
        <button
          type="button"
          onClick={() => goStep(-1)}
          disabled={activeIndex <= 0}
          aria-label="Slide ke bagian sebelumnya"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-surface)] disabled:opacity-40"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>

        <nav aria-label="Daftar bagian Beranda" className="flex flex-col gap-1">
          {SECTIONS.map((sec, idx) => {
            const active = sec.id === activeId;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                aria-current={active ? "location" : undefined}
                aria-label={`Pindah ke bagian ${sec.label}`}
                className={`group flex min-h-[34px] items-center justify-end gap-2 rounded-lg px-2.5 py-1 text-right text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-ink-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                }`}
              >
                <span>{sec.label}</span>
                <span
                  className={`tabular-nums inline-flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold ${
                    active
                      ? "bg-[var(--color-accent)] text-[var(--color-primary-dark)]"
                      : "bg-[var(--color-surface)] text-[var(--color-ink-muted)]"
                  }`}
                >
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => goStep(1)}
          disabled={activeIndex >= SECTIONS.length - 1}
          aria-label="Slide ke bagian berikutnya"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:bg-[var(--color-surface)] disabled:opacity-40"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
