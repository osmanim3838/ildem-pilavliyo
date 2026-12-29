import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Consent } from "@/components/Consent";
import { SITE } from "@/data/site";
import { jsonLd } from "@/lib/schema";

const title = "İldem Pilavliyo | Soslu Tavuk Pilav - Kayseri, 03:00'e Kadar";
const description =
  "İldem'de soslu tavuk pilav ve makarna 230 TL, paket 250 TL. Melikgazi ve Kocasinan'a paket servis, gece 03:00'e kadar açık. (0352) 233 62 33";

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
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
        <Consent />
      </body>
    </html>
  );
}
