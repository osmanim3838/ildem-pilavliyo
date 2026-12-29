"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { SAUCES } from "@/data/menu";

/** Kaydırdıkça sağdan sola akan, dönen kâse bandı. */
export function Conveyor() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const still = useReducedMotion();
  const x = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["2%", "-55%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-20, 20]);
  return (
    <div ref={ref} aria-hidden className="overflow-hidden py-8">
      <motion.div style={{ x }} className="flex w-max gap-4 px-4">
        {[...SAUCES, ...SAUCES].map((s, i) => (
          <div key={i} className="relative size-40 shrink-0 rounded-3xl sm:size-56" style={{ background: `radial-gradient(circle, ${s.glow}55, #141418 70%)` }}>
            <motion.div style={{ rotate }} className="absolute inset-3">
              <Image src={s.image.pilav} alt="" fill sizes="14rem" className="object-contain" />
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const SLOGAN = "Önce tabanını seç. Sonra sosunu. Lokum gibi tavuk, bol sos ve gece 03:00'e kadar sıcak kâse.";

function Word({ children, progress, from, to }: { children: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Kaydırdıkça kelime kelime yanan paragraf. */
export function Ink() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = SLOGAN.split(" ");
  return (
    <p ref={ref} className="mx-auto max-w-5xl px-4 py-24 text-center font-display text-4xl font-extrabold leading-tight sm:text-6xl">
      {words.map((w, i) => <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>{w}</Word>)}
    </p>
  );
}
