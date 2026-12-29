"use client";

import { useShop } from "./Shop";
import { useTray } from "./Tray";

/** Reklam açılış sayfası için tek dokunuşla sipariş listesi. */
export function QuickOrder() {
  const { products } = useShop();
  const { add, open } = useTray();
  const btn = "min-h-11 cursor-pointer rounded-full bg-white/10 px-4 text-sm font-bold active:scale-95";
  return (
    <section id="hizli" aria-labelledby="hizli-title" className="mx-auto max-w-4xl px-4 py-10">
      <h2 id="hizli-title" className="text-3xl">Hızlı sipariş</h2>
      {([["pilav", "Soslu tavuk pilav"], ["makarna", "Soslu tavuk makarna"], ["icecek", "İçecek"]] as const).map(([category, title]) => (
        <div key={category} className="mt-6">
          <h3 className="text-xl">{title}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {products.filter((p) => p.category === category && p.isActive).map((p) => (
              <button key={p.id} type="button" className={btn} onClick={(e) => add({ name: p.name, image: p.imageUrl }, e.currentTarget)}>+ {p.name} · {p.price} TL</button>
            ))}
          </div>
        </div>
      ))}
      <button type="button" className="btn btn-fire mt-6 w-full cursor-pointer" onClick={open}>Siparişi Tamamla</button>
    </section>
  );
}
