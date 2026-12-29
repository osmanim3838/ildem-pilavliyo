import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Gizlilik ve Çerezler | İldem Pilavliyo",
  alternates: { canonical: "/gizlilik" },
  robots: { index: false },
};

export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl space-y-4 px-4 py-16 text-white/75">
      <h1 className="text-3xl text-white">Gizlilik ve Çerezler</h1>
      <p>Veri sorumlusu: {SITE.name}, {SITE.address}. İletişim: {SITE.phoneText}.</p>
      <p>Bu sitede üyelik ve form yoktur. Tepsi listen yalnızca tarayıcında tutulur ve sayfayı kapatınca silinir.</p>
      <p>Onay verirsen Google Ads ve Google Analytics çerezleri, reklamların etkisini ve arama, sipariş, yol tarifi tıklamalarını ölçer. Bu veriler Google tarafından yurt dışında işlenebilir. Onay vermezsen bu etiketler yüklenmez. Tercihini tarayıcının site verilerini silerek sıfırlayabilirsin.</p>
      <p>Harita Google Haritalar üzerinden gösterilir. Telefon, WhatsApp ve sipariş platformu bağlantıları ilgili hizmetin kendi gizlilik kurallarına tabidir.</p>
      <p>6698 sayılı KVKK&apos;nın 11. maddesindeki hakların için yukarıdaki adres veya telefondan bize ulaşabilirsin.</p>
      <Link className="text-amber underline" href="/">Ana sayfaya dön</Link>
    </main>
  );
}
