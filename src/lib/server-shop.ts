import { cache } from "react";
import { loadShop } from "./rest";
import type { Product } from "@/data/types";

/** Sunucuda 30 saniyede bir tazelenir: fiyat değişikliği kısa sürede sayfalara yansır. */
export const getShop = cache(() => loadShop({ next: { revalidate: 30 } }));

export function priceLabel(products: Product[]) {
  const prices = products.filter((p) => p.isActive && p.category !== "icecek").map((p) => p.price);
  const [min, max] = [Math.min(...prices), Math.max(...prices)];
  return prices.length === 0 ? "" : min === max ? `${min} TL` : `${min}-${max} TL`;
}
