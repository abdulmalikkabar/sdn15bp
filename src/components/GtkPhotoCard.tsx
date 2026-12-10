"use client";

import { useState } from "react";
import type { GtkItem } from "@/types/sisfo";
import { getInitials } from "@/lib/sisfo";

export function GtkPhotoCard({ person }: { person: GtkItem }) {
  const [imgError, setImgError] = useState(false);
  const hasPhoto = Boolean(person.fotoUrl && !imgError);
  const initials = getInitials(person.nama);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-white transition-transform duration-150 hover:-translate-y-0.5">
      {/* Bingkai foto potret 3:4 dengan dimensi tetap agar nol pergeseran tata letak (R-40) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--color-surface)]">
        {hasPhoto ? (
          <img
            src={person.fotoUrl}
            alt={`Foto ${person.nama}, ${person.jabatan}`}
            width={320}
            height={426}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center bg-[#EDF2F8] px-4 text-center"
            aria-label={`Foto ${person.nama} belum diunggah`}
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-primary)] font-serif text-2xl font-bold text-white">
              {initials}
            </div>
            <span className="mt-3 text-xs font-medium text-[var(--color-ink-muted)]">
              Foto belum tersedia
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="inline-block w-fit rounded-md bg-[var(--color-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
          {person.kategori}
        </span>

        <h3 className="mt-2.5 font-serif text-base font-bold leading-snug text-[var(--color-ink)]">
          {person.nama}
        </h3>

        <p className="mt-1 text-sm font-medium text-[var(--color-ink-muted)]">
          {person.jabatan}
        </p>

        <dl className="mt-auto space-y-1 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-ink-muted)]">
          {person.mapel ? (
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-[var(--color-ink)]">Bidang</dt>
              <dd className="text-right">{person.mapel}</dd>
            </div>
          ) : null}
          {person.tugasTambahan ? (
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-[var(--color-ink)]">Tugas</dt>
              <dd className="text-right">{person.tugasTambahan}</dd>
            </div>
          ) : null}
          {person.pendidikan ? (
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-[var(--color-ink)]">Pendidikan</dt>
              <dd className="text-right">{person.pendidikan}</dd>
            </div>
          ) : null}
        </dl>
      </div>
    </article>
  );
}
