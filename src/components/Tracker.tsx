"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { countEvent } from "@/lib/rest";

/** Çerezsiz, kimliksiz günlük sayaç. */
export function Tracker() {
  const path = usePathname();
  useEffect(() => {
    if (!path.startsWith("/yonetim")) countEvent("view");
  }, [path]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (location.pathname.startsWith("/yonetim")) return;
      const href = (e.target as Element).closest("a")?.href ?? "";
      const type = href.startsWith("tel:") ? "call" : href.includes("wa.me/") ? "whatsapp" : href.includes("yemeksepeti.com") ? "yemeksepeti" : href.includes("tgoyemek.com") ? "trendyol" : href.includes("google.com/maps/dir") ? "directions" : "";
      if (type) countEvent(type);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
