/**
 * ============================================================================
 * GOOGLE APPS SCRIPT - PUBLIC API BRIDGE SISFO SDN 15 BUNGA PASANG
 * ============================================================================
 * Cara pasang:
 * 1. Buka Spreadsheet SISFO SDN 15 Bunga Pasang.
 * 2. Klik menu Ekstensi -> Apps Script.
 * 3. Buat file script baru (atau paste di Code.gs), lalu simpan.
 * 4. Jalankan fungsi `setupWebSheets()` SEKALI saja dari editor Apps Script
 *    untuk membuat tab tambahan WEB_Profil, WEB_Foto_GTK, WEB_Berita,
 *    WEB_Galeri, dan WEB_PPDB secara otomatis tanpa mengubah tab SISFO asli.
 * 5. Klik Terapkan (Deploy) -> Deployment Baru -> Aplikasi Web:
 *    - Jalankan sebagai: Saya (Me)
 *    - Yang memiliki akses: Siapa saja (Anyone)
 * 6. Salin URL Web App (/exec) dan masukkan ke Environment Variable Vercel:
 *    GAS_WEBAPP_URL = https://script.google.com/macros/s/.../exec
 *
 * KEAMANAN & PRIVASI:
 * Script ini menerapkan WHITELIST kolom publik secara ketat.
 * Data pribadi (NIK, NISN, NIP, NUPTK, TTL, No HP pribadi, Alamat rumah,
 * data orang tua, nomor rekening) TIDAK PERNAH dibaca atau dikirim ke luar.
 * ============================================================================
 */

var CONFIG = {
  SPREADSHEET_ID: '16NY3q1oCk1yJv_AtCx_G5jQb2cJwlijg0XoWBEwHd7w',
  DEFAULT_ALUMNI_URL: 'https://script.google.com/macros/s/AKfycbxC1y7wvp4gf2F9QuCzlezNXHl1uKmAZp9HWVwiXg29G7-eS5jScQ96b4MCl6v41MHK/exec?page=alumni',
  CACHE_TTL_SECONDS: 60 // 1 menit cache di sisi GAS agar perubahan sheet cepat tampil
};

/**
 * Menambahkan menu bantu di Google Sheets agar operator mudah inisialisasi tab WEB_*
 */
function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('Website Sekolah')
      .addItem('Inisialisasi Tab WEB_* (Aman)', 'setupWebSheets')
      .addItem('Sinkronkan Daftar Nama ke WEB_Foto_GTK', 'syncFotoGtkNames')
      .addItem('Bersihkan Cache API Website', 'clearWebCache')
      .addToUi();
  } catch (e) {
    // Abaikan jika dijalankan di luar konteks UI Spreadsheet
  }
}

/**
 * Endpoint HTTP GET untuk Next.js (Vercel)
 * Contoh pemanggilan:
 * - ?action=all        (direkomendasikan: 1x request untuk seluruh halaman)
 * - ?action=sekolah
 * - ?action=statistik
 * - ?action=gtk
 * - ?action=berita
 * - ?action=galeri
 * - ?action=alumni
 * - ?action=ppdb
 */
