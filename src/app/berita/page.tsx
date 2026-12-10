import type { Metadata } from "next";
import { getSisfoData } from "@/lib/sisfo";
import { DataStatusBanner } from "@/components/DataStatusBanner";
import { BeritaClient } from "@/components/BeritaClient";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Berita & Pengumuman",
  description:
    "Berita kegiatan sekolah dan pengumuman resmi UPT SDN 15 Bunga Pasang.",
};

export default async function BeritaPage() {
  const data = await getSisfoData();

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="heading-hero font-bold text-[var(--color-ink)]">
            Berita dan Pengumuman
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
            Kabar terbaru, jadwal kegiatan, dan pengumuman resmi dari{" "}
            {data.sekolah.nama}.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BeritaClient items={data.berita} />
        </div>
      </section>
    </>
  );
}
