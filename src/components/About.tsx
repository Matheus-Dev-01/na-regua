"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Reveal } from "./Reveal";

const statement = "Cuidar do visual não é vaidade. É dizer quem você é antes de abrir a boca.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const accent = word.startsWith("quem") || word.startsWith("você");
  return (
    <span className="relative mr-[0.22em] inline-block">
      <motion.span style={{ opacity }} className={accent ? "font-serif font-normal italic text-ember" : ""}>
        {word}
      </motion.span>
    </span>
  );
}

const principles = [
  { t: "Testado na cadeira", d: "Antes de entrar na loja, o produto passa pelas mãos do barbeiro, em cliente de verdade." },
  { t: "Sem promessa milagrosa", d: "Pomada fixa, óleo hidrata, pente penteia. A gente fala o que o produto faz e só." },
  { t: "Compra protegida", d: "Você compra pela Shopee ou pelo Mercado Livre, com pagamento e entrega garantidos por eles." },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");

  return (
    <section id="sobre" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-10 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-ash">
          <span className="ruler h-[18px] w-20 text-ember" aria-hidden="true" />
          Sobre a Na Régua
        </Reveal>

        <div ref={ref}>
          <p className="sr-only">{statement}</p>
          <p aria-hidden="true" className="font-display text-[11vw] leading-[0.98] tracking-[-0.04em] md:text-[6.4vw] xl:text-[92px]">
            {words.map((w, i) =>
              reduce ? (
                <span key={i} className="mr-[0.22em] inline-block">{w}</span>
              ) : (
                <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              ),
            )}
          </p>
        </div>

        <div className="mt-24 grid gap-14 md:mt-32 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="font-serif text-3xl italic leading-snug text-bone/90 md:text-4xl">
              A Na Régua nasceu dentro da Barbearia Almeida, em São Paulo.
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-bone/60">
              Todo dia passa gente pela cadeira perguntando qual pomada usar, como cuidar da barba em casa, que pente
              comprar. A loja é a resposta, organizada: os produtos que o barbeiro usa e indica, num lugar só.
            </p>
          </Reveal>
          <ol className="md:col-span-6 md:col-start-7">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.1} className="ruler py-7 text-bone/20">
                <div className="flex gap-6 text-bone">
                  <span className="font-display text-sm text-ember">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl tracking-tight">{p.t}</h3>
                    <p className="mt-2 leading-relaxed text-bone/60">{p.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