function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};

    // Opsional: validasi token jika API_TOKEN diset di Script Properties
    var requiredToken = PropertiesService.getScriptProperties().getProperty('API_TOKEN');
    if (requiredToken && params.token !== requiredToken) {
      return jsonResponse({ ok: false, error: 'Unauthorized' });
    }

    var action = (params.action || 'all').toLowerCase();
    var nocache = params.nocache === '1';
    var cache = CacheService.getScriptCache();
    var cacheKey = 'web_sdn15_' + action;

    if (!nocache) {
      var cached = cache.get(cacheKey);
      if (cached) {
        return ContentService
          .createTextOutput(cached)
          .setMimeType(ContentService.MimeType.JSON);
      }
    }

    var ss = getSpreadsheet_();
    var payload;

    switch (action) {
      case 'sekolah':
        payload = { ok: true, data: getSekolahData_(ss) };
        break;
      case 'statistik':
        payload = { ok: true, data: getStatistikSiswa_(ss) };
        break;
      case 'gtk':
        payload = { ok: true, data: getGtkData_(ss) };
        break;
      case 'berita':
        payload = { ok: true, data: getBeritaData_(ss) };
        break;
      case 'galeri':
        payload = { ok: true, data: getGaleriData_(ss) };
        break;
      case 'alumni':
        payload = { ok: true, data: getAlumniStatistik_(ss) };
        break;
      case 'ppdb':
        payload = { ok: true, data: getPpdbData_(ss) };
        break;
      case 'all':
      default:
        payload = {
          ok: true,
          generatedAt: new Date().toISOString(),
          data: {
            sekolah: getSekolahData_(ss),
            statistik: getStatistikSiswa_(ss),
            gtk: getGtkData_(ss),
            berita: getBeritaData_(ss),
            galeri: getGaleriData_(ss),
            alumni: getAlumniStatistik_(ss),
            ppdb: getPpdbData_(ss)
          }
        };
        break;
    }

    var serialized = JSON.stringify(payload);
    // CacheService batas 100KB per key
    if (serialized.length < 95000) {
      cache.put(cacheKey, serialized, CONFIG.CACHE_TTL_SECONDS);
    }

    return ContentService
      .createTextOutput(serialized)
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: 'Gagal memuat data SISFO',
      detail: String(err && err.message ? err.message : err)
    });
  }
}

function clearWebCache() {
  var cache = CacheService.getScriptCache();
  cache.removeAll([
    'web_sdn15_all',
    'web_sdn15_sekolah',
    'web_sdn15_statistik',
    'web_sdn15_gtk',
    'web_sdn15_berita',
    'web_sdn15_galeri',
    'web_sdn15_alumni',
    'web_sdn15_ppdb'
  ]);
}

