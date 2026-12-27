"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SAUCES, productAlt } from "@/data/menu";
import { SITE } from "@/data/site";

const RIBBON = ["🔥 GECE 03:00'E KADAR AÇIK", "PİLAV VEYA MAKARNA SEÇİMİ", "BOL SOS", "İLDEM İÇİ SICAK SERVİS"];
const hero = SAUCES.find((s) => s.id === "soyaliyo")!;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(SplitText, ScrollTrigger);
    const ctx = gsap.context(() => {
      SplitText.create("h1", {
        type: "lines,words", mask: "lines", autoSplit: true,
        onSplit: (split) => gsap.from(split.words, { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.07 }),
      });
      gsap.to(".hero-bowl", { yPercent: 12, scale: 0.94, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative flex min-h-svh flex-col overflow-hidden pt-16">
      <div className="mx-auto grid w-full max-w-7xl flex-1 content-center items-center gap-2 px-4 pb-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 order-2 lg:order-1">
          <h1 className="text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.04] lg:text-[clamp(3.5rem,5.2vw,4.75rem)]">
            SOSSUZ OLMAZ. <span className="text-fire">GECE 03:00&apos;E KADAR SICAK.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">
            İldem ve Kayseri’nin en iyi soslu tavuk deneyimi. İster tereyağlı pirinç pilavı, ister sıcak makarna üstüne.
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
      <div className="mb-24 overflow-hidden border-y border-fire/30 bg-fire/10 py-3" aria-label={RIBBON.join(", ")}>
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
