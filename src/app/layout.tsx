import type { Metadata } from "next";
import "./globals.css";
import { getSisfoData } from "@/lib/sisfo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileBottomNav } from "@/components/MobileBottomNav";

export const metadata: Metadata = {
  title: {
    default: "SDN 15 Bunga Pasang | Portal Resmi Sekolah",
    template: "%s | SDN 15 Bunga Pasang",
  },
  description:
    "Portal informasi resmi SDN 15 Bunga Pasang (NPSN 10302160), Kecamatan IV Jurai, Kabupaten Pesisir Selatan, Sumatera Barat. Terhubung dengan data SISFO sekolah.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getSisfoData();

  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#konten-utama" className="skip-link">
          Lewati ke konten utama
        </a>
        <SiteHeader sekolah={data.sekolah} />
        <main id="konten-utama" className="flex-1">
          {children}
        </main>
        <SiteFooter sekolah={data.sekolah} />
        <MobileBottomNav />
      </body>
    </html>
  );
}
