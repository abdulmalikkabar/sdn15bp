# Portal Resmi UPT SDN 15 Bunga Pasang

Website resmi **UPT SDN 15 Bunga Pasang** (NPSN `10302160`, Kecamatan IV Jurai, Kabupaten Pesisir Selatan, Sumatera Barat) yang dibangun dengan **Next.js (App Router)** untuk deployment di **Vercel** dan terhubung ke database **SISFO Google Spreadsheet** melalui **Google Apps Script (GAS)**.

## Arsitektur

1. **Google Spreadsheet SISFO** sebagai pusat data sekolah (`Data_Sekolah`, `db_gtk`, `Data_Siswa`, `Data_Alumni`) ditambah 5 tab konten publik non-destruktif (`WEB_Profil`, `WEB_Foto_GTK`, `WEB_Berita`, `WEB_Galeri`, `WEB_PPDB`).
2. **Google Apps Script (`gas/Code.gs`)** sebagai API publik yang hanya mengirim data aman (tanpa NIK, NISN, NIP, NUPTK, nomor HP pribadi, alamat rumah, atau data orang tua) serta mengonversi tautan foto Google Drive secara otomatis.
3. **Next.js di Vercel** mengambil JSON dari GAS di sisi server dengan ISR (`revalidate = 600` detik) sehingga halaman selalu cepat dan tidak membebani kuota GAS.
4. **Integrasi Web Alumni** terhubung langsung ke aplikasi Apps Script Alumni sekolah.

## Menjalankan Secara Lokal

```powershell
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Variabel Lingkungan (`.env.local` & Vercel)

Salin `.env.example` menjadi `.env.local`, lalu isi `GAS_WEBAPP_URL` setelah menjalankan panduan di [`gas/PANDUAN_GAS.md`](./gas/PANDUAN_GAS.md). Jika `GAS_WEBAPP_URL` belum diisi, website otomatis menampilkan data dasar SISFO yang aman.
