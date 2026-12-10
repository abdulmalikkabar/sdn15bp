# Panduan Memasang Google Apps Script (GAS) ke SISFO SDN 15 Bunga Pasang

Skrip [`Code.gs`](./Code.gs) berfungsi sebagai jembatan API publik yang aman antara Spreadsheet SISFO dan website Next.js di Vercel. Data pribadi siswa dan guru (NIK, NISN, NIP, NUPTK, nomor HP pribadi, alamat rumah, data orang tua) tidak pernah dikirim oleh skrip ini.

## 1. Pasang Skrip di Google Spreadsheet SISFO

1. Buka Google Spreadsheet SISFO SDN 15 Bunga Pasang.
2. Klik menu **Ekstensi** > **Apps Script**.
3. Jika sudah ada file `Code.gs` untuk aplikasi lain (misalnya SISFO/Alumni), klik tanda `+` di sebelah kiri lalu pilih **Skrip** dan beri nama `WebSekolahAPI.gs`. Jika masih kosong, gunakan `Code.gs`.
4. Salin seluruh isi file `gas/Code.gs` ke dalam editor tersebut, lalu klik **Simpan** (Ctrl+S).

> Catatan: Jika Spreadsheet SISFO sudah punya fungsi `doGet(e)` di file lain untuk Web Alumni, Anda cukup membuat **Project Apps Script terpisah** (di [script.google.com](https://script.google.com)) lalu menempelkan `gas/Code.gs` di sana. Karena `SPREADSHEET_ID` sudah tertanam di `CONFIG`, proyek terpisah tetap bisa membaca Spreadsheet SISFO tanpa bentrok dengan `doGet` Web Alumni.

## 2. Inisialisasi Tab Tambahan `WEB_*`

1. Di editor Apps Script, pilih fungsi **`setupWebSheets`** pada dropdown bagian atas, lalu klik **Jalankan (Run)**.
2. Berikan izin akses Google Sheets saat diminta pertama kali.
3. Kembali ke Spreadsheet SISFO. Kini tersedia 5 tab baru tanpa mengubah satu pun tab SISFO asli:
   - **`WEB_Profil`**: Isi Visi, Misi (pisahkan tiap poin dengan baris baru), Sambutan Kepala Sekolah, Akreditasi, dan link Google Maps.
   - **`WEB_Foto_GTK`**: Nama 24 GTK sudah otomatis terisi dari `db_gtk`. Operator tinggal menempelkan link foto Google Drive di kolom `Foto_URL`.
   - **`WEB_Berita`**: Tambah berita/pengumuman sekolah. Set kolom `Status` menjadi `Publik` agar tampil di web.
   - **`WEB_Galeri`**: Tambah dokumentasi foto kegiatan. Set `Status` menjadi `Publik`.
   - **`WEB_PPDB`**: Isi jadwal, persyaratan, alur pendaftaran, dan link formulir PPDB.

## 3. Cara Mengisi Foto Guru di `WEB_Foto_GTK`

1. Unggah foto guru (disarankan rasio potret 3:4 atau 4:5) ke folder Google Drive sekolah.
2. Klik kanan file foto > **Bagikan** > ubah Akses Umum menjadi **Siapa saja yang memiliki link (Pelihat)**.
3. Salin link-nya (contoh: `https://drive.google.com/file/d/1AbCdEf.../view?usp=sharing`) lalu tempel langsung ke kolom `Foto_URL` di tab `WEB_Foto_GTK`.
4. Skrip GAS otomatis mengonversi link Google Drive tersebut menjadi URL gambar langsung (`lh3.googleusercontent.com`) yang cepat dimuat oleh browser.

## 4. Deploy sebagai Web App

1. Di editor Apps Script, klik **Terapkan (Deploy)** > **Deployment baru**.
2. Pilih jenis **Aplikasi Web**.
3. Atur:
   - **Jalankan sebagai**: Saya (akun pemilik/admin SISFO)
   - **Yang memiliki akses**: Siapa saja
4. Klik **Terapkan**, lalu salin **URL Aplikasi Web** (akhiran `/exec`).
5. Uji di browser dengan menambahkan `?action=all` di akhir URL. Anda akan melihat JSON resmi sekolah.

## 5. Hubungkan ke Vercel

1. Push proyek ini ke GitHub, lalu impor ke **Vercel**.
2. Di Vercel Project Settings > **Environment Variables**, tambahkan:
   - `GAS_WEBAPP_URL` = URL Aplikasi Web `/exec` dari langkah 4.
   - `NEXT_PUBLIC_ALUMNI_URL` = `https://script.google.com/macros/s/AKfycbxC1y7wvp4gf2F9QuCzlezNXHl1uKmAZp9HWVwiXg29G7-eS5jScQ96b4MCl6v41MHK/exec?page=alumni`
3. Klik **Redeploy**. Website otomatis menyinkronkan data dari SISFO setiap 10 menit (Next.js ISR `revalidate = 600`).
