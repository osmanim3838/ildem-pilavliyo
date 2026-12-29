import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ActionBar, Navbar } from "@/components/Chrome";
import { Areas, Faq, OrderButtons } from "@/components/Info";
import { Footer } from "@/components/Sections";
import { PRICE } from "@/data/site";

export const metadata: Metadata = {
  title: "İldem Paket Servis: Soslu Tavuk Pilav | Gece 03:00'e Kadar",
  description: "İldem, Beyazşehir, TOKİ, Serkent ve tüm Melikgazi - Kocasinan'a soslu tavuk pilav ve makarna paket servis. 250 TL, yaklaşık 20 dk.",
  alternates: { canonical: "/paket-servis" },
};

export default function Delivery() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="mx-auto grid max-w-4xl items-center gap-6 px-4 py-10 sm:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="text-4xl sm:text-5xl">İldem paket servis: <span className="text-fire">soslu tavuk pilav ve makarna</span></h1>
            <p className="mt-4 text-white/75">Porsiyon {PRICE.delivery} TL, yaklaşık {PRICE.minutes} dakikada kapında. Her gün 11:00 – 03:00.</p>
            <OrderButtons />
            <Link className="mt-4 inline-block font-semibold text-amber underline" href="/menu">Menü ve fiyatlar</Link>
          </div>
          <div className="relative aspect-square">
            <Image src="/images/koriliyo.png" alt="Paket servise hazır Köriliyo soslu tavuk pilav" fill preload sizes="(min-width:640px) 22rem, 90vw" className="bowl object-contain" />
          </div>
        </section>
        <Areas />
        <Faq />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
