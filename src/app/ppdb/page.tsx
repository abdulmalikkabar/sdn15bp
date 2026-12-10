import type { Metadata } from "next";
import { getSisfoData } from "@/lib/sisfo";
import { DataStatusBanner } from "@/components/DataStatusBanner";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Informasi PPDB",
  description:
    "Jadwal, persyaratan, alur pendaftaran, dan kontak panitia PPDB UPT SDN 15 Bunga Pasang.",
};

export default async function PpdbPage() {
  const data = await getSisfoData();
  const { sekolah, ppdb } = data;

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="inline-block rounded-md bg-[var(--color-accent-bg)] px-3 py-1 text-xs font-bold text-[var(--color-accent-text)]">
            {ppdb.status} · Tahun Ajaran {ppdb.tahunAjaran}
          </span>
          <h1 className="heading-hero mt-3 font-bold text-[var(--color-ink)]">
            Penerimaan Peserta Didik Baru (PPDB)
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
            Informasi resmi pendaftaran calon peserta didik baru {sekolah.nama}.
            Pendaftaran dilayani langsung di sekolah pada jam kerja tata usaha
            atau melalui tautan formulir resmi jika dibuka.
          </p>
          {ppdb.linkFormulir ? (
            <div className="mt-6">
              <a
                href={ppdb.linkFormulir}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-primary-dark)]"
              >
                Buka Formulir Pendaftaran PPDB
              </a>
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Jadwal */}
            <div className="rounded-xl border border-[var(--color-border)] bg-white p-6">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Jadwal Pelaksanaan
              </h2>
              {ppdb.jadwal ? (
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
                  {ppdb.jadwal}
                </p>
              ) : (
                <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
                  Jadwal resmi PPDB Tahun Ajaran {ppdb.tahunAjaran} belum diisi
                  pada tab{" "}
                  <code className="font-mono text-xs text-[var(--color-primary)]">
                    WEB_PPDB
                  </code>
                  . Orang tua calon siswa dapat menghubungi panitia sekolah
                  melalui kontak di samping untuk informasi jadwal terbaru.
                </p>
              )}
            </div>

            {/* Persyaratan */}
            <div className="rounded-xl border border-[var(--color-border)] bg-white p-6">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Persyaratan Pendaftaran
              </h2>
              {ppdb.persyaratan.length > 0 ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
                  {ppdb.persyaratan.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
                  Daftar persyaratan khusus belum diisi di tab{" "}
                  <code className="font-mono text-xs text-[var(--color-primary)]">
                    WEB_PPDB
                  </code>{" "}
                  (kunci <code className="font-mono text-xs">Persyaratan</code>).
                </p>
              )}
            </div>

            {/* Alur Pendaftaran */}
            <div className="rounded-xl border border-[var(--color-border)] bg-white p-6">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Alur Pendaftaran
              </h2>
              {ppdb.alur.length > 0 ? (
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
                  {ppdb.alur.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
                  Tahapan alur pendaftaran belum diisi di tab{" "}
                  <code className="font-mono text-xs text-[var(--color-primary)]">
                    WEB_PPDB
                  </code>{" "}
                  (kunci <code className="font-mono text-xs">Alur</code>).
                </p>
              )}
            </div>
          </div>

          {/* Kontak Panitia */}
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Kontak Panitia &amp; Lokasi
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-[var(--color-ink)]">
                    Telepon / WhatsApp Sekolah
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${ppdb.kontakPanitia || sekolah.telepon}`}
                      className="font-bold text-[var(--color-primary)] underline underline-offset-4"
                    >
                      {ppdb.kontakPanitia || sekolah.telepon}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-ink)]">
                    Email Resmi
                  </dt>
                  <dd className="mt-1 break-all">
                    <a
                      href={`mailto:${sekolah.email}`}
                      className="font-semibold text-[var(--color-primary)] underline underline-offset-4"
                    >
                      {sekolah.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-ink)]">
                    Alamat Sekolah
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[var(--color-ink-muted)]">
                    {sekolah.alamat}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-ink)]">
                    Jam Layanan
                  </dt>
                  <dd className="mt-1 text-[var(--color-ink-muted)]">
                    {sekolah.jamLayanan}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
