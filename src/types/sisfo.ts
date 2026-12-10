export interface SekolahInfo {
  nama: string;
  npsn: string;
  jenjang: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  alamat: string;
  telepon: string;
  email: string;
  tahunAjaran: string;
  kepalaSekolah: string;
  jabatanKepalaSekolah: string;
  akreditasi: string;
  jamLayanan: string;
  logoUrl: string;
  heroFotoUrl: string;
  mapsUrl: string;
  alumniPortalUrl: string;
  visi: string;
  misi: string[];
  sambutanKepalaSekolah: string;
}

export interface RombelStat {
  kelas: string;
  total: number;
  lakiLaki: number;
  perempuan: number;
}

export interface TahunJumlah {
  tahun: string;
  jumlah: number;
}

export interface StatistikSiswa {
  totalSiswaAktif: number;
  lakiLaki: number;
  perempuan: number;
  jumlahRombel: number;
  rombel: RombelStat[];
  lulusanPerTahun: TahunJumlah[];
}

export type GtkKategori =
  | "Kepala Sekolah"
  | "Guru Kelas"
  | "Guru Mata Pelajaran"
  | "Tenaga Kependidikan";

export interface GtkItem {
  nama: string;
  status: string;
  kategori: GtkKategori;
  jabatan: string;
  mapel: string;
  tugasTambahan: string;
  pendidikan: string;
  fotoUrl: string;
  urutan: number;
}

export interface BeritaItem {
  id: string;
  tanggal: string;
  judul: string;
  kategori: string;
  ringkasan: string;
  isi: string;
  fotoUrl: string;
}

export interface GaleriItem {
  id: string;
  tanggal: string;
  judul: string;
  kategori: string;
  fotoUrl: string;
  keterangan: string;
}

export interface AlumniStatistik {
  totalTerdata: number;
  perTahun: TahunJumlah[];
  perJenjang: { jenjang: string; jumlah: number }[];
  sekolahTujuanTerbanyak: { sekolah: string; jumlah: number }[];
}

export interface PpdbInfo {
  status: string;
  tahunAjaran: string;
  jadwal: string;
  persyaratan: string[];
  alur: string[];
  kontakPanitia: string;
  linkFormulir: string;
}

export interface SisfoPayload {
  source: "live-gas" | "sisfo-baseline";
  generatedAt: string;
  warning?: string;
  sekolah: SekolahInfo;
  statistik: StatistikSiswa;
  gtk: GtkItem[];
  berita: BeritaItem[];
  galeri: GaleriItem[];
  alumni: AlumniStatistik;
  ppdb: PpdbInfo;
}