function getSpreadsheet_() {
  try {
    var active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
  } catch (e) {}
  return SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Mengonversi tautan Google Drive menjadi URL gambar langsung yang stabil di tag <img>.
 * Pastikan file di Google Drive diset: "Siapa saja yang memiliki link -> Pelihat (Viewer)".
 */
function normalizeDriveImageUrl_(rawUrl) {
  var url = String(rawUrl || '').trim();
  if (!url) return '';

  // Format: https://drive.google.com/file/d/FILE_ID/view...
  var matchFile = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (matchFile && matchFile[1]) {
    return 'https://lh3.googleusercontent.com/d/' + matchFile[1] + '=w800';
  }

  // Format: https://drive.google.com/open?id=FILE_ID atau uc?id=FILE_ID
  var matchQuery = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (url.indexOf('drive.google.com') !== -1 && matchQuery && matchQuery[1]) {
    return 'https://lh3.googleusercontent.com/d/' + matchQuery[1] + '=w800';
  }

  return url;
}

function normalizeKey_(k) {
  return String(k || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
}

function readKeyValueSheet_(ss, sheetName) {
  var sheet = ss.getSheetByName(sheetName);
  var map = {};
  if (!sheet) return map;
  var values = sheet.getDataRange().getDisplayValues();
  for (var i = 0; i < values.length; i++) {
    var key = String(values[i][0] || '').trim();
    var val = String(values[i][1] || '').trim();
    var norm = normalizeKey_(key);
    if (key && norm !== 'kunci' && norm !== 'key') {
      map[key] = val;
      map[norm] = val;
    }
  }
  return map;
}

function findHeaderIndex_(headers, aliases) {
  for (var a = 0; a < aliases.length; a++) {
    var target = normalizeKey_(aliases[a]);
    for (var i = 0; i < headers.length; i++) {
      if (normalizeKey_(headers[i]) === target) return i;
    }
  }
  return -1;
}

/**
 * 1. Identitas Sekolah (Data_Sekolah + WEB_Profil)
 * NIP Kepala Sekolah tidak pernah dikirim ke publik.
 */
function getSekolahData_(ss) {
  var ds = readKeyValueSheet_(ss, 'Data_Sekolah');
  var wp = readKeyValueSheet_(ss, 'WEB_Profil');

  return {
    nama: wp['nama_resmi'] || ds['nama_sekolah'] || 'SDN 15 Bunga Pasang',
    npsn: wp['npsn'] || '10302160',
    jenjang: 'Sekolah Dasar Negeri',
    kecamatan: ds['kecamatan'] || 'IV Jurai',
    kabupaten: wp['kabupaten'] || 'Pesisir Selatan',
    provinsi: wp['provinsi'] || 'Sumatera Barat',
    alamat: wp['alamat'] || 'Bunga Pasang, Kenagarian Bungo Pasang Salido, Kec. IV Jurai, Kab. Pesisir Selatan, Prov. Sumatera Barat 25651',
    telepon: wp['telepon'] || '081378950309',
    email: wp['email'] || 'uptsdn15bungapasang@gmail.com',
    tahunAjaran: wp['tahun_ajaran'] || '2026/2027',
    kepalaSekolah: wp['kepala_sekolah'] || 'Inni Dahri, S.Pd',
    jabatanKepalaSekolah: wp['jabatan_kepala_sekolah'] || 'Plt. Kepala Sekolah',
    akreditasi: wp['akreditasi'] || '',
    jamLayanan: wp['jam_layanan'] || 'Senin - Sabtu, 07.30 - 13.00 WIB',
    logoUrl: normalizeDriveImageUrl_(wp['logo_url'] || ''),
    heroFotoUrl: normalizeDriveImageUrl_(wp['hero_foto_url'] || ''),
    mapsUrl: wp['google_maps_url'] || '',
    alumniPortalUrl: wp['url_web_alumni'] || CONFIG.DEFAULT_ALUMNI_URL,
    visi: wp['visi'] || '',
    misi: wp['misi']
      ? wp['misi'].split(/\r?\n/).map(function (s) { return s.replace(/^[-•*\d.)\s]+/, '').trim(); }).filter(Boolean)
      : [],
    sambutanKepalaSekolah: wp['sambutan_kepala_sekolah'] || wp['sambutan'] || ''
  };
}

/**
 * 2. Statistik Agregat Siswa (Data_Siswa, fallback otomatis ke db_siswa)
 * HANYA mengembalikan jumlah agregat per rombel & jenis kelamin. Tidak ada data individu.
 */
function getStatistikSiswa_(ss) {
  var result = readStatistikFromSheet_(ss.getSheetByName('Data_Siswa'), true);
  if (result.totalSiswaAktif === 0) {
    var fallback = readStatistikFromSheet_(ss.getSheetByName('db_siswa'), false);
    if (fallback.totalSiswaAktif > 0) {
      fallback.lulusanPerTahun = result.lulusanPerTahun.length > 0 ? result.lulusanPerTahun : fallback.lulusanPerTahun;
      return fallback;
    }
  }
  return result;
}

function readStatistikFromSheet_(sheet, requireAktifStatus) {
  if (!sheet) {
    return { totalSiswaAktif: 0, lakiLaki: 0, perempuan: 0, jumlahRombel: 0, rombel: [], lulusanPerTahun: [] };
  }

  var values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) {
    return { totalSiswaAktif: 0, lakiLaki: 0, perempuan: 0, jumlahRombel: 0, rombel: [], lulusanPerTahun: [] };
  }

  // Cari baris header dalam 6 baris pertama (mendukung Data_Siswa baris 1 dan db_siswa baris 4)
  var headerRowIdx = 0;
  for (var r = 0; r < Math.min(6, values.length); r++) {
    var testIdxKelas = findHeaderIndex_(values[r], ['kelas', 'rombel', 'rombel_saat_ini', 'tingkat']);
    var testIdxJk = findHeaderIndex_(values[r], ['jenis_kelamin', 'jk', 'l/p']);
    if (testIdxKelas >= 0 || testIdxJk >= 0) {
      headerRowIdx = r;
      break;
    }
  }

  var headers = values[headerRowIdx];
  var idxStatus = findHeaderIndex_(headers, ['status', 'status_siswa']);
  var idxKelas = findHeaderIndex_(headers, ['kelas', 'rombel', 'rombel_saat_ini']);
  var idxJk = findHeaderIndex_(headers, ['jenis_kelamin', 'jk', 'l/p']);
  var idxNama = findHeaderIndex_(headers, ['nama_lengkap', 'nama', 'nama_siswa', 'nama_peserta_didik']);
  var idxTahunLulus = findHeaderIndex_(headers, ['tahun_lulus']);

  var total = 0;
  var totalL = 0;
  var totalP = 0;
  var rombelMap = {};
  var lulusMap = {};

  for (var i = headerRowIdx + 1; i < values.length; i++) {
    var row = values[i];
    var nama = idxNama >= 0 ? String(row[idxNama] || '').trim() : '';
    var kelas = idxKelas >= 0 ? String(row[idxKelas] || '').trim() : '';
    var jk = idxJk >= 0 ? String(row[idxJk] || '').trim().toUpperCase() : '';
    var status = idxStatus >= 0 ? String(row[idxStatus] || '').trim().toLowerCase() : '';

    if (!nama && !kelas && !jk) continue;

    var isAktif = requireAktifStatus
      ? (status === 'aktif' || (!status && kelas && !/lulus|keluar|mutasi/.test(status)))
      : (!status || status === 'aktif');

    if (isAktif && kelas) {
      total++;
      if (jk.indexOf('L') === 0) totalL++;
      else if (jk.indexOf('P') === 0) totalP++;

      if (!rombelMap[kelas]) {
        rombelMap[kelas] = { kelas: kelas, total: 0, lakiLaki: 0, perempuan: 0 };
      }
      rombelMap[kelas].total++;
      if (jk.indexOf('L') === 0) rombelMap[kelas].lakiLaki++;
      else if (jk.indexOf('P') === 0) rombelMap[kelas].perempuan++;
    } else if (status === 'lulus' && idxTahunLulus >= 0) {
      var th = String(row[idxTahunLulus] || '').replace(/\.0$/, '').trim();
      if (th) {
        lulusMap[th] = (lulusMap[th] || 0) + 1;
      }
    }
  }

  var rombelList = Object.keys(rombelMap).sort().map(function (k) { return rombelMap[k]; });
  var lulusList = Object.keys(lulusMap).sort().reverse().map(function (th) {
    return { tahun: th, jumlah: lulusMap[th] };
  });

  return {
    totalSiswaAktif: total,
    lakiLaki: totalL,
    perempuan: totalP,
    jumlahRombel: rombelList.length,
    rombel: rombelList,
    lulusanPerTahun: lulusList
  };
}

