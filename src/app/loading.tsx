export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
    >
      <p className="text-sm font-semibold text-[var(--color-primary)]">
        Memuat data resmi UPT SDN 15 Bunga Pasang dari SISFO...
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-44 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
          >
            <div className="h-4 w-24 rounded bg-[var(--color-border)]" />
            <div className="mt-4 h-6 w-3/4 rounded bg-[var(--color-border)]" />
            <div className="mt-3 h-4 w-full rounded bg-[var(--color-border)]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
