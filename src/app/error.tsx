"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <h1 className="heading-section font-bold text-[var(--color-ink)]">
        Halaman tidak dapat dimuat saat ini
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
        Terjadi kendala saat mengambil data dari layanan SISFO sekolah. Silakan
        muat ulang halaman atau coba kembali beberapa saat lagi.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-primary-dark)]"
      >
        Muat ulang halaman
      </button>
    </div>
  );
}
