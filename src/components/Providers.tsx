"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Base } from "@/data/menu";

const BaseContext = createContext<{ base: Base; setBase: (b: Base) => void }>({ base: "pilav", setBase: () => {} });
export const useBase = () => useContext(BaseContext);

export function Providers({ children }: { children: React.ReactNode }) {
  const [base, setBase] = useState<Base>("pilav");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: { offset: -80 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <BaseContext.Provider value={{ base, setBase }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </BaseContext.Provider>
  );
}
