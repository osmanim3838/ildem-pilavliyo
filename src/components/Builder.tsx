"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BASES, HEAT_LABELS, SAUCES, isRicePhoto, productAlt, productName, type Base } from "@/data/menu";
import { SITE } from "@/data/site";
import { useBase } from "./Providers";

function BaseToggle() {
  const { base, setBase } = useBase();
  return (
    <div role="group" aria-label="Taban seçimi" className="glass mx-auto grid w-full max-w-lg grid-cols-2 rounded-full p-1.5">
      {(Object.keys(BASES) as Base[]).map((key) => (
        <button key={key} type="button" aria-pressed={base === key} onClick={() => setBase(key)} className="relative min-h-12 cursor-pointer rounded-full px-3 text-xs font-bold sm:text-sm">
          {base === key && <motion.span layoutId="base-pill" className="absolute inset-0 rounded-full bg-fire" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
          <span className={`relative ${base === key ? "text-[#160702]" : "text-white/70"}`}>{BASES[key].icon} {BASES[key].label}</span>
        </button>
      ))}
    </div>
  );
}

export function Builder() {
  const { base } = useBase();
  const [id, setId] = useState("koriliyo");
  const sauce = SAUCES.find((s) => s.id === id)!;
  const key = `${id}-${base}`;

  return (
    <section id="secici" aria-labelledby="secici-title" className="mx-auto max-w-7xl px-4 py-20">
      <h2 id="secici-title" className="text-center text-3xl sm:text-5xl">Tabanını seç, <span className="text-amber">sosunu kap.</span></h2>
      <p className="mb-7 mt-3 text-center text-white/60">İki taban, altı sos. Kâseni iki dokunuşta belirle.</p>
      <BaseToggle />

      <div className="mt-8 grid items-center gap-6 lg:grid-cols-2">
        <div className="bowl-wrap relative mx-auto aspect-square w-full max-w-xl">
          <div className="glow" style={{ backgroundColor: sauce.glow }} />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={key} className="absolute inset-0" initial={{ opacity: 0, scale: 0.86, rotate: 8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.9, rotate: -8 }} transition={{ type: "spring", stiffness: 220, damping: 24 }}>
              <Image src={sauce.image[base]} alt={productAlt(sauce, base)} fill sizes="(min-width:1024px) 36rem, 92vw" quality={85} className="bowl object-contain p-3" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <div role="group" aria-label="Sos seçimi" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SAUCES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => setId(s.id)} className="glass flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl px-3 text-sm font-semibold transition" style={s.id === id ? { borderColor: s.glow, boxShadow: `0 0 24px ${s.glow}55` } : undefined}>
                <span className="size-3 shrink-0 rounded-full" style={{ background: s.glow }} />{s.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.article key={key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.18 }} className="beam glass mt-4 min-h-72 rounded-3xl p-6">
              <p className="text-sm font-semibold text-amber">{sauce.taste}</p>
              <h3 className="mt-1 text-3xl">{productName(sauce, base)}</h3>
              <p className="mt-3 text-white/70">{BASES[base].label} üzerinde: {sauce.description}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-white/60">
                <span aria-hidden className="flex gap-1">
                  {[1, 2, 3].map((n) => <span key={n} className={`h-2 w-7 rounded-full ${n <= sauce.heat ? "bg-fire" : "bg-white/15"}`} />)}
                </span>
                Acı derecesi: {HEAT_LABELS[sauce.heat]}
              </div>
              {isRicePhoto(sauce, base) && <p className="mt-3 text-xs text-white/45">Fotoğraf pilavlı sunuma aittir.</p>}
              <a className="btn btn-fire mt-5 w-full" href={SITE.orderUrl} target="_blank" rel="noopener">Bu Lezzeti Sipariş Ver</a>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function Flavours() {
  const { base } = useBase();
  return (
    <section id="lezzetler" aria-labelledby="lezzet-title" className="mx-auto max-w-7xl px-4 py-20">
      <h2 id="lezzet-title" className="text-3xl sm:text-5xl">Altı sos, altı karakter</h2>
      <p className="mt-3 text-white/60">Şu an <strong className="text-amber">{BASES[base].suffix}</strong> menüsünü görüyorsun.{base === "makarna" && SAUCES.some((s) => isRicePhoto(s, base)) && " Fotoğraflar pilavlı sunuma aittir."}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SAUCES.map((s) => (
          <motion.article key={s.id} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="bowl-wrap flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-coal p-5">
            <div className="relative aspect-[4/3]">
              <div className="glow !inset-[20%] !opacity-40" style={{ backgroundColor: s.glow }} />
              <Image src={s.image[base]} alt={productAlt(s, base)} fill sizes="(min-width:1024px) 24rem, (min-width:640px) 45vw, 90vw" className="bowl object-contain" />
            </div>
            <h3 className="mt-4 text-2xl">{productName(s, base)}</h3>
            <p className="mb-5 mt-2 flex-1 text-sm text-white/65">{s.description}</p>
            <a className="btn border border-fire/50 hover:bg-fire/15" href={SITE.orderUrl} target="_blank" rel="noopener">Bu Lezzeti Sipariş Ver<span className="sr-only">: {productName(s, base)}</span></a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
