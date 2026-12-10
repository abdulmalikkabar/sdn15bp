import Link from "next/link";
import type { SekolahInfo } from "@/types/sisfo";

export function SiteFooter({ sekolah }: { sekolah: SekolahInfo }) {
  const logoSrc = sekolah.logoUrl || "/tut-wuri.svg";

  return (
    <footer className="on-dark mt-16 border-t-4 border-[var(--color-accent)] bg-[var(--color-primary-dark)] text-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identitas Sekolah */}
          <div className="md:col-span-5">
            <div className="flex items-start gap-3.5">
              <img
                src={logoSrc}
                alt={`Logo ${sekolah.nama}`}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-serif text-lg font-bold text-white">
                  {sekolah.nama}
                </h2>
                <p className="mt-1 text-sm text-[#E2E8F0]">
                  NPSN {sekolah.npsn} · Tahun Ajaran {sekolah.tahunAjaran}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#E2E8F0]">
              {sekolah.alamat}
            </p>
            <p className="mt-3 text-sm text-[#E2E8F0]">
              Jam layanan tata usaha: {sekolah.jamLayanan}
            </p>
          </div>

          {/* Tautan Halaman */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-base font-bold text-white">
              Halaman Sekolah
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/profil"
                  className="inline-flex min-h-[36px] items-center text-[#E2E8F0] underline-offset-4 hover:text-white hover:underline"
                >
                  Profil &amp; Data Rombel
                </Link>
              </li>
              <li>
                <Link
                  href="/guru"
                  className="inline-flex min-h-[36px] items-center text-[#E2E8F0] underline-offset-4 hover:text-white hover:underline"
                >
                  Direktori Guru &amp; Tendik
                </Link>
              </li>
              <li>
                <Link
                  href="/berita"
                  className="inline-flex min-h-[36px] items-center text-[#E2E8F0] underline-offset-4 hover:text-white hover:underline"
                >
                  Berita &amp; Pengumuman
                </Link>
              </li>
              <li>
                <Link
                  href="/galeri"
                  className="inline-flex min-h-[36px] items-center text-[#E2E8F0] underline-offset-4 hover:text-white hover:underline"
                >
                  Galeri Kegiatan
                </Link>
              </li>
              <li>
                <Link
                  href="/ppdb"
                  className="inline-flex min-h-[36px] items-center text-[#E2E8F0] underline-offset-4 hover:text-white hover:underline"
                >
                  Informasi PPDB
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak & Portal Alumni */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-bold text-white">
              Kontak Resmi &amp; Alumni
            </h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="inline font-semibold text-white">Telepon: </dt>
                <dd className="inline">
                  <a
                    href={`tel:${sekolah.telepon}`}
                    className="text-[#E2E8F0] underline underline-offset-4 hover:text-white"
                  >
                    {sekolah.telepon}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-white">Email: </dt>
                <dd className="inline break-all">
                  <a
                    href={`mailto:${sekolah.email}`}
                    className="text-[#E2E8F0] underline underline-offset-4 hover:text-white"
                  >
                    {sekolah.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={sekolah.alumniPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[var(--color-primary-dark)] hover:brightness-95"
              >
                Portal Web Alumni
              </a>
              <Link
                href="/alumni"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0]/60 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Statistik Alumni
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-[#E2E8F0] sm:flex sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {sekolah.nama}. Data publik terhubung dengan SISFO Sekolah.
          </p>
          <p className="mt-2 sm:mt-0">
            Data pribadi siswa dan pegawai dijaga dan tidak dipublikasikan.
          </p>
        </div>
      </div>
    </footer>
  );
}
