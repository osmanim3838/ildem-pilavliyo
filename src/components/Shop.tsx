"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { loadShop } from "@/lib/rest";
import type { Product, Settings } from "@/data/types";

type Shop = { products: Product[]; settings: Settings };
const ShopContext = createContext<Shop | null>(null);
export const useShop = () => useContext(ShopContext)!;

export function ShopProvider({ initial, children }: { initial: Shop; children: React.ReactNode }) {
  const [shop, setShop] = useState(initial);
  useEffect(() => {
    loadShop({ cache: "no-store" }).then(setShop);
  }, []);
  return <ShopContext.Provider value={shop}>{children}</ShopContext.Provider>;
}
