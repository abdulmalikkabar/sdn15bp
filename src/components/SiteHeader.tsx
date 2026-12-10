"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SekolahInfo } from "@/types/sisfo";

const NAV_ITEMS = [
  { href: "/#beranda", pageHref: "/", label: "Beranda" },
  { href: "/#sambutan", pageHref: "/profil", label: "Sambutan" },
  { href: "/#guru", pageHref: "/guru", label: "Guru & Tendik" },
  { href: "/#berita", pageHref: "/berita", label: "Berita" },
  { href: "/#profil-rombel", pageHref: "/profil", label: "Profil" },
  { href: "/galeri", pageHref: "/galeri", label: "Galeri" },
  { href: "/#alumni", pageHref: "/alumni", label: "Alumni" },
  { href: "/#ppdb", pageHref: "/ppdb", label: "PPDB" },
];

export function SiteHeader({ sekolah }: { sekolah: SekolahInfo }) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const logoSrc = sekolah.logoUrl || "/tut-wuri.svg";

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setMenuOpen(true);
    }
  }

  function closeMenu() {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setMenuOpen(false);
    triggerRef.current?.focus();
  }

  // Fallback light-dismiss for browsers without closedby="any" (Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setMenuOpen(false);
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

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/98 shadow-[0_1px_4px_rgba(14,42,79,0.06)]">
      {/* Garis aksen resmi Tut Wuri di sisi paling atas */}
      <div className="h-1 w-full bg-[var(--color-primary)]" aria-hidden="true" />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-3 rounded-lg pr-2 text-left no-underline"
        >
          <img
            src={logoSrc}
            alt={`Logo ${sekolah.nama}`}
            width={44}
            height={44}
            fetchPriority="high"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <span className="block truncate font-serif text-base font-bold leading-tight text-[var(--color-primary)] sm:text-lg">
              {sekolah.nama}
            </span>
            <span className="block truncate text-xs font-medium text-[var(--color-ink-muted)]">
              NPSN {sekolah.npsn} · Kec. {sekolah.kecamatan}, {sekolah.kabupaten}
            </span>
          </div>
        </Link>

        {/* Navigasi Desktop */}
        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/galeri"
                  ? pathname.startsWith("/galeri")
                  : item.href === "/#beranda" && pathname === "/";
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-ink)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Tombol Menu Mobile berlabel jelas (bukan ikon hamburger polos) */}
        <button
          ref={triggerRef}
          type="button"
          onClick={openMenu}
          aria-expanded={menuOpen}
          aria-controls="navigasi-mobile"
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-lg border border-[var(--color-border-control)] bg-white px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)] lg:hidden"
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
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <span>Menu</span>
        </button>
      </div>

      {/* Drawer Navigasi Mobile berbasis native <dialog> */}
      <dialog
        ref={dialogRef}
        id="navigasi-mobile"
        aria-label="Menu navigasi sekolah"
        className="mobile-nav-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
            <span className="font-serif text-base font-bold text-[var(--color-primary)]">
              Navigasi Sekolah
            </span>
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
            >
              Tutup
            </button>
          </div>
          <nav aria-label="Navigasi ponsel" className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/galeri"
                    ? pathname.startsWith("/galeri")
                    : item.href === "/#beranda" && pathname === "/";
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[48px] items-center rounded-lg px-4 text-base font-semibold transition-colors ${
                        isActive
                          ? "bg-[var(--color-primary)] text-white"
                          : "text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-[var(--color-border)] pt-5">
              <a
                href={sekolah.alumniPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[var(--color-accent)] px-4 text-sm font-bold text-[var(--color-primary-dark)] hover:brightness-95"
              >
                Buka Portal Web Alumni
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
