import type { Metadata } from "next";
import { ActionBar, Navbar } from "@/components/Chrome";
import { OrderButtons, PriceList } from "@/components/Info";
import { Footer } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Menü ve Fiyatlar | İldem Pilavliyo Soslu Tavuk Pilav",
  description: "Soslu tavuk pilav ve makarna dükkânda 230 TL, paket 250 TL. Altı sos, içecek fiyatları ve sipariş seçenekleri. İldem, Kayseri.",
  alternates: { canonical: "/menu" },
};

export default function Menu() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <PriceList level={1} />
        <div className="mx-auto max-w-4xl px-4 pb-16"><OrderButtons /></div>
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
