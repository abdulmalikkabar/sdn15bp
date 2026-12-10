import type { Metadata } from "next";
import { getSisfoData } from "@/lib/sisfo";
import { DataStatusBanner } from "@/components/DataStatusBanner";
import { GtkDirectoryClient } from "@/components/GtkDirectoryClient";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Direktori Guru & Tenaga Kependidikan",
  description:
    "Daftar lengkap guru kelas, guru mata pelajaran, dan tenaga kependidikan UPT SDN 15 Bunga Pasang.",
};

export default async function GuruPage() {
  const data = await getSisfoData();

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="heading-hero font-bold text-[var(--color-ink)]">
            Guru dan Tenaga Kependidikan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
            Daftar {data.gtk.length} pendidik dan tenaga kependidikan aktif di{" "}
            {data.sekolah.nama}. Foto profil diambil otomatis dari tab{" "}
            <code className="font-mono text-xs text-[var(--color-primary)]">
              WEB_Foto_GTK
            </code>{" "}
            di Google Spreadsheet SISFO.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <GtkDirectoryClient items={data.gtk} />
        </div>
      </section>
    </>
  );
}