/**
 * 3. Daftar Guru & Tenaga Kependidikan (db_gtk + WEB_Foto_GTK)
 * WHITELIST: hanya nama, jenis kelamin, status GTK, jabatan, mapel, tugas tambahan, pendidikan, foto publik.
 * NIK, NIP, NUPTK, TTL, No HP, Alamat, Email, Rekening TIDAK dibaca.
 */
function getGtkData_(ss) {
  var sheet = ss.getSheetByName('db_gtk');
  if (!sheet) return [];

  // Baca peta foto dari WEB_Foto_GTK jika ada
  var fotoMap = {};
  var fotoSheet = ss.getSheetByName('WEB_Foto_GTK');
  if (fotoSheet) {
    var fValues = fotoSheet.getDataRange().getDisplayValues();
    for (var f = 1; f < fValues.length; f++) {
      var fNama = String(fValues[f][0] || '').trim().toLowerCase();
      if (!fNama) continue;
      fotoMap[fNama] = {
        fotoUrl: normalizeDriveImageUrl_(fValues[f][1] || ''),
        urutan: parseInt(fValues[f][2], 10) || 999,
        tampilkan: String(fValues[f][3] || 'Ya').trim().toLowerCase() !== 'tidak'
      };
    }
  }

  var values = sheet.getDataRange().getDisplayValues();
  var list = [];

  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var nama = String(row[1] || '').trim(); // Kolom B
    if (!nama) continue;

    var key = nama.toLowerCase();
    var fotoInfo = fotoMap[key] || { fotoUrl: '', urutan: 999, tampilkan: true };
    if (!fotoInfo.tampilkan) continue;

    var status = String(row[8] || '').trim();       // Kolom I: GURU / TENDIK
    var jabatan = String(row[10] || '').trim();     // Kolom K
    var mapel = String(row[12] || '').trim();       // Kolom M
    var tugasTambahan = String(row[13] || '').trim(); // Kolom N
    var pendidikan = String(row[20] || '').trim();  // Kolom U

    var kategori = 'Guru Kelas';
    var upperStatus = status.toUpperCase();
    var upperJabatan = jabatan.toUpperCase();
    if (upperJabatan.indexOf('KEPALA SEKOLAH') !== -1) {
      kategori = 'Kepala Sekolah';
    } else if (upperStatus === 'TENDIK') {
      kategori = 'Tenaga Kependidikan';
    } else if (upperJabatan.indexOf('MAPEL') !== -1 || upperJabatan.indexOf('PJOK') !== -1) {
      kategori = 'Guru Mata Pelajaran';
    }

    list.push({
      nama: nama,
      status: status || 'GURU',
      kategori: kategori,
      jabatan: jabatan || '-',
      mapel: (mapel && mapel !== '-') ? mapel : '',
      tugasTambahan: (tugasTambahan && tugasTambahan !== '-') ? tugasTambahan : '',
      pendidikan: pendidikan || '',
      fotoUrl: fotoInfo.fotoUrl,
      urutan: kategori === 'Kepala Sekolah' ? 0 : fotoInfo.urutan
    });
  }

  list.sort(function (a, b) {
    if (a.urutan !== b.urutan) return a.urutan - b.urutan;
    return a.nama.localeCompare(b.nama);
  });

  return list;
}

