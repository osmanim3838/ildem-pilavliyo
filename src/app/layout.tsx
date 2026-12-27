import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SITE } from "@/data/site";

const title = "İldem Pilavliyo | Soslu Tavuk Pilav & Makarna - Kayseri Gece 03:00'e Kadar Açık";
const description =
  `İldem, Melikgazi / Kayseri'de soslu tavuk pilav ve soslu tavuk makarna. Her gün 11:00-03:00 açık. Trendyol Go'dan sipariş verin veya ${SITE.phoneText}'i arayın.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title, description, type: "website", locale: "tr_TR", url: "/", siteName: SITE.name,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "İldem Pilavliyo soslu tavuk kâseleri" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0B0B0D", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
