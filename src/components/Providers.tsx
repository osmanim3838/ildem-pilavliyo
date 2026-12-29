"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Base } from "@/data/menu";

const BaseContext = createContext<{ base: Base; setBase: (b: Base) => void }>({ base: "pilav", setBase: () => {} });
export const useBase = () => useContext(BaseContext);

export function Providers({ children }: { children: React.ReactNode }) {
  const [base, setBase] = useState<Base>("pilav");

  // Yumuşak kaydırma yalnızca fareli geniş ekranlarda; telefonda yerel kaydırma daha hızlı.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let stop = () => {};
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ anchors: { offset: -80 }, autoRaf: true });
      stop = () => lenis.destroy();
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <BaseContext.Provider value={{ base, setBase }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </BaseContext.Provider>
  );
}
