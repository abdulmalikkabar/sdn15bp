import type { Metadata } from "next";
import { getSisfoData } from "@/lib/sisfo";
import { DataStatusBanner } from "@/components/DataStatusBanner";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Profil Sekolah & Data Rombel",
  description:
    "Identitas resmi, visi misi, dan statistik rombongan belajar SDN 15 Bunga Pasang (NPSN 10302160).",
};

export default async function ProfilPage() {
  const data = await getSisfoData();
  const { sekolah, statistik } = data;

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="heading-hero font-bold text-[var(--color-ink)]">
            Profil {sekolah.nama}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
            Identitas satuan pendidikan dan rekapitulasi jumlah peserta didik
            aktif per rombongan belajar Tahun Ajaran {sekolah.tahunAjaran}.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="heading-section font-bold text-[var(--color-ink)]">
              Identitas Resmi
            </h2>
            <dl className="mt-5 divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)] bg-white">
              {[
                ["Nama Satuan Pendidikan", sekolah.nama],
                ["NPSN", sekolah.npsn],
                ["Jenjang", sekolah.jenjang],
                ["Plt. Kepala Sekolah", sekolah.kepalaSekolah],
                ["Kecamatan / Kabupaten", `Kec. ${sekolah.kecamatan}, Kab. ${sekolah.kabupaten}`],
                ["Provinsi", sekolah.provinsi],
                ["Alamat Lengkap", sekolah.alamat],
                ["Telepon Resmi", sekolah.telepon],
                ["Email Resmi", sekolah.email],
                ["Jam Layanan", sekolah.jamLayanan],
                ...(sekolah.akreditasi ? [["Akreditasi", sekolah.akreditasi]] : []),
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-semibold text-[var(--color-ink-muted)] sm:col-span-5 sm:text-sm">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--color-ink)] sm:col-span-7">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <h2 className="heading-section font-bold text-[var(--color-ink)]">
              Visi dan Misi Sekolah
            </h2>
            <div className="mt-5 space-y-5 rounded-xl border border-[var(--color-border)] bg-white p-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-[var(--color-primary)]">
                  Visi
                </h3>
                {sekolah.visi ? (
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
                    {sekolah.visi}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                    Belum diisi di tab{" "}
                    <code className="font-mono text-xs text-[var(--color-primary)]">
                      WEB_Profil
                    </code>{" "}
                    (kunci <code className="font-mono text-xs">Visi</code>).
                  </p>
                )}
              </div>

              <div className="border-t border-[var(--color-border)] pt-5">
                <h3 className="font-serif text-lg font-bold text-[var(--color-primary)]">
                  Misi
                </h3>
                {sekolah.misi.length > 0 ? (
                  <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
                    {sekolah.misi.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                    Belum diisi di tab{" "}
                    <code className="font-mono text-xs text-[var(--color-primary)]">
                      WEB_Profil
                    </code>{" "}
                    (kunci <code className="font-mono text-xs">Misi</code>,
                    pisahkan tiap poin dengan baris baru).
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-8 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="heading-section font-bold text-[var(--color-ink)]">
            Rekapitulasi Peserta Didik per Rombel
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-ink-muted)]">
            Data agregat dari SISFO ({statistik.totalSiswaAktif} siswa aktif
            pada {statistik.jumlahRombel} rombongan belajar). Demi privasi, nama
            individu siswa tidak ditampilkan pada situs publik.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:hidden">
            {statistik.rombel.map((r) => (
              <div
                key={r.kelas}
                className="rounded-xl border border-[var(--color-border)] bg-white p-3.5"
              >
                <p className="text-xs font-bold text-[var(--color-primary)]">
                  {r.kelas}
                </p>
                <p className="tabular-nums mt-1 font-serif text-xl font-bold text-[var(--color-ink)]">
                  {r.total} siswa
                </p>
                <p className="tabular-nums mt-0.5 text-xs text-[var(--color-ink-muted)]">
                  {r.lakiLaki} L · {r.perempuan} P
                </p>
              </div>
            ))}
            <div className="col-span-2 rounded-xl border border-[var(--color-primary)] bg-[var(--color-primary)] p-4 text-white">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">
                  Total ({statistik.jumlahRombel} Rombel)
                </span>
                <span className="tabular-nums font-serif text-xl font-bold">
                  {statistik.totalSiswaAktif} siswa
                </span>
              </div>
              <p className="tabular-nums mt-1 text-xs text-[#E2E8F0]">
                {statistik.lakiLaki} Laki-laki · {statistik.perempuan} Perempuan
              </p>
            </div>
          </div>

          <div className="mt-6 hidden overflow-x-auto rounded-xl border border-[var(--color-border)] bg-white sm:block">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-primary)] text-white">
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Rombongan Belajar
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-semibold">
                    Laki-laki
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-semibold">
                    Perempuan
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-semibold">
                    Jumlah Siswa
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {statistik.rombel.map((r) => (
                  <tr key={r.kelas} className="hover:bg-[var(--color-surface)]">
                    <th
                      scope="row"
                      className="px-5 py-3 font-semibold text-[var(--color-ink)]"
                    >
                      {r.kelas}
                    </th>
                    <td className="tabular-nums px-5 py-3 text-right text-[var(--color-ink-muted)]">
                      {r.lakiLaki}
                    </td>
                    <td className="tabular-nums px-5 py-3 text-right text-[var(--color-ink-muted)]">
                      {r.perempuan}
                    </td>
                    <td className="tabular-nums px-5 py-3 text-right font-bold text-[var(--color-ink)]">
                      {r.total}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[var(--color-primary)] bg-[var(--color-surface)] font-bold text-[var(--color-primary)]">
                  <th scope="row" className="px-5 py-3.5">
                    Total ({statistik.jumlahRombel} Rombel)
                  </th>
                  <td className="tabular-nums px-5 py-3.5 text-right">
                    {statistik.lakiLaki}
                  </td>
                  <td className="tabular-nums px-5 py-3.5 text-right">
                    {statistik.perempuan}
                  </td>
                  <td className="tabular-nums px-5 py-3.5 text-right">
                    {statistik.totalSiswaAktif}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
