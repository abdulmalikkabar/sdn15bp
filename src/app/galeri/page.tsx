import type { Metadata } from "next";
import { getSisfoData } from "@/lib/sisfo";
import { DataStatusBanner } from "@/components/DataStatusBanner";
import { GaleriClient } from "@/components/GaleriClient";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description:
    "Dokumentasi foto kegiatan pembelajaran dan ekstrakurikuler UPT SDN 15 Bunga Pasang.",
};

export default async function GaleriPage() {
  const data = await getSisfoData();

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="heading-hero font-bold text-[var(--color-ink)]">
            Galeri Kegiatan Sekolah
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
            Dokumentasi kegiatan belajar, upacara, dan aktivitas warga sekolah{" "}
            {data.sekolah.nama}.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <GaleriClient items={data.galeri} />
        </div>
      </section>
    </>
  );
}
