import type { Metadata } from "next";
import { getSisfoData } from "@/lib/sisfo";
import { DataStatusBanner } from "@/components/DataStatusBanner";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Portal Alumni & Tracer Lulusan",
  description:
    "Statistik sebaran lulusan dan akses langsung ke Portal Web Alumni UPT SDN 15 Bunga Pasang.",
};

export default async function AlumniPage() {
  const data = await getSisfoData();
  const { sekolah, alumni, statistik } = data;

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h1 className="heading-hero font-bold text-[var(--color-ink)]">
                Portal Alumni {sekolah.nama}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                Lulusan dapat memperbarui informasi sekolah lanjutan melalui
                Portal Web Alumni resmi. Halaman ini menampilkan statistik
                agregat dari tab{" "}
                <code className="font-mono text-xs text-[var(--color-primary)]">
                  Data_Alumni
                </code>{" "}
                tanpa menampilkan data pribadi lulusan.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={sekolah.alumniPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-primary-dark)]"
              >
                Buka Aplikasi Web Alumni
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Ringkasan Agregat */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Sebaran Jenjang Lanjutan */}
            <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 lg:col-span-5">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Sebaran Jenjang Pendidikan Lanjutan
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Total alumni yang sudah mengisi tracer:{" "}
                <strong className="tabular-nums text-[var(--color-primary)]">
                  {alumni.totalTerdata} lulusan
                </strong>
              </p>

              {alumni.perJenjang.length > 0 ? (
                <dl className="mt-5 space-y-4">
                  {alumni.perJenjang.map((item) => {
                    const pct =
                      alumni.totalTerdata > 0
                        ? Math.round((item.jumlah / alumni.totalTerdata) * 100)
                        : 0;
                    return (
                      <div key={item.jenjang}>
                        <div className="flex items-center justify-between text-sm">
                          <dt className="font-semibold text-[var(--color-ink)]">
                            {item.jenjang}
                          </dt>
                          <dd className="tabular-nums font-bold text-[var(--color-primary)]">
                            {item.jumlah} ({pct}%)
                          </dd>
                        </div>
                        <div
                          className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-surface)]"
                          aria-hidden="true"
                        >
                          <div
                            className="h-full rounded-full bg-[var(--color-primary)]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </dl>
              ) : (
                <p className="mt-4 text-sm text-[var(--color-ink-muted)]">
                  Belum ada data tracer alumni yang tercatat.
                </p>
              )}

              {alumni.perTahun.length > 0 ? (
                <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                  <h3 className="text-sm font-bold text-[var(--color-ink)]">
                    Responden Tracer per Tahun Lulus
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {alumni.perTahun.map((t) => (
                      <li
                        key={t.tahun}
                        className="flex justify-between text-[var(--color-ink-muted)]"
                      >
                        <span>Tahun Lulus {t.tahun}</span>
                        <span className="tabular-nums font-semibold text-[var(--color-ink)]">
                          {t.jumlah} alumni
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {/* Sekolah Lanjutan Terbanyak */}
            <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 lg:col-span-7">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Sekolah Lanjutan Tujuan Alumni
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Dirangkum otomatis dari isian alumni pada tab{" "}
                <code className="font-mono text-xs">Data_Alumni</code>.
              </p>

              {alumni.sekolahTujuanTerbanyak.length > 0 ? (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--color-border)] text-xs font-semibold text-[var(--color-ink-muted)]">
                        <th scope="col" className="pb-2.5 pr-4">
                          Nama Sekolah Lanjutan
                        </th>
                        <th scope="col" className="pb-2.5 text-right">
                          Jumlah Lulusan
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border)]">
                      {alumni.sekolahTujuanTerbanyak.map((row) => (
                        <tr key={row.sekolah}>
                          <th
                            scope="row"
                            className="py-3 pr-4 font-semibold text-[var(--color-ink)]"
                          >
                            {row.sekolah}
                          </th>
                          <td className="tabular-nums py-3 text-right font-bold text-[var(--color-primary)]">
                            {row.jumlah} siswa
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="mt-4 text-sm text-[var(--color-ink-muted)]">
                  Belum ada data sekolah lanjutan yang masuk.
                </p>
              )}

              {/* Arsip Jumlah Lulusan dari Data_Siswa */}
              {statistik.lulusanPerTahun.length > 0 ? (
                <div className="mt-8 border-t border-[var(--color-border)] pt-6">
                  <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                    Jumlah Lulusan Tercatat di SISFO
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {statistik.lulusanPerTahun.map((item) => (
                      <div
                        key={item.tahun}
                        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-center"
                      >
                        <span className="block text-xs font-semibold text-[var(--color-ink-muted)]">
                          Angkatan {item.tahun}
                        </span>
                        <span className="tabular-nums mt-1 block font-serif text-xl font-bold text-[var(--color-primary)]">
                          {item.jumlah}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Blok Ajak Pembaruan Data Alumni */}
          <div className="on-dark mt-8 rounded-xl bg-[var(--color-primary)] p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-serif text-xl font-bold text-white sm:text-2xl">
                  Alumni {sekolah.nama}? Perbarui data Anda di Portal Alumni
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                  Pembaruan data dilakukan langsung melalui aplikasi Google Apps
                  Script resmi sekolah yang terhubung ke SISFO.
                </p>
              </div>
              <a
                href={sekolah.alumniPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-fit shrink-0 items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-primary-dark)] hover:brightness-95"
              >
                Buka Portal Web Alumni
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
