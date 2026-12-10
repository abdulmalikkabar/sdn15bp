"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MOBILE_TABS = [
  {
    href: "/#beranda",
    match: "/",
    label: "Beranda",
    icon: (
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
    ),
  },
  {
    href: "/guru",
    match: "/guru",
    label: "Guru",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <circle cx="17.5" cy="9" r="2.5" />
        <path d="M16 14.5a5 5 0 0 1 5.5 5.5" />
      </>
    ),
  },
  {
    href: "/berita",
    match: "/berita",
    label: "Berita",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <line x1="7" y1="9" x2="17" y2="9" />
        <line x1="7" y1="13" x2="14" y2="13" />
      </>
    ),
  },
  {
    href: "/alumni",
    match: "/alumni",
    label: "Alumni",
    icon: (
      <>
        <path d="M2 10l10-5 10 5-10 5-10-5z" />
        <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
      </>
    ),
  },
  {
    href: "/ppdb",
    match: "/ppdb",
    label: "PPDB",
    icon: (
      <>
        <path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </>
    ),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi cepat ponsel"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(14,42,79,0.08)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {MOBILE_TABS.map((tab) => {
          const isActive =
            tab.match === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.match);
          return (
            <li key={tab.label}>
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold transition-colors ${
                  isActive
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-ink-muted)] active:bg-[var(--color-surface)]"
                }`}
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={isActive ? "2.4" : "1.9"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {tab.icon}
                </svg>
                <span className="leading-none">{tab.label}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="mt-0.5 h-1 w-5 rounded-full bg-[var(--color-primary)]"
                  />
                ) : (
                  <span aria-hidden="true" className="mt-0.5 h-1 w-5" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
