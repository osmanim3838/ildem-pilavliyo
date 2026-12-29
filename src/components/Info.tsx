import Link from "next/link";
import { BASES, SAUCES } from "@/data/menu";
import { DISTRICTS, DRINK_PRICES, FAQ, PLATFORMS, PRICE, PRIORITY_AREAS, SITE, hasWhatsApp, waLink } from "@/data/site";

export function OrderButtons() {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <a className="btn btn-fire" href={SITE.phoneHref}>Ara: {SITE.phoneText}</a>
      <a className="btn glass" href={SITE.orderUrl} target="_blank" rel="noopener">Trendyol Go ile Sipariş</a>
      {hasWhatsApp && <a className="btn glass" href={waLink("Merhaba, sipariş vermek istiyorum.")} target="_blank" rel="noopener">WhatsApp</a>}
    </div>
  );
}

export function PriceList({ level = 2 }: { level?: 1 | 2 }) {
  const H = level === 1 ? "h1" : "h2";
  const Sub = level === 1 ? "h2" : "h3";
  return (
    <section id="fiyatlar" aria-labelledby="fiyat-title" className="mx-auto max-w-4xl px-4 py-16">
      <H id="fiyat-title" className="text-3xl sm:text-5xl">Menü ve Fiyatlar</H>
      <p className="mt-3 text-white/65">Soslu tavuk pilav ve soslu tavuk makarna: dükkânda <strong>{PRICE.dineIn} TL</strong>, paket serviste <strong>{PRICE.delivery} TL</strong>.</p>
      <table className="mt-8 w-full text-left text-sm sm:text-base">
        <thead className="text-amber"><tr><th className="py-2">Soslu tavuk</th><th className="px-2 text-right">Dükkân</th><th className="text-right">Paket</th></tr></thead>
        <tbody>
          {SAUCES.map((s) => (
            <tr key={s.id} className="border-t border-white/10">
              <th scope="row" className="py-3 font-semibold">{s.name} {BASES.pilav.suffix} / {BASES.makarna.suffix}<span className="block text-xs font-normal text-white/55">{s.taste}</span></th>
              <td className="px-2 text-right">{PRICE.dineIn} TL</td>
              <td className="text-right">{PRICE.delivery} TL</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Sub className="mt-10 text-xl">İçecekler</Sub>
      <ul className="mt-3">
        {DRINK_PRICES.map(([name, price]) => <li key={name} className="flex justify-between gap-4 border-t border-white/10 py-2"><span>{name}</span><span>{price} TL</span></li>)}
      </ul>
    </section>
  );
}

export function Areas() {
  return (
    <section aria-labelledby="bolge-title" className="mx-auto max-w-4xl px-4 py-16">
      <h2 id="bolge-title" className="text-3xl sm:text-4xl">İldem ve Kayseri paket servis bölgesi</h2>
      <p className="mt-4 text-white/70">{DISTRICTS.join(" ve ")} ilçelerinin bütün mahallelerine sıcak paket servis yapıyoruz. Yaklaşık teslimat süresi {PRICE.minutes} dakika, minimum sipariş {PRICE.minOrder} TL.</p>
      <ul className="mt-5 flex flex-wrap gap-2">{PRIORITY_AREAS.map((a) => <li key={a} className="glass rounded-full px-4 py-2 font-semibold">{a}</li>)}</ul>
      <p className="mt-5 text-sm text-white/55">Sipariş platformları: {PLATFORMS.join(", ")}.</p>
      <Link className="mt-4 inline-block font-semibold text-amber underline" href="/paket-servis">İldem paket servis ayrıntıları</Link>
    </section>
  );
}

export function Faq() {
  return (
    <section aria-labelledby="sss-title" className="mx-auto max-w-4xl px-4 py-16">
      <h2 id="sss-title" className="text-3xl sm:text-4xl">Sık sorulan sorular</h2>
      <div className="mt-6 space-y-3">
        {FAQ.map(([q, a]) => (
          <details key={q} className="glass rounded-2xl px-5 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-white/70">{a}</p></details>
        ))}
      </div>
    </section>
  );
}
