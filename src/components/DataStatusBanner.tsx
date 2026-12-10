export function DataStatusBanner({ warning }: { warning?: string }) {
  if (!warning) return null;
  return (
    <div
      role="status"
      className="border-b border-[var(--color-border)] bg-[var(--color-accent-bg)] px-4 py-2.5 text-sm text-[var(--color-accent-text)]"
    >
      <div className="mx-auto max-w-6xl sm:px-2">
        <strong>Informasi sinkronisasi:</strong> {warning}
      </div>
    </div>
  );
}