/**
 * 4. Berita & Pengumuman (WEB_Berita)
 */
function getBeritaData_(ss) {
  var sheet = ss.getSheetByName('WEB_Berita');
  if (!sheet) return [];
  var values = sheet.getDataRange().getDisplayValues();
  var items = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var judul = String(row[2] || '').trim();
    var status = String(row[7] || '').trim().toLowerCase();
    if (!judul || (status && status !== 'publik' && status !== 'terbit')) continue;
    items.push({
      id: String(row[0] || ('berita-' + i)).trim(),
      tanggal: String(row[1] || '').trim(),
      judul: judul,
      kategori: String(row[3] || 'Pengumuman').trim(),
      ringkasan: String(row[4] || '').trim(),
      isi: String(row[5] || '').trim(),
      fotoUrl: normalizeDriveImageUrl_(row[6] || '')
    });
  }
  return items;
}

/**
 * 5. Galeri Kegiatan (WEB_Galeri)
 */
function getGaleriData_(ss) {
  var sheet = ss.getSheetByName('WEB_Galeri');
  if (!sheet) return [];
  var values = sheet.getDataRange().getDisplayValues();
  var items = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var judul = String(row[2] || '').trim();
    var fotoUrl = normalizeDriveImageUrl_(row[4] || '');
    var status = String(row[6] || '').trim().toLowerCase();
    if (!judul || !fotoUrl || (status && status !== 'publik' && status !== 'terbit')) continue;
    items.push({
      id: String(row[0] || ('galeri-' + i)).trim(),
      tanggal: String(row[1] || '').trim(),
      judul: judul,
      kategori: String(row[3] || 'Kegiatan Sekolah').trim(),
      fotoUrl: fotoUrl,
      keterangan: String(row[5] || '').trim()
    });
  }
  return items;
}

/**
 * 6. Statistik Agregat Alumni (Data_Alumni)
 * HANYA agregat (tanpa NISN, nama individu, nomor WA, atau alamat rumah).
 */
