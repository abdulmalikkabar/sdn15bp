export interface SlideshowPhoto {
  src: string;
  nama: string;
  peran: string;
}

/**
 * Pemetaan foto lokal dari folder public/foto/ ke nama GTK pada SISFO.
 * Jika operator sudah mengisi Foto_URL di tab WEB_Foto_GTK, foto dari sheet tetap diprioritaskan.
 */
const LOCAL_PHOTO_MATCHERS: { keyword: string; file: string; nama: string; peran: string }[] = [
  { keyword: "inni dahri", file: "Inni_.jpeg", nama: "Inni Dahri, S.Pd", peran: "Plt. Kepala Sekolah / Guru Kelas" },
  { keyword: "ade ermisza", file: "Ade_.jpeg", nama: "Ade Ermisza Fitri Malay, S.Pd", peran: "Guru Kelas" },
  { keyword: "asmarni", file: "Asmarni_.jpeg", nama: "Asmarni, S.Pd", peran: "Guru Kelas" },
  { keyword: "elfa syuryani", file: "Elfa_.jpeg", nama: "Elfa Syuryani, S.Pd.SD", peran: "Guru Kelas" },
  { keyword: "lisna mardaleni", file: "Lisna_dudu.jpeg", nama: "Lisna Mardaleni, S.Pd", peran: "Guru Kelas" },
  { keyword: "mentari rahmanda", file: "Tari.jpeg", nama: "Mentari Rahmanda, S.Pd", peran: "Guru Kelas" },
  { keyword: "nera afdayeni", file: "Nera1.jpeg", nama: "Nera Afdayeni, S.Pd", peran: "Guru Kelas" },
  { keyword: "nora puspita", file: "Nora.jpeg", nama: "Nora Puspita Sari, S.Pd", peran: "Guru Kelas · Bendahara BOS/BOP" },
  { keyword: "silvia febriani", file: "Silvi_.jpeg", nama: "Silvia Febriani, S.Pd.SD", peran: "Guru Kelas" },
  { keyword: "sitri ramadanis", file: "Sitri1.jpeg", nama: "Sitri Ramadanis, S.Pd", peran: "Guru Kelas" },
  { keyword: "yudia desi", file: "Desi1.jpeg", nama: "Yudia Desi Novianti, S.Pd", peran: "Guru Kelas" },
  { keyword: "yurnita", file: "Yurnita1.jpeg", nama: "Yurnita, S.Pd", peran: "Guru Kelas" },
  { keyword: "andriana", file: "Andriana.jpeg", nama: "Andriana, S.Pd.I", peran: "Guru PAI" },
  { keyword: "basneti", file: "Basneti_1.jpeg", nama: "Basneti, S.Pd", peran: "Guru PJOK" },
  { keyword: "delvi komala", file: "Delvi_.jpeg", nama: "Delvi Komala Sari, S.Pd.I", peran: "Guru PAI" },
  { keyword: "desti yeni", file: "Desti4pn.jpeg", nama: "Desti Yeni, S.Pd", peran: "Guru PJOK" },
  { keyword: "nana ardian", file: "nana_.jpeg", nama: "Nana Ardian D, S.Pd", peran: "Guru Bahasa Inggris" },
  { keyword: "abdul malik akbar", file: "AbdulMalikAkbar_Kopr.jpeg", nama: "Abdul Malik Akbar, S.Kom", peran: "Tenaga Administrasi Sekolah" },
  { keyword: "arizal", file: "Arizal.jpeg", nama: "Arizal", peran: "Pustakawan" },
  { keyword: "lindawati", file: "Lindawati1.jpeg", nama: "Lindawati", peran: "Penjaga Sekolah" },
  { keyword: "nurmatias", file: "Nurmatias.jpeg", nama: "Nurmatias", peran: "Pramu Taman" },
  { keyword: "selfi novita", file: "Selvi.jpeg", nama: "Selfi Novita Sari, S.Pd", peran: "Guru Mapel / Tenaga Sekolah" },
  { keyword: "syafriadi gunawan", file: "Syafriadi1.jpeg", nama: "Syafriadi Gunawan", peran: "Petugas Keamanan" },
];

export function getLocalGtkPhoto(nama: string): string {
  const lower = nama.toLowerCase();
  for (const item of LOCAL_PHOTO_MATCHERS) {
    if (lower.includes(item.keyword)) {
      return `/foto/${encodeURIComponent(item.file)}`;
    }
  }
  return "";
}

export const SLIDESHOW_PHOTOS: SlideshowPhoto[] = LOCAL_PHOTO_MATCHERS.map(
  (item) => ({
    src: `/foto/${encodeURIComponent(item.file)}`,
    nama: item.nama,
    peran: item.peran,
  })
);
