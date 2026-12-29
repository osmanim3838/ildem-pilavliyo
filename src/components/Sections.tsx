"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BASES, SAUCES } from "@/data/menu";
import { DRINK_PRICES, MAPS, REVIEWS, SITE } from "@/data/site";
import { useBase } from "./Providers";
import { useAddToTray } from "./Tray";

export function HowItWorks() {
  const { base } = useBase();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const steps = [
    ["Tabanını seç", "Tereyağlı pirinç pilavı ya da sıcak makarna."],
    ["Sosunu seç", "Barbeküden acı Meksika'ya altı farklı soslu tavuk."],
    ["Siparişini ver", `${BASES[base].suffix} kâseni Trendyol Go'dan iste, bizi ara ya da uğra.`],
    ["Sıcak sıcak ye", "Kâsen hazır. Afiyet olsun!"],
  ];
  return (
    <section id="nasil" aria-labelledby="nasil-title" className="mx-auto max-w-3xl overflow-x-clip px-4 py-20">
      <h2 id="nasil-title" className="text-center text-3xl sm:text-5xl">Nasıl çalışır?</h2>
      <ol ref={ref} className="relative mt-12 space-y-16 pl-16">
        <li aria-hidden className="absolute inset-y-0 left-5 w-1.5 rounded-full bg-white/10">
          <motion.span style={{ height: top }} className="absolute inset-x-0 top-0 rounded-full bg-fire shadow-[0_0_18px_#ff5a1f]" />
          <motion.span style={{ top }} className="absolute left-1/2 -ml-4 -mt-4 text-3xl">🛵</motion.span>
        </li>
        {steps.map(([title, text], i) => (
          <motion.li key={title} initial={{ opacity: 0, x: 60, rotate: 3 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} viewport={{ once: true, amount: 0.7 }} transition={{ type: "spring", stiffness: 200, damping: 18 }} className="glass rounded-3xl p-6">
            <span className="font-display text-5xl font-extrabold text-fire">{i + 1}</span>
            <h3 className="mt-3 text-xl">{title}</h3>
            <p className="mt-2 text-white/65">{text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export function Bento() {
  const add = useAddToTray();
  const card = "rounded-3xl border border-white/10 bg-coal p-6";
  const pick = SAUCES.find((s) => s.id === "gravliyo")!;
  return (
    <section aria-labelledby="bento-title" className="mx-auto max-w-7xl px-4 py-20">
      <h2 id="bento-title" className="sr-only">Neden İldem Pilavliyo?</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <article className="beam relative min-h-80 overflow-hidden rounded-3xl bg-gradient-to-br from-fire/25 to-coal p-6 md:col-span-2 md:row-span-2">
          <h3 className="max-w-md text-3xl sm:text-5xl">Aynı Efsane Soslar, İki Farklı Taban</h3>
          <p className="mt-4 max-w-sm text-white/70">Canın pilav da çekse makarna da, sevdiğin sos seninle.</p>
          <p className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
            {Object.values(BASES).map((b) => <span key={b.suffix} className="glass rounded-full px-4 py-2">{b.icon} {b.label}</span>)}
          </p>
          <div className="relative mx-auto mt-4 aspect-square w-full max-w-sm md:absolute md:bottom-0 md:right-0">
            <Image src={pick.image.pilav} alt="Gravliyo soslu tavuk kâsesi" fill sizes="24rem" className="bowl object-contain" />
          </div>
        </article>
        <article className={card}>
          <p className="font-display text-6xl font-extrabold text-amber">03:00</p>
          <h3 className="mt-2 text-xl">Gece acıkanlara</h3>
          <p className="mt-2 text-white/65">Ders çalışan üniversiteliler ve vardiyadan çıkanlar için her gece 03:00&apos;e kadar açığız.</p>
        </article>
        <article className={card}>
          <p className="text-4xl" aria-hidden>🛵</p>
          <h3 className="mt-3 text-xl">Sıcak paket servis</h3>
          <p className="mt-2 text-white/65">Melikgazi ve Kocasinan&apos;ın bütün mahallelerine, yaklaşık 20 dakikada. Minimum sipariş 250 TL.</p>
        </article>
        <article className={`${card} md:col-span-3`}>
          <h3 className="text-xl">İçecek &amp; Yan Ürünler</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {DRINK_PRICES.map(([d, price]) => (
              <li key={d}>
                <motion.button type="button" whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} onClick={(e) => add({ name: d }, e.currentTarget)} className="glass h-full w-full cursor-pointer rounded-2xl p-4 text-sm font-semibold">🥤 {d}<span className="mt-1 block text-fire">{price} TL +</span><span className="sr-only"> tepsiye ekle</span></motion.button>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="yorum-title" className="mx-auto max-w-7xl px-4 py-20 text-center">
      <h2 id="yorum-title" className="text-3xl sm:text-5xl">Kâseni nasıl buldun?</h2>
      <p className="mx-auto mt-3 max-w-md text-white/65">Görüşün hem bize hem de İldem&apos;de ne yesem diye düşünenlere yol gösterir.</p>
      {REVIEWS.length > 0 && (
        <ul className="mt-8 grid gap-4 text-left md:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={r.name + r.text} className="glass rounded-3xl p-6">
              <p className="text-amber" aria-label={`5 üzerinden ${r.stars} yıldız`}>{"★".repeat(r.stars)}</p>
              <blockquote className="mt-3 text-white/80">{r.text}</blockquote>
              <p className="mt-3 text-sm text-white/50">{r.name}</p>
            </li>
          ))}
        </ul>
      )}
      <a className="btn btn-fire mt-8" href={MAPS.review} target="_blank" rel="noopener">★ Google&apos;da Bizi Değerlendir</a>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="iletisim" className="border-t border-white/10 bg-coal pb-32 pt-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl">İletişim</h2>
          <address className="mt-5 not-italic text-white/75">{SITE.address}</address>
          <p className="mt-4"><a className="text-2xl font-bold text-amber" href={SITE.phoneHref}>{SITE.phoneText}</a></p>
          <p className="mt-2 text-white/75">Her gün <time>11:00</time> – <time>03:00</time></p>
          <p className="mt-6 text-sm leading-relaxed text-white/55">
            İldem Pilavliyo, klasik tavuk pilavı özel soslu dünya lezzetleriyle birleştirir: lokum gibi tavuk, tane tane tereyağlı pirinç pilavı ya da sıcak makarna üzerinde, bol soslu ve doyurucu. İldem tavuk pilav, Kayseri soslu tavuk makarna veya gece açık restoran Melikgazi arıyorsan her gün 03:00&apos;e kadar buradayız.
          </p>
          <p className="mt-4 flex gap-4 text-sm underline"><a href="/menu">Menü</a><a href="/paket-servis">Paket servis</a><a href="/gizlilik">Gizlilik</a></p>
        </div>
        <iframe title="İldem Pilavliyo konum haritası" src={MAPS.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-3xl border border-white/10 lg:h-full" />
      </div>
      <p className="mt-10 text-center text-xs text-white/60">© {new Date().getFullYear()} İldem Pilavliyo</p>
    </footer>
  );
}