function getAlumniStatistik_(ss) {
  var sheet = ss.getSheetByName('Data_Alumni');
  if (!sheet) {
    return { totalTerdata: 0, perTahun: [], perJenjang: [], sekolahTujuanTerbanyak: [] };
  }

  var values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) {
    return { totalTerdata: 0, perTahun: [], perJenjang: [], sekolahTujuanTerbanyak: [] };
  }

  var headers = values[0];
  var idxNama = findHeaderIndex_(headers, ['nama_lengkap', 'nama']);
  var idxTahun = findHeaderIndex_(headers, ['tahun_lulus']);
  var idxStatus = findHeaderIndex_(headers, ['status_pendidikan']);
  var idxSekolah = findHeaderIndex_(headers, ['nama_sekolah_tujuan', 'sekolah_tujuan']);

  var total = 0;
  var tahunMap = {};
  var statusMap = {};
  var sekolahMap = {};

  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var nama = idxNama >= 0 ? String(row[idxNama] || '').trim() : '';
    if (!nama) continue;
    total++;

    var th = idxTahun >= 0 ? String(row[idxTahun] || '').trim() : 'Lainnya';
    if (!th) th = 'Lainnya';
    tahunMap[th] = (tahunMap[th] || 0) + 1;

    var st = idxStatus >= 0 ? String(row[idxStatus] || '').trim() : 'Lainnya';
    if (!st) st = 'Lainnya';
    statusMap[st] = (statusMap[st] || 0) + 1;

    var rawSk = idxSekolah >= 0 ? String(row[idxSekolah] || '').trim() : '';
    if (rawSk) {
      var cleanSk = normalizeSchoolName_(rawSk);
      sekolahMap[cleanSk] = (sekolahMap[cleanSk] || 0) + 1;
    }
  }

  return {
    totalTerdata: total,
    perTahun: Object.keys(tahunMap).sort().reverse().map(function (k) {
      return { tahun: k, jumlah: tahunMap[k] };
    }),
    perJenjang: Object.keys(statusMap).map(function (k) {
      return { jenjang: k, jumlah: statusMap[k] };
    }).sort(function (a, b) { return b.jumlah - a.jumlah; }),
    sekolahTujuanTerbanyak: Object.keys(sekolahMap).map(function (k) {
      return { sekolah: k, jumlah: sekolahMap[k] };
    }).sort(function (a, b) { return b.jumlah - a.jumlah; }).slice(0, 8)
  };
}

function normalizeSchoolName_(name) {
  var s = String(name || '').trim().replace(/\s+/g, ' ');
  var lower = s.toLowerCase();
  if (/smp\s*(n|negeri|negri)?\s*1\s*(negeri\s*)?painan/.test(lower)) return 'SMPN 1 Painan';
  if (/smp\s*(n|negeri|negri)?\s*2\s*painan/.test(lower)) return 'SMPN 2 Painan';
  if (/smp\s*(n|negeri|negri)?\s*3\s*painan/.test(lower)) return 'SMPN 3 Painan';
  if (/smp\s*(n|negeri|negri)?\s*4\s*painan/.test(lower)) return 'SMPN 4 Painan';
  if (/mts\s*n\s*1\s*pesisir\s*selatan/.test(lower)) return 'MTsN 1 Pesisir Selatan';
  if (/mts\s*n\s*salido/.test(lower)) return 'MTsN Salido';
  return s;
}

/**
 * 7. Informasi PPDB (WEB_PPDB)
 */
function getPpdbData_(ss) {
  var p = readKeyValueSheet_(ss, 'WEB_PPDB');
  return {
    status: p['status'] || 'Informasi PPDB',
    tahunAjaran: p['tahun_ajaran'] || '2026/2027',
    jadwal: p['jadwal'] || '',
    persyaratan: p['persyaratan']
      ? p['persyaratan'].split(/\r?\n/).map(function (s) { return s.replace(/^[-•*\d.)\s]+/, '').trim(); }).filter(Boolean)
      : [],
    alur: p['alur']
      ? p['alur'].split(/\r?\n/).map(function (s) { return s.replace(/^[-•*\d.)\s]+/, '').trim(); }).filter(Boolean)
      : [],
    kontakPanitia: p['kontak_panitia'] || '081378950309',
    linkFormulir: p['link_formulir'] || ''
  };
}

/**
 * ============================================================================
 * INISIALISASI AMAN TAB WEB_* (TIDAK MENGUBAH TAB SISFO ASLI)
 * ============================================================================
 */
