"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SAUCES, productAlt } from "@/data/menu";
import { SITE } from "@/data/site";

const RIBBON = ["🔥 GECE 03:00'E KADAR AÇIK", "PİLAV VEYA MAKARNA SEÇİMİ", "BOL SOS", "MELİKGAZİ & KOCASİNAN PAKET SERVİS"];
const hero = SAUCES.find((s) => s.id === "soyaliyo")!;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // GSAP yalnızca geniş ekranda, sayfa açıldıktan sonra yüklenir.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return;
    let revert = () => {};
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/SplitText"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { SplitText }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(SplitText, ScrollTrigger);
      const ctx = gsap.context(() => {
        SplitText.create("h1", {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: (split) => gsap.from(split.words, { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.07 }),
        });
        gsap.to(".hero-bowl", { yPercent: 12, scale: 0.94, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      }, root);
      revert = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return (
    <section ref={root} id="top" className="relative flex min-h-svh flex-col overflow-hidden pt-16">
      <div className="mx-auto grid w-full max-w-7xl flex-1 content-center items-center gap-2 px-4 pb-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 order-2 lg:order-1">
          <h1 className="text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.04] lg:text-[clamp(3.5rem,5.2vw,4.75rem)]">
            <span className="mb-3 block font-sans text-sm font-bold tracking-normal text-amber sm:text-lg">İldem soslu tavuk pilav &amp; makarna</span>
            SOSSUZ OLMAZ. <span className="text-fire">GECE 03:00&apos;E KADAR SICAK.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">
            Lokum gibi soslu tavuk; ister tereyağlı pirinç pilavı, ister sıcak makarna üstüne. Melikgazi ve Kocasinan&apos;a paket servis.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a className="btn btn-fire" href={SITE.orderUrl} target="_blank" rel="noopener">Sipariş Ver (Trendyol Go)</a>
            <a className="btn glass" href="#secici">Tabanını &amp; Sosunu Seç</a>
          </div>
        </div>
        <div className="hero-bowl bowl-wrap relative order-1 mx-auto aspect-square w-full max-w-[min(70vw,34svh)] lg:order-2 lg:max-w-[38rem]">
          <div className="glow !opacity-70" style={{ backgroundColor: "#FF5A1F" }} />
          <Image src={hero.image.pilav} alt={productAlt(hero, "pilav")} fill preload fetchPriority="high" quality={85} sizes="(min-width:1024px) 38rem, 70vw" className="bowl object-contain" />
        </div>
      </div>
      <div className="mb-24 overflow-hidden border-y border-fire/30 bg-fire/10 py-3">
        <p className="sr-only">{RIBBON.join(", ")}</p>
        <div className="flex w-max animate-marquee" aria-hidden>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {[...RIBBON, ...RIBBON].map((item, i) => (
                <span key={i} className="font-display whitespace-nowrap px-5 text-sm font-extrabold">{item} <span className="ml-8 text-fire">•</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
