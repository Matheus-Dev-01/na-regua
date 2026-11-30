"use client";

import { motion, useReducedMotion } from "motion/react";

/** Faz o conteúdo surgir quando entra na tela. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "h2" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}

/** Título com as palavras subindo uma a uma por trás de uma máscara. */
export function SplitTitle({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const word = {
    hidden: reduce ? { opacity: 0 } : { y: "110%" },
    show: (i: number) => ({
      ...(reduce ? { opacity: 1 } : { y: "0%" }),
      transition: { duration: 1, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] as const },
    }),
  };
  // O gatilho fica no elemento de fora: as palavras começam escondidas pela máscara
  // e por isso nunca "entrariam na tela" sozinhas.
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-5% 0px" }}
      aria-label={text}
      role="text"
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <motion.span className="inline-block" variants={word} custom={i}>
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