function setupWebSheets() {
  var ss = getSpreadsheet_();

  // 1. WEB_Profil
  if (!ss.getSheetByName('WEB_Profil')) {
    var sProfil = ss.insertSheet('WEB_Profil');
    sProfil.getRange(1, 1, 16, 2).setValues([
      ['Kunci', 'Nilai'],
      ['Nama_Resmi', 'SDN 15 Bunga Pasang'],
      ['NPSN', '10302160'],
      ['Kabupaten', 'Pesisir Selatan'],
      ['Provinsi', 'Sumatera Barat'],
      ['Alamat', 'Bunga Pasang, Kenagarian Bungo Pasang Salido, Kec. IV Jurai, Kab. Pesisir Selatan, Prov. Sumatera Barat 25651'],
      ['Telepon', '081378950309'],
      ['Email', 'uptsdn15bungapasang@gmail.com'],
      ['Tahun_Ajaran', '2026/2027'],
      ['Kepala_Sekolah', 'Inni Dahri, S.Pd'],
      ['Jabatan_Kepala_Sekolah', 'Plt. Kepala Sekolah'],
      ['Akreditasi', ''],
      ['Jam_Layanan', 'Senin - Sabtu, 07.30 - 13.00 WIB'],
      ['URL_Web_Alumni', CONFIG.DEFAULT_ALUMNI_URL],
      ['Visi', ''],
      ['Misi', '']
    ]);
    sProfil.appendRow(['Sambutan_Kepala_Sekolah', '']);
    sProfil.appendRow(['Logo_URL', '']);
    sProfil.appendRow(['Hero_Foto_URL', '']);
    sProfil.appendRow(['Google_Maps_URL', '']);
    sProfil.getRange('A1:B1').setFontWeight('bold');
  }

  // 2. WEB_Foto_GTK
  if (!ss.getSheetByName('WEB_Foto_GTK')) {
    var sFoto = ss.insertSheet('WEB_Foto_GTK');
    sFoto.getRange(1, 1, 1, 4).setValues([['Nama_GTK', 'Foto_URL', 'Urutan', 'Tampilkan']]);
    sFoto.getRange('A1:D1').setFontWeight('bold');
  }
  syncFotoGtkNames();

  // 3. WEB_Berita
  if (!ss.getSheetByName('WEB_Berita')) {
    var sBerita = ss.insertSheet('WEB_Berita');
    sBerita.getRange(1, 1, 1, 8).setValues([
      ['ID', 'Tanggal', 'Judul', 'Kategori', 'Ringkasan', 'Isi', 'Foto_URL', 'Status']
    ]);
    sBerita.getRange('A1:H1').setFontWeight('bold');
  }

  // 4. WEB_Galeri
  if (!ss.getSheetByName('WEB_Galeri')) {
    var sGaleri = ss.insertSheet('WEB_Galeri');
    sGaleri.getRange(1, 1, 1, 7).setValues([
      ['ID', 'Tanggal', 'Judul', 'Kategori', 'Foto_URL', 'Keterangan', 'Status']
    ]);
    sGaleri.getRange('A1:G1').setFontWeight('bold');
  }

  // 5. WEB_PPDB
  if (!ss.getSheetByName('WEB_PPDB')) {
    var sPpdb = ss.insertSheet('WEB_PPDB');
    sPpdb.getRange(1, 1, 8, 2).setValues([
      ['Kunci', 'Nilai'],
      ['Status', 'Informasi PPDB'],
      ['Tahun_Ajaran', '2026/2027'],
      ['Jadwal', ''],
      ['Persyaratan', ''],
      ['Alur', ''],
      ['Kontak_Panitia', '081378950309'],
      ['Link_Formulir', '']
    ]);
    sPpdb.getRange('A1:B1').setFontWeight('bold');
  }

  clearWebCache();
}

/**
 * Menyalin nama-nama GTK dari db_gtk ke WEB_Foto_GTK jika belum ada,
 * sehingga operator tinggal menempelkan link foto Google Drive di kolom B.
 */
function syncFotoGtkNames() {
  var ss = getSpreadsheet_();
  var dbGtk = ss.getSheetByName('db_gtk');
  var sFoto = ss.getSheetByName('WEB_Foto_GTK');
  if (!dbGtk || !sFoto) return;

  var existing = {};
  var fValues = sFoto.getDataRange().getDisplayValues();
  for (var i = 1; i < fValues.length; i++) {
    var n = String(fValues[i][0] || '').trim().toLowerCase();
    if (n) existing[n] = true;
  }

  var gtkValues = dbGtk.getDataRange().getDisplayValues();
  var toAdd = [];
  var order = fValues.length;
  for (var j = 1; j < gtkValues.length; j++) {
    var nama = String(gtkValues[j][1] || '').trim();
    if (nama && !existing[nama.toLowerCase()]) {
      toAdd.push([nama, '', order++, 'Ya']);
    }
  }

  if (toAdd.length > 0) {
    sFoto.getRange(sFoto.getLastRow() + 1, 1, toAdd.length, 4).setValues(toAdd);
  }
}
