import Link from "next/link";
import { getSisfoData } from "@/lib/sisfo";
import { SLIDESHOW_PHOTOS } from "@/lib/local-photos";
import { DataStatusBanner } from "@/components/DataStatusBanner";
import { GtkPhotoCard } from "@/components/GtkPhotoCard";
import { HeroSlideshow } from "@/components/HeroSlideshow";

export const revalidate = 60;

export default async function HomePage() {
  const data = await getSisfoData();
  const { sekolah, statistik, gtk, berita, alumni } = data;

  const jumlahGuru = gtk.filter((g) => g.status.toUpperCase() === "GURU").length;
  const jumlahTendik = gtk.length - jumlahGuru;
  const previewGtk = gtk.slice(0, 4);
  const previewBerita = berita.slice(0, 3);

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      {/* Bagian 1: Hero Asimetris */}
      <section className="border-b border-[var(--color-border)] bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="heading-hero font-bold text-[var(--color-ink)]">
              {sekolah.nama}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Sekolah Dasar Negeri di Kenagarian Bungo Pasang Salido, Kecamatan{" "}
              {sekolah.kecamatan}, Kabupaten {sekolah.kabupaten},{" "}
              {sekolah.provinsi}. Portal resmi ini menyajikan informasi publik
              sekolah untuk orang tua, siswa, dan alumni pada Tahun Ajaran{" "}
              {sekolah.tahunAjaran}.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/ppdb"
                className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-dark)]"
              >
                Informasi PPDB {sekolah.tahunAjaran}
              </Link>
              <a
                href={sekolah.alumniPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center rounded-lg border border-[var(--color-border-control)] bg-white px-5 py-3 text-sm font-bold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface)]"
              >
                Buka Portal Web Alumni
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--color-border)] pt-6 sm:grid-cols-4">
              <div>
                <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                  Siswa Aktif
                </dt>
                <dd className="tabular-nums mt-1 font-serif text-2xl font-bold text-[var(--color-primary)]">
                  {statistik.totalSiswaAktif}
                </dd>
                <dd className="tabular-nums mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                  {statistik.lakiLaki} L · {statistik.perempuan} P
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                  Rombel (Kelas 1-6)
                </dt>
                <dd className="tabular-nums mt-1 font-serif text-2xl font-bold text-[var(--color-primary)]">
                  {statistik.jumlahRombel}
                </dd>
                <dd className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                  Kelas 1A s.d. 6B
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                  Guru &amp; Tendik
                </dt>
                <dd className="tabular-nums mt-1 font-serif text-2xl font-bold text-[var(--color-primary)]">
                  {gtk.length}
                </dd>
                <dd className="tabular-nums mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                  {jumlahGuru} Guru · {jumlahTendik} Tendik
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                  Alumni Terdata
                </dt>
                <dd className="tabular-nums mt-1 font-serif text-2xl font-bold text-[var(--color-primary)]">
                  {alumni.totalTerdata}
                </dd>
                <dd className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                  Tracer SISFO
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <HeroSlideshow slides={SLIDESHOW_PHOTOS} />
          </div>
        </div>
      </section>

      {/* Bagian 2: Sambutan Plt. Kepala Sekolah */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <h2 className="heading-section font-bold text-[var(--color-ink)]">
                Sambutan Kepala Sekolah
              </h2>
              <p className="mt-3 text-base font-bold text-[var(--color-primary)]">
                {sekolah.kepalaSekolah}
              </p>
              <p className="text-sm text-[var(--color-ink-muted)]">
                {sekolah.jabatanKepalaSekolah} · {sekolah.nama}
              </p>
            </div>

            <div className="md:col-span-8">
              {sekolah.sambutanKepalaSekolah ? (
                <div className="space-y-4 rounded-xl border border-[var(--color-border)] bg-white p-6 text-base leading-relaxed text-[var(--color-ink)]">
                  {sekolah.sambutanKepalaSekolah
                    .split(/\r?\n+/)
                    .filter(Boolean)
                    .map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--color-border)] bg-white p-6">
                  <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                    Teks sambutan resmi Kepala Sekolah belum diisi di Google
                    Sheet{" "}
                    <code className="rounded bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
                      WEB_Profil
                    </code>{" "}
                    (kunci{" "}
                    <code className="rounded bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
                      Sambutan_Kepala_Sekolah
                    </code>
                    ). Setelah diisi oleh operator sekolah dan layanan Apps
                    Script dihubungkan, sambutan akan tampil otomatis di bagian
                    ini.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bagian 3: Cuplikan Direktori Guru & Tendik (dengan Foto) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="heading-section font-bold text-[var(--color-ink)]">
                Guru dan Tenaga Kependidikan
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--color-ink-muted)] sm:text-base">
                Daftar pendidik dan tenaga kependidikan aktif di {sekolah.nama}{" "}
                bersumber dari data <code className="font-mono text-xs">db_gtk</code>{" "}
                SISFO dan foto pada tab{" "}
                <code className="font-mono text-xs">WEB_Foto_GTK</code>.
              </p>
            </div>
            <Link
              href="/guru"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center rounded-lg border border-[var(--color-border-control)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface)]"
            >
              Lihat seluruh {gtk.length} GTK
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {previewGtk.map((person) => (
              <GtkPhotoCard key={person.nama} person={person} />
            ))}
          </div>
        </div>
      </section>

      {/* Bagian 4: Berita & Pengumuman Terbaru */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="heading-section font-bold text-[var(--color-ink)]">
                Berita dan Pengumuman
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)] sm:text-base">
                Informasi kegiatan dan pengumuman resmi untuk orang tua murid.
              </p>
            </div>
            <Link
              href="/berita"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center rounded-lg border border-[var(--color-border-control)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[#EDF2F8]"
            >
              Semua berita
            </Link>
          </div>

          {previewBerita.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
              {previewBerita.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col rounded-xl border border-[var(--color-border)] bg-white p-5"
                >
                  <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                    <span className="rounded-md bg-[var(--color-surface)] px-2 py-0.5 font-semibold text-[var(--color-primary)]">
                      {item.kategori}
                    </span>
                    {item.tanggal ? <time>{item.tanggal}</time> : null}
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-[var(--color-ink)]">
                    {item.judul}
                  </h3>
                  {item.ringkasan ? (
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {item.ringkasan}
                    </p>
                  ) : null}
                  <Link
                    href="/berita"
                    className="mt-4 inline-flex min-h-[44px] w-fit items-center text-sm font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-primary-dark)]"
                  >
                    Buka di halaman Berita
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-white p-6">
              <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Belum ada pengumuman yang diterbitkan pada tab{" "}
                <code className="rounded bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
                  WEB_Berita
                </code>
                . Operator sekolah dapat menuliskan berita baru di Google Sheet
                tersebut dan mengubah kolom Status menjadi{" "}
                <strong>Publik</strong>.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bagian 5: Akses Portal Web Alumni (Terintegrasi dengan Apps Script Alumni) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="on-dark rounded-xl bg-[var(--color-primary)] p-6 text-white sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="heading-section font-bold text-white">
                  Portal Pendataan dan Tracer Alumni
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                  Lulusan {sekolah.nama} dapat memperbarui data sekolah lanjutan
                  (SMP/MTs) secara mandiri melalui aplikasi Web Alumni resmi
                  sekolah. Data pribadi alumni tetap terlindungi; halaman publik
                  hanya menampilkan ringkasan statistik sebaran lulusan.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={sekolah.alumniPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-bold text-[var(--color-primary-dark)] hover:brightness-95"
                  >
                    Masuk ke Portal Web Alumni
                  </a>
                  <Link
                    href="/alumni"
                    className="inline-flex min-h-[48px] items-center rounded-lg border border-white/60 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Lihat Statistik Sebaran Alumni
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl bg-[var(--color-primary-dark)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                    Ringkasan Tracer Data_Alumni
                  </p>
                  <p className="tabular-nums mt-2 font-serif text-3xl font-bold text-white">
                    {alumni.totalTerdata} Alumni Terdata
                  </p>
                  {alumni.sekolahTujuanTerbanyak.length > 0 ? (
                    <ul className="mt-4 space-y-2 border-t border-white/15 pt-4 text-sm text-[#E2E8F0]">
                      {alumni.sekolahTujuanTerbanyak.slice(0, 4).map((item) => (
                        <li
                          key={item.sekolah}
                          className="flex items-center justify-between gap-2"
                        >
                          <span>{item.sekolah}</span>
                          <span className="tabular-nums font-bold text-white">
                            {item.jumlah} siswa
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
