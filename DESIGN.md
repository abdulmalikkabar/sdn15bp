# DESIGN.md - Portal Resmi SDN 15 Bunga Pasang

## Design Read

Audience: orang tua murid, calon peserta didik baru, alumni, guru, dan masyarakat di Kenagarian Bungo Pasang Salido, Kec. IV Jurai, Kab. Pesisir Selatan, Sumatera Barat.
Domain: lembaga pendidikan dasar negeri (SDN 15 Bunga Pasang, NPSN 10302160).
Tone: resmi, cerah, tenang, mudah dibaca di ponsel oleh orang tua, dan terbuka terhadap data sekolah yang dapat diverifikasi.

Dials: `ENERGY 2 / RHYTHM 3 / MOTION 2`

## Palet Warna (Resmi & Cerah Tut Wuri)

Dibatasi 2 warna inti + 1 aksen + netral dasar (R-29). Seluruh pasangan teks dan komponen interaktif telah diverifikasi dengan `contrast-check.py` (WCAG AA 4.5:1 teks normal, 3:1 teks besar & batas kontrol):

| Token | Hex | Peran | Rasio Kontras Terverifikasi |
|---|---|---|---|
| `--color-bg` | `#FFFFFF` | Latar utama halaman | Basis |
| `--color-surface` | `#F6F8FB` | Latar bagian selang-seling & kartu info | Basis sekunder |
| `--color-ink` | `#142136` | Teks utama (biru tua arang) | 16.15:1 di `#FFFFFF`, 15.18:1 di `#F6F8FB` |
| `--color-ink-muted` | `#475569` | Teks pendukung, keterangan, label | 7.58:1 di `#FFFFFF`, 7.12:1 di `#F6F8FB` |
| `--color-primary` | `#143A6B` | Biru Dongker Tut Wuri (judul penting, tombol utama, navigasi aktif) | 11.37:1 teks putih di atasnya |
| `--color-primary-dark` | `#0E2A4F` | Hover tombol utama, footer resmi, header aksen | 14.36:1 teks putih di atasnya |
| `--color-accent` | `#F2B705` | Kuning Emas Tut Wuri (hanya untuk CTA sorotan / fokus penting dengan teks `#0E2A4F`) | 7.90:1 teks `#0E2A4F` di atasnya |
| `--color-accent-text` | `#855800` | Teks penanda di atas latar kuning lembut `#FFF9E6` | 5.88:1 |
| `--color-border` | `#CBD5E1` | Garis pemisah struktural halus | Dekoratif/struktural |
| `--color-border-control` | `#64748B` | Batas input, select, dan tombol sekunder | 4.76:1 di `#FFFFFF` (melampaui 3:1 non-text) |

Aturan aksen: `#F2B705` hanya dipakai pada momen kunci (garis aksen identitas resmi pada header/hero, cincin fokus di area gelap, dan penanda aksi penting). Tidak dipakai di setiap kartu atau ikon.

## Tipografi

Alasan pemilihan (R-06): menghindari font bawaan AI (Inter/Geist/Space Grotesk). Kombinasi ini dipilih agar dokumen sekolah terasa resmi sekaligus hangat untuk orang tua:
- **Heading & Judul Bagian**: `Source Serif 4` (Google Fonts) untuk wibawa institusi pendidikan dan keterbacaan tajuk yang tenang.
- **Teks Isi, Tabel, Navigasi, Kontrol**: `Plus Jakarta Sans` (Google Fonts) karena memiliki karakter huruf Indonesia yang bersih, angka tabular (`font-variant-numeric: tabular-nums`) yang rapi untuk data siswa/rombel, dan sangat jelas di layar ponsel kecil.
- **Skala Fluida**: menggunakan `clamp()` pada tajuk utama agar tidak kebesaran di ponsel dan tetap proporsional di desktop.

## Hierarki Radius, Elevasi, dan Spasi

- **Radius (R-11)**:
  - Tombol & input: `8px` (`rounded-lg`) agar terasa tegas dan mudah ditekan.
  - Kartu konten & tabel: `12px` (`rounded-xl`).
  - Lencana status fungsional (misal status PPDB / kategori GTK): `6px` (`rounded-md`), bukan pil penuh di semua elemen.
- **Bayangan / Elevasi (R-12)**: sebagian besar kartu duduk rata (`border` halus). Elevasi bayangan dipakai secara terukur pada tiga titik kunci: pita statistik SISFO yang menjembatani hero biru dongker ke konten putih, bingkai slideshow hero, serta dialog modal (`<dialog>`).
- **Glass & Glow (R-10, R-13)**: 0 glow, 0 glassmorphism pada kartu konten. Permukaan padat agar kontras tetap tinggi di luar ruangan pada layar ponsel.
- **Ritme Tata Letak (`RHYTHM 3`)**: variasi komposisi editorial yang tegas antar bagian: hero biru dongker gelap dua kolom dengan panggung slideshow otomatis, jembatan statistik SISFO melayang, sambutan kepala sekolah lengkap dengan foto potret resmi, slide geser horizontal (`scroll-snap`) seluruh guru & tendik, tata letak asimetris berita & layanan cepat, serta blok tracer alumni dengan batang progres.
- **Gerakan (`MOTION 2`)**: transisi crossfade slideshow otomatis (4,5 detik dengan tombol Jeda/Putar sesuai WCAG 2.2.2), geser mulus horizontal (`scroll-snap`) pada slide guru, serta hover lift halus 150ms pada kartu interaktif. Seluruh gerakan non-esensial dimatikan otomatis pada `@media (prefers-reduced-motion: reduce)`.

## Identitas & Batas Data

- **Logo sementara**: Lambang Tut Wuri Handayani (`public/tut-wuri.svg`), mudah diganti lewat `WEB_Profil` (`Logo_URL`) di Google Sheets.
- **Privasi SISFO**: hanya data publik yang boleh tampil (identitas sekolah, agregat jumlah siswa & rombel, nama + jabatan + mapel + foto publik GTK, statistik agregat alumni, serta isi tab `WEB_*`). NIK, NISN, NIP, NUPTK, nomor HP pribadi, alamat rumah, dan data orang tua tidak pernah dikirim ke browser.
- **Kejujuran Konten (R-17, R-18, R-27, R-38)**: seluruh angka statistik (229 siswa, 12 rombel, 24 GTK, 13 data tracer alumni) berasal langsung dari file SISFO SDN 15 Bunga Pasang. Bagian yang belum diisi di sheet `WEB_*` (berita, galeri, visi/misi detail) menampilkan status kosong yang jujur disertai petunjuk pengisian oleh operator sekolah.
