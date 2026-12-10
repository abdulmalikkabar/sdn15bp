import { SISFO_BASELINE } from "@/lib/sisfo-fallback";
import type { SisfoPayload } from "@/types/sisfo";

export async function getSisfoData(): Promise<SisfoPayload> {
  const gasUrl = process.env.GAS_WEBAPP_URL?.trim();

  if (!gasUrl) {
    return SISFO_BASELINE;
  }

  try {
    const endpoint = new URL(gasUrl);
    endpoint.searchParams.set("action", "all");

    const token = process.env.GAS_API_TOKEN?.trim();
    if (token) {
      endpoint.searchParams.set("token", token);
    }

    const res = await fetch(endpoint.toString(), {
      next: { revalidate: 600 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return {
        ...SISFO_BASELINE,
        warning: `Koneksi ke layanan SISFO mengembalikan status ${res.status}. Menampilkan data dasar sekolah.`,
      };
    }

    const json = await res.json();
    if (!json || json.ok !== true || !json.data) {
      return {
        ...SISFO_BASELINE,
        warning:
          "Format respons dari Google Apps Script belum sesuai. Menampilkan data dasar sekolah.",
      };
    }

    const live = json.data;

    return {
      source: "live-gas",
      generatedAt: json.generatedAt || new Date().toISOString(),
      sekolah: {
        ...SISFO_BASELINE.sekolah,
        ...(live.sekolah || {}),
        alumniPortalUrl:
          live.sekolah?.alumniPortalUrl || SISFO_BASELINE.sekolah.alumniPortalUrl,
      },
      statistik:
        live.statistik && typeof live.statistik.totalSiswaAktif === "number"
          ? live.statistik
          : SISFO_BASELINE.statistik,
      gtk:
        Array.isArray(live.gtk) && live.gtk.length > 0
          ? live.gtk
          : SISFO_BASELINE.gtk,
      berita: Array.isArray(live.berita) ? live.berita : [],
      galeri: Array.isArray(live.galeri) ? live.galeri : [],
      alumni:
        live.alumni && typeof live.alumni.totalTerdata === "number"
          ? live.alumni
          : SISFO_BASELINE.alumni,
      ppdb: {
        ...SISFO_BASELINE.ppdb,
        ...(live.ppdb || {}),
      },
    };
  } catch {
    return {
      ...SISFO_BASELINE,
      warning:
        "Layanan SISFO sementara tidak dapat dijangkau. Menampilkan data dasar sekolah yang tersimpan.",
    };
  }
}

export function getInitials(name: string): string {
  const clean = name
    .replace(/,?\s*(S\.Pd\.SD|S\.Pd\.I|S\.Pd|S\.Kom|M\.Pd|Drs\.|Dra\.)/gi, "")
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "BP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}
