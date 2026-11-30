"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { ProductArt } from "./ProductArt";
import { useShop } from "./ShopProvider";

const ease = [0.16, 1, 0.3, 1] as const;

// Os estados inicial e final não dependem de "reduzir movimento": o servidor não sabe
// essa preferência. Quem respeita a preferência é o <MotionConfig reducedMotion="user">,
// que pula direto para o estado final.
function Letters({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden whitespace-nowrap align-bottom ${className ?? ""}`} aria-hidden="true">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "105%", rotate: 6 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{ duration: 1.1, delay: delay + i * 0.035, ease }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

function Seal() {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="h-28 w-28 md:h-36 md:w-36"
      animate={{ rotate: 360 }}
      transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      aria-hidden="true"
    >
      <defs>
        <path id="seal-path" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <text fill="#F2EFE9" fontFamily="Archivo, sans-serif" fontWeight="700" fontSize="15" letterSpacing="5">
        <textPath href="#seal-path">TESTADO NA CADEIRA · TESTADO NA CADEIRA · </textPath>
      </text>
      <g stroke="#D66A36" strokeLinecap="round">
        <path d="M74 112h52" strokeWidth="6" />
        <path d="M82 92v12M100 86v18M118 92v12" strokeWidth="5" />
      </g>
    </motion.svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { goToFilter } = useShop();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ySlow = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -220]);
  const yBack = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -14]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="inicio" ref={ref} className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32">
      {/* Nome gigante vazado ao fundo */}
      <motion.div
        style={{ y: yBack }}
        className="text-outline pointer-events-none absolute -left-[2vw] top-[16vh] select-none whitespace-nowrap font-display text-[30vw] leading-none text-bone/[0.07]"
        aria-hidden="true"
      >
        NA RÉGUA
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
        <motion.div style={{ opacity: fade }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-ash md:text-xs"
          >
            <span className="ruler inline-block h-[18px] w-14 text-ember" aria-hidden="true" />
            Grooming masculino · São Paulo
          </motion.p>

          <h1 className="font-display text-[15vw] leading-[0.86] tracking-[-0.045em] sm:text-[13vw] lg:text-[6.8vw] xl:text-[104px]">
            <span className="sr-only">Presença não se improvisa. Na Régua.</span>
            <Letters text="PRESENÇA" delay={0.2} />
            <br />
            <span className="block pl-[0.06em] font-serif text-[0.62em] font-normal italic leading-[1.05] tracking-[-0.02em] text-bone/85">
              <Letters text="não se improvisa." delay={0.55} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease }}
            className="mt-8 max-w-md text-[17px] leading-relaxed text-bone/65"
          >
            Pomadas, óleos e ferramentas escolhidos por quem corta cabelo e faz barba todo dia.
            Se não funciona na cadeira, não entra na régua.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <button
              onClick={() => goToFilter("todos")}
              className="group flex items-center gap-4 rounded-full bg-ember py-2 pl-7 pr-2 font-bold uppercase tracking-[0.14em] text-ink transition-[gap] duration-500 ease-out-expo hover:gap-7"
            >
              <span className="text-sm">Explorar produtos</span>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-bone transition-transform duration-500 ease-out-expo group-hover:rotate-[-45deg]">
                <ArrowDownRight size={20} />
              </span>
            </button>
            <a href="#categorias" className="group text-sm font-semibold uppercase tracking-[0.14em] text-bone/70 hover:text-bone">
              Ver categorias
              <span className="mt-1 block h-px w-full origin-left scale-x-50 bg-ember transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
            </a>
          </motion.div>
        </motion.div>

        {/* Composição de produtos */}
        <div className="relative mx-auto h-[62vh] max-h-[640px] min-h-[380px] w-full max-w-[560px]">
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.3, ease }}
            style={{ y: ySlow }}
            className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember"
            aria-hidden="true"
          />
          <motion.div style={{ y: ySlow }} className="absolute inset-0" aria-hidden="true">
            <svg viewBox="0 0 400 400" className="absolute left-1/2 top-1/2 w-[92%] -translate-x-1/2 -translate-y-1/2 text-bone/30">
              <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeDasharray="1 8" strokeWidth="6" />
            </svg>
          </motion.div>

          <motion.div
            initial={{ y: 120, opacity: 0, rotate: -10 }}
            animate={{ y: 0, opacity: 1, rotate: -6 }}
            transition={{ duration: 1.4, delay: 0.55, ease }}
            className="absolute bottom-[6%] left-[2%] w-[48%]"
          >
            <motion.div style={{ y: yFast, rotate: rot }}>
              <motion.div animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                <ProductArt tipo="pomada" cor="#202020" rotulo="MATTE" className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.55)]" />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 160, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.7, ease }}
            className="absolute right-[4%] top-[6%] w-[46%]"
          >
            <motion.div style={{ y: ySlow }}>
              <motion.div animate={reduce ? {} : { y: [0, 12, 0], rotate: [4, 7, 4] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                <ProductArt tipo="oleo" cor="#101010" rotulo="ÓLEO" className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.6)]" />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: 120, opacity: 0, rotate: 30 }}
            animate={{ x: 0, opacity: 1, rotate: 8 }}
            transition={{ duration: 1.6, delay: 0.9, ease }}
            className="absolute bottom-[10%] right-[-4%] w-[50%]"
          >
            <motion.div style={{ y: yFast }}>
              <ProductArt tipo="pente" cor="#B07A4A" className="w-full drop-shadow-[0_24px_30px_rgba(0,0,0,.5)]" />
            </motion.div>
          </motion.div>

          <div className="absolute -left-2 top-0 md:-left-8">
            <Seal />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="relative mx-auto mt-6 flex max-w-7xl items-end justify-between px-5 pb-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-ash md:px-8"
      >
        <span>Role para baixo</span>
        <span className="hidden md:block">Testado na cadeira da Barbearia Almeida</span>
      </motion.div>
    </section>
  );
}
