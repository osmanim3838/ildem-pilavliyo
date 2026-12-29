import { Providers } from "@/components/Providers";
import { Navbar, ActionBar } from "@/components/Chrome";
import { Hero } from "@/components/Hero";
import { Builder, Flavours } from "@/components/Builder";
import { Bento, HowItWorks, Reviews, Footer } from "@/components/Sections";
import { Conveyor, Ink } from "@/components/Scroll";
import { TrayProvider } from "@/components/Tray";
import { Areas, Faq, PriceList } from "@/components/Info";

export default function Page() {
  return (
    <Providers>
     <TrayProvider>
      <Navbar />
      <main>
        <Hero />
        <Ink />
        <Builder />
        <Conveyor />
        <Flavours />
        <HowItWorks />
        <PriceList />
        <Bento />
        <Areas />
        <Faq />
        <Reviews />
      </main>
      <Footer />
      <ActionBar />
     </TrayProvider>
    </Providers>
  );
}
