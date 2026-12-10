import Link from "next/link";
import { getSisfoData } from "@/lib/sisfo";
import { SLIDESHOW_PHOTOS } from "@/lib/local-photos";
import { DataStatusBanner } from "@/components/DataStatusBanner";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { GtkCarousel } from "@/components/GtkCarousel";

export const revalidate = 60;

export default async function HomePage() {
  const data = await getSisfoData();
  const { sekolah, statistik, gtk, berita, alumni } = data;

  const jumlahGuru = gtk.filter((g) => g.status.toUpperCase() === "GURU").length;
  const jumlahTendik = gtk.length - jumlahGuru;
  const previewBerita = berita.slice(0, 3);
  const kepalaFoto =
    gtk.find((g) => g.kategori === "Kepala Sekolah")?.fotoUrl ||
    "/foto/Inni_.jpeg";

  return (
    <>
      <DataStatusBanner warning={data.warning} />

      {/* Bagian 1: Panggung Hero Modern Tut Wuri + Slideshow Otomatis */}
      <section className="on-dark relative overflow-hidden bg-gradient-to-br from-[#0E2A4F] via-[#143A6B] to-[#0E2A4F] pb-16 pt-10 text-white sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              NPSN {sekolah.npsn} · Tahun Ajaran {sekolah.tahunAjaran}
            </p>
            <h1 className="heading-hero mt-3 font-bold text-white">
              {sekolah.nama}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Sekolah Dasar Negeri di Kenagarian Bungo Pasang Salido, Kecamatan{" "}
              {sekolah.kecamatan}, Kabupaten {sekolah.kabupaten},{" "}
              {sekolah.provinsi}. Portal resmi ini menyajikan informasi publik
              dan data SISFO secara terbuka bagi orang tua, siswa, dan alumni.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/ppdb"
                className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-primary-dark)] transition-all hover:brightness-95"
              >
                Informasi PPDB {sekolah.tahunAjaran}
              </Link>
              <a
                href={sekolah.alumniPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/55 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15"
              >
                Buka Portal Web Alumni
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-[#E2E8F0] sm:text-sm">
              <span>Jam layanan: {sekolah.jamLayanan}</span>
              <span>Telepon: {sekolah.telepon}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroSlideshow slides={SLIDESHOW_PHOTOS} />
          </div>
        </div>
      </section>

      {/* Bagian 2: Jembatan Statistik SISFO Melayang (Selalu Terlihat) */}
      <section
        aria-label="Ringkasan data SISFO sekolah"
        className="relative z-10 -mt-10 px-4 sm:px-6"
      >
        <div className="mx-auto max-w-6xl rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[0_12px_32px_rgba(14,42,79,0.09)] sm:p-7">
          <dl className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:divide-x lg:divide-[var(--color-border)]">
            <div className="lg:pr-5">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                Siswa Aktif
              </dt>
              <dd className="tabular-nums mt-1.5 font-serif text-3xl font-bold text-[var(--color-primary)]">
                {statistik.totalSiswaAktif}
              </dd>
              <dd className="tabular-nums mt-1 text-xs font-semibold text-[var(--color-ink-muted)]">
                {statistik.lakiLaki} Laki-laki · {statistik.perempuan} Perempuan
              </dd>
            </div>

            <div className="lg:px-5">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                Rombongan Belajar
              </dt>
              <dd className="tabular-nums mt-1.5 font-serif text-3xl font-bold text-[var(--color-primary)]">
                {statistik.jumlahRombel}
              </dd>
              <dd className="mt-1 text-xs font-semibold text-[var(--color-ink-muted)]">
                Kelas 1A sampai 6B
              </dd>
            </div>

            <div className="lg:px-5">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                Guru &amp; Tendik
              </dt>
              <dd className="tabular-nums mt-1.5 font-serif text-3xl font-bold text-[var(--color-primary)]">
                {gtk.length}
              </dd>
              <dd className="tabular-nums mt-1 text-xs font-semibold text-[var(--color-ink-muted)]">
                {jumlahGuru} Guru · {jumlahTendik} Tenaga Kependidikan
              </dd>
            </div>

            <div className="lg:pl-5">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                Alumni Terdata
              </dt>
              <dd className="tabular-nums mt-1.5 font-serif text-3xl font-bold text-[var(--color-primary)]">
                {alumni.totalTerdata}
              </dd>
              <dd className="mt-1 text-xs font-semibold text-[var(--color-ink-muted)]">
                Tracer Lulusan SISFO
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Bagian 3: Sambutan Plt. Kepala Sekolah dengan Foto Potret Resmi */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <div className="mx-auto max-w-[280px] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] md:mx-0">
                <img
                  src={kepalaFoto}
                  alt={`Foto ${sekolah.kepalaSekolah}, ${sekolah.jabatanKepalaSekolah}`}
                  width={320}
                  height={400}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="border-t border-[var(--color-border)] bg-white p-4">
                  <p className="font-serif text-base font-bold text-[var(--color-primary)]">
                    {sekolah.kepalaSekolah}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                    {sekolah.jabatanKepalaSekolah} · {sekolah.nama}
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
                Sambutan Pimpinan Sekolah
              </p>
              <h2 className="heading-section mt-2 font-bold text-[var(--color-ink)]">
                Selamat Datang di Portal Resmi {sekolah.nama}
              </h2>

              {sekolah.sambutanKepalaSekolah ? (
                <div className="mt-5 space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-base leading-relaxed text-[var(--color-ink)] sm:p-8">
                  {sekolah.sambutanKepalaSekolah
                    .split(/\r?\n+/)
                    .filter(Boolean)
                    .map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                  <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                    Teks sambutan resmi Kepala Sekolah belum diisi di Google
                    Sheet{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
                      WEB_Profil
                    </code>{" "}
                    (kunci{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
                      Sambutan_Kepala_Sekolah
                    </code>
                    ). Setelah diisi pada kolom B, teks sambutan akan tampil
                    otomatis di bagian ini.
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/profil"
                  className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
                >
                  Lihat Profil &amp; Rincian 12 Rombel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian 4: Slide Geser Horizontal Seluruh Guru & Tenaga Kependidikan */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
                Pendidik &amp; Tenaga Kependidikan
              </p>
              <h2 className="heading-section mt-2 font-bold text-[var(--color-ink)]">
                Mengenal Guru dan Tendik {sekolah.nama}
              </h2>
            </div>
            <Link
              href="/guru"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center rounded-lg border border-[var(--color-border-control)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[#EDF2F8]"
            >
              Cari &amp; Saring Semua GTK
            </Link>
          </div>

          <GtkCarousel items={gtk} />
        </div>
      </section>

      {/* Bagian 5: Tata Letak Asimetris Berita Terbaru + Akses Cepat Layanan */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
                  Kabar Sekolah
                </p>
                <h2 className="heading-section mt-2 font-bold text-[var(--color-ink)]">
                  Berita dan Pengumuman
                </h2>
              </div>
              <Link
                href="/berita"
                className="inline-flex min-h-[44px] w-fit items-center text-sm font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-primary-dark)]"
              >
                Lihat semua berita
              </Link>
            </div>

            {previewBerita.length > 0 ? (
              <div className="mt-6 space-y-4">
                {previewBerita.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[var(--color-border)] bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                      <span className="rounded-md bg-[var(--color-surface)] px-2.5 py-1 font-semibold text-[var(--color-primary)]">
                        {item.kategori}
                      </span>
                      {item.tanggal ? <time>{item.tanggal}</time> : null}
                    </div>
                    <h3 className="mt-2.5 font-serif text-lg font-bold text-[var(--color-ink)]">
                      {item.judul}
                    </h3>
                    {item.ringkasan ? (
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                        {item.ringkasan}
                      </p>
                    ) : null}
                    <Link
                      href="/berita"
                      className="mt-3 inline-flex min-h-[40px] items-center text-sm font-bold text-[var(--color-primary)] underline underline-offset-4"
                    >
                      Baca selengkapnya
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  Belum ada pengumuman yang diterbitkan pada tab{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[var(--color-primary)]">
                    WEB_Berita
                  </code>
                  . Operator sekolah dapat menuliskan pengumuman baru di Google
                  Sheet tersebut dan mengisi kolom Status dengan{" "}
                  <strong>Publik</strong>.
                </p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
              Akses Cepat Layanan
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              Pintasan halaman informasi utama bagi orang tua dan masyarakat.
            </p>
            <div className="mt-5 space-y-3">
              {[
                {
                  href: "/profil",
                  title: "Profil & Data 12 Rombel",
                  desc: "Visi, misi, identitas NPSN 10302160, dan tabel siswa per kelas.",
                },
                {
                  href: "/galeri",
                  title: "Galeri Kegiatan Sekolah",
                  desc: "Dokumentasi foto kegiatan belajar dan aktivitas warga sekolah.",
                },
                {
                  href: "/ppdb",
                  title: `Informasi PPDB ${sekolah.tahunAjaran}`,
                  desc: "Jadwal, persyaratan, alur pendaftaran, dan kontak panitia.",
                },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-white"
                >
                  <span className="block font-serif text-base font-bold text-[var(--color-primary)]">
                    {card.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--color-ink-muted)]">
                    {card.desc}
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Bagian 6: Portal Web Alumni & Tracer Lulusan */}
      <section className="pb-6 pt-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="on-dark rounded-2xl bg-gradient-to-br from-[#0E2A4F] to-[#143A6B] p-6 text-white sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Tracer Lulusan Terintegrasi
                </p>
                <h2 className="heading-section mt-2 font-bold text-white">
                  Portal Pendataan dan Jejaring Alumni
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                  Lulusan {sekolah.nama} dapat memperbarui informasi sekolah
                  lanjutan (SMP/MTs) secara mandiri melalui aplikasi Web Alumni
                  resmi. Halaman publik hanya menampilkan ringkasan statistik
                  agregat tanpa data pribadi.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={sekolah.alumniPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-primary-dark)] hover:brightness-95"
                  >
                    Masuk ke Portal Web Alumni
                  </a>
                  <Link
                    href="/alumni"
                    className="inline-flex min-h-[48px] items-center rounded-lg border border-white/55 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Lihat Statistik Lengkap
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/15 bg-[#0A203D] p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-accent)]">
                    Ringkasan Sebaran Alumni
                  </p>
                  <p className="tabular-nums mt-2 font-serif text-3xl font-bold text-white">
                    {alumni.totalTerdata} Alumni Terdata
                  </p>
                  {alumni.sekolahTujuanTerbanyak.length > 0 ? (
                    <ul className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-sm text-[#E2E8F0]">
                      {alumni.sekolahTujuanTerbanyak.slice(0, 4).map((item) => (
                        <li
                          key={item.sekolah}
                          className="flex items-center justify-between gap-2"
                        >
                          <span>{item.sekolah}</span>
                          <span className="tabular-nums rounded bg-white/10 px-2 py-0.5 text-xs font-bold text-white">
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
