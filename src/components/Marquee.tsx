"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const words = ["Pomada", "Óleo", "Balm", "Pente", "Gel", "Escova", "Shampoo", "Acabamento"];

/** Faixa de palavras que corre de lado conforme a página rola. */
export function Marquee({ reverse = false, className = "" }: { reverse?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, (v) => (reduce ? 0 : (reverse ? 1 : -1) * ((v * 0.35) % 1400)));
  const row = [...words, ...words, ...words, ...words];
  return (
    <div className={`relative overflow-hidden py-6 ${className}`} aria-hidden="true">
      <motion.div style={{ x }} className={`flex w-max items-center gap-8 whitespace-nowrap ${reverse ? "-ml-[1400px]" : ""}`}>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`font-display text-5xl tracking-tight md:text-7xl ${i % 2 ? "text-outline text-bone/40" : ""}`}>{w}</span>
            <span className="ruler block h-[18px] w-16 text-ember" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
