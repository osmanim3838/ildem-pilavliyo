import { Providers } from "@/components/Providers";
import { Navbar, ActionBar } from "@/components/Chrome";
import { Hero } from "@/components/Hero";
import { Builder, Flavours } from "@/components/Builder";
import { Bento, HowItWorks, Reviews, Footer } from "@/components/Sections";
import { jsonLd } from "@/lib/schema";

export default function Page() {
  return (
    <Providers>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main>
        <Hero />
        <Builder />
        <Flavours />
        <HowItWorks />
        <Bento />
        <Reviews />
      </main>
      <Footer />
      <ActionBar />
    </Providers>
  );
}
