import Link from "next/link";
import { getSisfoData } from "@/lib/sisfo";
import { SLIDESHOW_PHOTOS } from "@/lib/local-photos";
import { DataStatusBanner } from "@/components/DataStatusBanner";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { GtkCarousel } from "@/components/GtkCarousel";
import { SlideNavRail } from "@/components/SlideNavRail";

export const revalidate = 60;

export default async function HomePage() {
  const data = await getSisfoData();
  const { sekolah, statistik, gtk, berita, alumni, ppdb } = data;

  const jumlahGuru = gtk.filter((g) => g.status.toUpperCase() === "GURU").length;
  const jumlahTendik = gtk.length - jumlahGuru;
  const previewBerita = berita.slice(0, 3);
  const kepalaFoto =
    gtk.find((g) => g.kategori === "Kepala Sekolah")?.fotoUrl ||
    "/foto/Inni_.jpeg";

  return (
    <>
      <DataStatusBanner warning={data.warning} />
      <SlideNavRail />

      {/* Slide 1: Beranda (Hero Tut Wuri + Slideshow Otomatis + Statistik SISFO) */}
      <div id="beranda" className="scroll-mt-20 lg:snap-start">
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
                Sekolah Dasar Negeri di Kenagarian Bungo Pasang Salido,
                Kecamatan {sekolah.kecamatan}, Kabupaten {sekolah.kabupaten},{" "}
                {sekolah.provinsi}. Portal resmi ini menyajikan informasi publik
                dan data SISFO secara terbuka bagi orang tua, siswa, dan alumni.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#ppdb"
                  className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-primary-dark)] transition-all hover:brightness-95"
                >
                  Informasi PPDB {sekolah.tahunAjaran}
                </a>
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

        {/* Jembatan Statistik SISFO Melayang */}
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
                  {statistik.lakiLaki} Laki-laki · {statistik.perempuan}{" "}
                  Perempuan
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
      </div>

      {/* Slide 2: Sambutan Plt. Kepala Sekolah */}
      <section
        id="sambutan"
        className="scroll-mt-20 py-14 sm:py-20 lg:snap-start"
      >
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
                <a
                  href="#guru"
                  className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
                >
                  Lanjut ke Guru &amp; Tendik
                </a>
                <Link
                  href="/profil"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface)]"
                >
                  Buka Halaman Profil Lengkap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: Mengenal Guru dan Tendik (Slide Geser Horizontal) */}
      <section
        id="guru"
        className="scroll-mt-20 border-y border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20 lg:snap-start"
      >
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

      {/* Slide 4: Berita & Pengumuman + Pintasan Galeri */}
      <section
        id="berita"
        className="scroll-mt-20 py-14 sm:py-20 lg:snap-start"
      >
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
              Dokumentasi &amp; Pintasan
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              Akses cepat ke halaman foto kegiatan dan data resmi sekolah.
            </p>
            <div className="mt-5 space-y-3">
              <Link
                href="/galeri"
                className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-white"
              >
                <span className="block font-serif text-base font-bold text-[var(--color-primary)]">
                  Galeri Kegiatan Sekolah
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Dokumentasi foto kegiatan belajar, upacara, dan aktivitas
                  siswa.
                </span>
              </Link>
              <a
                href="#profil-rombel"
                className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-white"
              >
                <span className="block font-serif text-base font-bold text-[var(--color-primary)]">
                  Profil &amp; Rekap 12 Rombel
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Lihat langsung sebaran {statistik.totalSiswaAktif} siswa per
                  kelas di bawah.
                </span>
              </a>
              <a
                href="#ppdb"
                className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-white"
              >
                <span className="block font-serif text-base font-bold text-[var(--color-primary)]">
                  Informasi PPDB {sekolah.tahunAjaran}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Jadwal pendaftaran, persyaratan, dan kontak panitia sekolah.
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Slide 5: Profil & Ringkasan 12 Rombel */}
      <section
        id="profil-rombel"
        className="scroll-mt-20 border-y border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20 lg:snap-start"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
                Profil &amp; Data Rombongan Belajar
              </p>
              <h2 className="heading-section mt-2 font-bold text-[var(--color-ink)]">
                Sebaran {statistik.totalSiswaAktif} Siswa di{" "}
                {statistik.jumlahRombel} Rombel
              </h2>
            </div>
            <Link
              href="/profil"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center rounded-lg border border-[var(--color-border-control)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[#EDF2F8]"
            >
              Lihat Visi, Misi &amp; Tabel Lengkap
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {statistik.rombel.map((r) => (
              <div
                key={r.kelas}
                className="rounded-xl border border-[var(--color-border)] bg-white p-4"
              >
                <p className="text-xs font-bold text-[var(--color-primary)]">
                  {r.kelas}
                </p>
                <p className="tabular-nums mt-1.5 font-serif text-2xl font-bold text-[var(--color-ink)]">
                  {r.total}
                </p>
                <p className="tabular-nums mt-1 text-xs text-[var(--color-ink-muted)]">
                  {r.lakiLaki} L · {r.perempuan} P
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 6: Portal Web Alumni & Tracer Lulusan */}
      <section
        id="alumni"
        className="scroll-mt-20 py-14 sm:py-20 lg:snap-start"
      >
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

      {/* Slide 7: Informasi PPDB & Kontak Sekolah */}
      <section
        id="ppdb"
        className="scroll-mt-20 border-t border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20 lg:snap-start"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md bg-[var(--color-accent-bg)] px-3 py-1 text-xs font-bold text-[var(--color-accent-text)]">
                {ppdb.status} · Tahun Ajaran {ppdb.tahunAjaran}
              </span>
              <h2 className="heading-section mt-3 font-bold text-[var(--color-ink)]">
                Penerimaan Peserta Didik Baru (PPDB)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                {ppdb.jadwal
                  ? ppdb.jadwal
                  : `Pendaftaran peserta didik baru ${sekolah.nama} dilayani langsung di kantor tata usaha sekolah pada jam kerja ${sekolah.jamLayanan}.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/ppdb"
                  className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-primary-dark)]"
                >
                  Lihat Syarat &amp; Alur PPDB
                </Link>
                {ppdb.linkFormulir ? (
                  <a
                    href={ppdb.linkFormulir}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center rounded-lg border border-[var(--color-border-control)] bg-white px-5 py-3 text-sm font-bold text-[var(--color-primary)] hover:bg-[#EDF2F8]"
                  >
                    Buka Formulir Online
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-6">
                <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                  Kontak Panitia &amp; Lokasi Sekolah
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-[var(--color-ink)]">
                      Telepon / WhatsApp
                    </dt>
                    <dd className="mt-0.5">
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
                    <dd className="mt-0.5 break-all">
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
                      Alamat
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[var(--color-ink-muted)]">
                      {sekolah.alamat}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
