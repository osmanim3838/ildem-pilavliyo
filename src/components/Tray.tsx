"use client";

import Image from "next/image";
import { createContext, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DRINK_PRICES, PRICE, SITE, hasWhatsApp, waLink } from "@/data/site";

export type TrayItem = { name: string; image?: string };
type Line = TrayItem & { qty: number };
type Flight = { key: number; image?: string; x: number; y: number; size: number; tx: number; ty: number };
type TrayController = {
  add: (item: TrayItem, from: Element | null) => void;
  open: () => void;
};

const priceOf = (name: string) =>
  / (Pilav|Makarna)$/.test(name) ? PRICE.delivery : (DRINK_PRICES.find(([d]) => d === name)?.[1] ?? 0);

const TrayContext = createContext<TrayController>({ add: () => {}, open: () => {} });
export const useAddToTray = () => useContext(TrayContext).add;
export const useTray = () => useContext(TrayContext);

export function TrayProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [status, setStatus] = useState("");
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const serial = useRef(0);
  const count = lines.reduce((n, l) => n + l.qty, 0);

  const total = lines.reduce((n, l) => n + l.qty * priceOf(l.name), 0);
  const message = `İldem Pilavliyo siparişim:\n${lines.map((l) => `${l.qty} x ${l.name}`).join("\n")}\nPaket tutarı: ${total} TL`;

  const change = (name: string, delta: number, image?: string) => {
    setStatus("");
    setLines((list) => {
      const found = list.find((l) => l.name === name);
      if (!found) return delta > 0 ? [...list, { name, image, qty: delta }] : list;
      return list.map((l) => (l.name === name ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0);
    });
  };

  const add = (item: TrayItem, from: Element | null) => {
    change(item.name, 1, item.image);
    const a = from?.getBoundingClientRect();
    const b = button.current?.getBoundingClientRect();
    if (!a || !b || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const size = Math.min(a.width, 220);
    setFlights((f) => [...f, {
      key: ++serial.current, image: item.image, size,
      x: a.left + a.width / 2 - size / 2, y: a.top + a.height / 2 - size / 2,
      tx: b.left + b.width / 2 - size / 2, ty: b.top + b.height / 2 - size / 2,
    }]);
  };
  const open = () => dialog.current?.showModal();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Liste kopyalandı.");
    } catch {
      setStatus("Kopyalanamadı. Listeyi ekrandan okuyabilirsin.");
    }
  };

  return (
    <TrayContext.Provider value={{ add, open }}>
      {children}

      <motion.button
        ref={button} type="button" onClick={open}
        aria-label={`Tepsim: ${count} ürün`}
        key={count} initial={count ? { scale: 1.3 } : false} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14, delay: 0.55 }}
        className="glass fixed bottom-24 right-3 z-50 grid size-14 cursor-pointer place-items-center rounded-full text-2xl"
      >
        <span aria-hidden>🛍️</span>
        {count > 0 && <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-fire text-xs font-extrabold text-ink">{count}</span>}
      </motion.button>

      <AnimatePresence>
        {flights.map((f) => (
          <motion.div
            key={f.key} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[60]" style={{ width: f.size, height: f.size }}
            initial={{ x: f.x, y: f.y, scale: 1, rotate: 0 }}
            animate={{ x: f.tx, y: [f.y, f.y - 140, f.ty], scale: 0.18, rotate: 300 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeInOut" }}
            onAnimationComplete={() => setFlights((all) => all.filter((x) => x.key !== f.key))}
          >
            {f.image ? <Image src={f.image} alt="" fill sizes="220px" className="object-contain" /> : <span className="grid size-full place-items-center text-7xl">🥤</span>}
          </motion.div>
        ))}
      </AnimatePresence>

      <dialog ref={dialog} data-lenis-prevent aria-labelledby="tray-title" className="tray" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="p-5">
          <div className="flex items-center justify-between">
            <h2 id="tray-title" className="text-2xl">Tepsim</h2>
            <button type="button" className="size-11 cursor-pointer rounded-full text-xl" aria-label="Kapat" onClick={() => dialog.current?.close()}>✕</button>
          </div>
          {count === 0 ? (
            <p className="py-8 text-center text-white/60">Tepsin boş. Bir kâse ekle.</p>
          ) : (
            <>
              <ul className="mt-3 space-y-2">
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <motion.li layout key={l.name} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="flex items-center gap-3 rounded-2xl bg-white/5 p-2">
                      <span className="relative grid size-14 shrink-0 place-items-center text-2xl">
                        {l.image ? <Image src={l.image} alt="" fill sizes="56px" className="object-contain" /> : "🥤"}
                      </span>
                      <span className="flex-1 text-sm font-semibold">{l.name}</span>
                      <button type="button" className="step" aria-label={`${l.name} azalt`} onClick={() => change(l.name, -1)}>−</button>
                      <span className="w-5 text-center font-bold">{l.qty}</span>
                      <button type="button" className="step" aria-label={`${l.name} artır`} onClick={() => change(l.name, 1)}>+</button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              <p className="mt-4 flex justify-between font-bold"><span>Paket toplamı</span><span>{total} TL</span></p>
              {total < PRICE.minOrder && <p className="text-xs text-amber">Paket servis için minimum {PRICE.minOrder} TL.</p>}
              <p className="mt-2 text-xs text-white/55">Tepsi yalnızca bir hatırlatma listesidir; Trendyol Go sepetine otomatik aktarılmaz. Arayıp listeni okuyabilir ya da uygulamada aynı ürünleri seçebilirsin.</p>
              <div className="mt-3 grid gap-2">
                {hasWhatsApp && <a className="btn btn-fire" href={waLink(message)} target="_blank" rel="noopener">WhatsApp ile Gönder</a>}
                <a className="btn btn-fire" href={SITE.phoneHref}>Ara ve Sipariş Ver</a>
                <a className="btn glass" href={SITE.orderUrl} target="_blank" rel="noopener">Trendyol Go&apos;yu Aç</a>
                <button type="button" className="btn cursor-pointer text-amber" onClick={copy}>Listeyi Kopyala</button>
                <p role="status" className="text-center text-xs text-white/60">{status}</p>
              </div>
            </>
          )}
        </div>
      </dialog>
    </TrayContext.Provider>
  );
}
