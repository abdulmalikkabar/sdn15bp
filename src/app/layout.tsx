import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { getSisfoData } from "@/lib/sisfo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UPT SDN 15 Bunga Pasang | Portal Resmi Sekolah",
    template: "%s | UPT SDN 15 Bunga Pasang",
  },
  description:
    "Portal informasi resmi UPT SDN 15 Bunga Pasang (NPSN 10302160), Kecamatan IV Jurai, Kabupaten Pesisir Selatan, Sumatera Barat. Terhubung dengan data SISFO sekolah.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getSisfoData();

  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${sourceSerif.variable}`}
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#konten-utama" className="skip-link">
          Lewati ke konten utama
        </a>
        <SiteHeader sekolah={data.sekolah} />
        <main id="konten-utama" className="flex-1">
          {children}
        </main>
        <SiteFooter sekolah={data.sekolah} />
      </body>
    </html>
  );
}
