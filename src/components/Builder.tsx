"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { BASES, HEAT_LABELS, SAUCES, isRicePhoto, productAlt, productName, type Base, type Sauce } from "@/data/menu";
import { SITE } from "@/data/site";
import { useBase } from "./Providers";
import { useAddToTray } from "./Tray";

const COUNT = SAUCES.length;

function BaseToggle() {
  const { base, setBase } = useBase();
  return (
    <div role="group" aria-label="Taban seçimi" className="mx-auto grid w-full max-w-lg grid-cols-2 gap-3">
      {(Object.keys(BASES) as Base[]).map((key) => (
        <motion.button key={key} type="button" aria-pressed={base === key} onClick={() => setBase(key)} whileTap={{ scale: 0.94 }} className="glass relative min-h-24 cursor-pointer rounded-3xl px-3 py-3 text-xs font-bold sm:text-sm">
          {base === key && <motion.span layoutId="base-pill" className="absolute inset-0 rounded-3xl bg-fire" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
          <span className={`relative flex flex-col items-center gap-1 ${base === key ? "text-ink" : "text-white/70"}`}>
            <motion.span aria-hidden className="text-4xl" animate={base === key ? { y: [0, -12, 0], rotate: [0, -12, 12, 0], scale: [1, 1.25, 1] } : { y: 0, rotate: 0, scale: 1 }} transition={{ duration: 0.6 }}>{BASES[key].icon}</motion.span>
            {BASES[key].label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}

/** Döner tepsideki tek kâse: açıya göre konum, boyut ve derinlik. */
function Orbit({ sauce, index, turn, base, active, onPick }: { sauce: Sauce; index: number; turn: MotionValue<number>; base: Base; active: boolean; onPick: () => void }) {
  const angle = useTransform(turn, (t) => ((index - t) * Math.PI * 2) / COUNT);
  const x = useTransform(angle, (a) => `${Math.sin(a) * 64}%`);
  const y = useTransform(angle, (a) => `${(Math.cos(a) - 1) * 26}%`);
  const scale = useTransform(angle, (a) => 0.34 + 0.66 * ((Math.cos(a) + 1) / 2) ** 2);
  const opacity = useTransform(angle, (a) => 0.45 + 0.55 * ((Math.cos(a) + 1) / 2));
  const zIndex = useTransform(angle, (a) => Math.round((Math.cos(a) + 1) * 50));
  return (
    <motion.button type="button" tabIndex={-1} aria-hidden onClick={onPick} style={{ x, y, scale, opacity, zIndex }} className="absolute bottom-0 left-[22%] aspect-square w-[56%] cursor-pointer" data-front={active || undefined}>
      <Image src={sauce.image[base]} alt="" fill sizes="(min-width:1024px) 22rem, 56vw" quality={85} draggable={false} className="bowl object-contain" />
    </motion.button>
  );
}

export function Builder() {
  const { base } = useBase();
  const add = useAddToTray();
  const [step, setStep] = useState(1); // sınırsız sayaç: tepsi hep kısa yoldan döner
  const index = ((step % COUNT) + COUNT) % COUNT;
  const sauce = SAUCES[index];
  const turn = useMotionValue(1);
  const stage = useRef<HTMLDivElement>(null);
  const panned = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = animate(turn, step, reduce ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 16 });
    return () => run.stop();
  }, [step, turn]);

  const pick = (i: number) => {
    let d = (i - index + COUNT) % COUNT;
    if (d > COUNT / 2) d -= COUNT;
    setStep(step + d);
  };

  return (
    <section id="secici" aria-labelledby="secici-title" className="mx-auto max-w-7xl overflow-x-clip px-4 py-20">
      <h2 id="secici-title" className="text-center text-3xl sm:text-5xl">Tabanını seç, <span className="text-amber">sosunu çevir.</span></h2>
      <p className="mb-7 mt-3 text-center text-white/60">Kâseleri parmağınla kaydır, beğendiğini tepsine at.</p>
      <BaseToggle />

      <div className="mt-6 grid items-center gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.div
            ref={stage} className="relative mx-auto aspect-[1/.9] w-full max-w-2xl touch-pan-y select-none"
            onPanStart={() => (panned.current = true)}
            onPanEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 40) setStep((s) => s + (info.offset.x < 0 ? 1 : -1));
              setTimeout(() => (panned.current = false), 50);
            }}
          >
            <div className="glow !inset-x-[18%] !bottom-0 !top-[30%]" style={{ backgroundColor: sauce.glow }} />
            <AnimatePresence>
              <motion.div key={`${sauce.id}-${base}`} aria-hidden className="pointer-events-none absolute left-1/2 top-[68%] z-0">
                {Array.from({ length: 14 }, (_, i) => {
                  const a = (i / 14) * Math.PI * 2;
                  const r = 150 + (i % 3) * 40;
                  return <motion.i key={i} className="absolute block size-3 rounded-full" style={{ backgroundColor: sauce.glow }} initial={{ x: 0, y: 0, scale: 1.6, opacity: 1 }} animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r * 0.75, scale: 0, opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} />;
                })}
              </motion.div>
            </AnimatePresence>
            {SAUCES.map((s, i) => <Orbit key={s.id} sauce={s} index={i} turn={turn} base={base} active={i === index} onPick={() => !panned.current && pick(i)} />)}
            <div aria-hidden className="steam"><i /><i /><i /></div>
          </motion.div>

          <div className="mt-3 flex items-center justify-center gap-3">
            <button type="button" className="step !size-12" aria-label="Önceki sos" onClick={() => setStep(step - 1)}>‹</button>
            <div role="group" aria-label="Sos seçimi" className="flex gap-1">
              {SAUCES.map((s, i) => (
                <button key={s.id} type="button" aria-label={s.name} aria-pressed={i === index} onClick={() => pick(i)} className="grid h-11 w-8 cursor-pointer place-items-center">
                  <span className="block h-3 rounded-full transition-all duration-300" style={{ width: i === index ? 28 : 12, background: s.glow }} />
                </button>
              ))}
            </div>
            <button type="button" className="step !size-12" aria-label="Sonraki sos" onClick={() => setStep(step + 1)}>›</button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.article key={`${sauce.id}-${base}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.18 }} className="beam glass min-h-96 rounded-3xl p-6" aria-live="polite">
            <p className="text-sm font-semibold text-amber">{sauce.taste}</p>
            <h3 className="mt-1 text-4xl">{productName(sauce, base)}</h3>
            <p className="mt-3 text-white/70">{BASES[base].label} üzerinde: {sauce.description}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-white/60">
              <span aria-hidden className="flex gap-1">
                {[1, 2, 3].map((n) => <motion.span key={n} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: n * 0.12 }} className={`h-2 w-7 origin-left rounded-full ${n <= sauce.heat ? "bg-fire" : "bg-white/15"}`} />)}
              </span>
              Acı derecesi: {HEAT_LABELS[sauce.heat]}
            </div>
            {isRicePhoto(sauce, base) && <p className="mt-3 text-xs text-white/60">Fotoğraf pilavlı sunuma aittir.</p>}
            <motion.button type="button" whileTap={{ scale: 0.93 }} className="btn btn-fire mt-5 w-full cursor-pointer" onClick={() => add({ name: productName(sauce, base), image: sauce.image[base] }, stage.current?.querySelector("[data-front]") ?? null)}>
              + Tepsime Ekle
            </motion.button>
            <a className="btn mt-2 w-full border border-fire/50" href={SITE.orderUrl} target="_blank" rel="noopener">Bu Lezzeti Sipariş Ver</a>
            <span className="sr-only">{productAlt(sauce, base)}</span>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

const FILTERS: [string, (s: Sauce) => boolean][] = [
  ["Tümü", () => true],
  ["Acısız", (s) => s.heat === 0],
  ["Hafif acılı", (s) => s.heat === 1],
  ["Çok acı", (s) => s.heat === 3],
];

export function Flavours() {
  const { base } = useBase();
  const add = useAddToTray();
  const [filter, setFilter] = useState(0);
  return (
    <section id="lezzetler" aria-labelledby="lezzet-title" className="mx-auto max-w-7xl px-4 py-20">
      <h2 id="lezzet-title" className="text-3xl sm:text-5xl">Altı sos, altı karakter</h2>
      <p className="mt-3 text-white/60">Şu an <strong className="text-amber">{BASES[base].suffix}</strong> menüsünü görüyorsun.{base === "makarna" && SAUCES.some((s) => isRicePhoto(s, base)) && " Fotoğraflar pilavlı sunuma aittir."}</p>
      <div role="group" aria-label="Acılığa göre filtrele" className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map(([label], i) => (
          <button key={label} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)} className="glass relative min-h-11 cursor-pointer rounded-full px-5 text-sm font-bold">
            {filter === i && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-amber" />}
            <span className={`relative ${filter === i ? "text-ink" : ""}`}>{label}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {SAUCES.filter(FILTERS[filter][1]).map((s, i) => (
            <motion.article
              layout key={s.id}
              initial={{ opacity: 0, clipPath: "inset(30% 30% 30% 30% round 24px)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
              viewport={{ once: true, amount: 0.2 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 220, damping: 26, delay: (i % 3) * 0.05 }}
              className="bowl-wrap flex flex-col rounded-3xl border border-white/10 bg-coal p-5"
            >
              <div className="relative aspect-[4/3]" data-bowl>
                <div className="glow !inset-[20%] !opacity-40" style={{ backgroundColor: s.glow }} />
                <Image src={s.image[base]} alt={productAlt(s, base)} fill sizes="(min-width:1024px) 24rem, (min-width:640px) 45vw, 90vw" className="bowl object-contain" />
              </div>
              <h3 className="mt-4 text-2xl">{productName(s, base)}</h3>
              <p className="mb-5 mt-2 flex-1 text-sm text-white/65">{s.description}</p>
              <div className="flex gap-2">
                <a className="btn flex-1 border border-fire/50 !px-3 text-sm hover:bg-fire/15" href={SITE.orderUrl} target="_blank" rel="noopener">Bu Lezzeti Sipariş Ver</a>
                <motion.button type="button" whileTap={{ scale: 0.8, rotate: 90 }} className="step !size-12 !bg-fire text-2xl text-ink" aria-label={`${productName(s, base)} tepsiye ekle`} onClick={(e) => add({ name: productName(s, base), image: s.image[base] }, e.currentTarget.closest("article")!.querySelector("[data-bowl]"))}>+</motion.button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
