"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category } from "@/data/types";
import { ProductArt } from "./ProductArt";
import { Reveal, SplitTitle } from "./Reveal";
import { useShop } from "./ShopProvider";

const artColor: Record<Category["id"], string> = { cabelo: "#D66A36", barba: "#202020", acessorios: "#B07A4A" };

function CategoryRow({ cat, index }: { cat: Category; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { goToFilter } = useShop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
  const r = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [index % 2 ? 10 : -10, index % 2 ? -6 : 6]);
  const yDisc = useTransform(y, (v) => v * 0.4);
  const flip = index % 2 === 1;
  const count = products.filter((p) => p.categoria === cat.id).length;

  return (
    <div ref={ref} className={`group relative grid items-center gap-6 md:grid-cols-12 ${index ? "mt-24 md:mt-10" : ""}`}>
      {/* imagem */}
      <div className={`relative md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : "md:col-start-1"}`}>
        <div className="relative mx-auto aspect-square w-[78%] max-w-[440px] md:w-full">
          <motion.div
            className="absolute inset-[8%] rounded-full bg-graphite transition-colors duration-700 group-hover:bg-ember"
            style={{ y: yDisc }}
            aria-hidden="true"
          />
          <motion.div style={{ y, rotate: r }} className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-110">
            <ProductArt tipo={cat.arte} cor={artColor[cat.id]} rotulo={cat.id === "cabelo" ? "MATTE" : cat.id === "barba" ? "ÓLEO" : undefined} className="h-full w-full drop-shadow-[0_40px_50px_rgba(0,0,0,.6)]" label={cat.nome} />
          </motion.div>
        </div>
      </div>

      {/* texto */}
      <div className={`relative md:col-span-7 ${flip ? "md:order-1 md:col-start-1 md:pr-10" : "md:col-start-6 md:pl-12"}`}>
        <Reveal className="mb-3 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-ash">
          <span className="text-ember">0{index + 1}</span>
          <span className="ruler h-[18px] w-20 text-bone/40" aria-hidden="true" />
          <span>{count} produtos</span>
        </Reveal>
        <button onClick={() => goToFilter(cat.id)} className="block text-left" aria-label={`Ver produtos de ${cat.nome}`}>
          <h3 className={`font-display leading-[0.85] tracking-[-0.05em] transition-colors duration-500 group-hover:text-ember ${cat.nome.length > 7 ? "text-[13vw] md:text-[6.4vw] xl:text-[92px]" : "text-[19vw] md:text-[10vw] xl:text-[150px]"}`}>
            <SplitTitle text={cat.nome} />
          </h3>
        </button>
        <Reveal delay={0.15}>
          <p className="mt-5 font-serif text-3xl italic text-bone/90 md:text-4xl">{cat.chamada}</p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-bone/60">{cat.descricao}</p>
          <button
            onClick={() => goToFilter(cat.id)}
            className="group/btn mt-7 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.16em]"
          >
            <span className="relative">
              Ver {cat.nome.toLowerCase()}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-ember transition-transform duration-500 ease-out-expo group-hover/btn:origin-left group-hover/btn:scale-x-100" />
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-bone text-ink transition-transform duration-500 ease-out-expo group-hover/btn:rotate-45 group-hover/btn:bg-ember">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </Reveal>
      </div>
    </div>
  );
}

export function Categories() {
  return (
    <section id="categorias" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <div className="mb-20 flex flex-col gap-6 md:mb-28 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-3xl font-display text-5xl leading-[0.92] tracking-[-0.04em] md:text-7xl">
          <SplitTitle text="Três frentes." />
          <br />
          <span className="font-serif font-normal italic tracking-[-0.02em] text-bone/80">
            <SplitTitle text="Um só padrão." delay={0.2} />
          </span>
        </h2>
        <Reveal delay={0.3} className="max-w-xs text-sm leading-relaxed text-bone/55">
          Cabelo, barba e as ferramentas que fazem os dois ficarem no lugar. Escolha por onde começar.
        </Reveal>
      </div>
      {categories.map((c, i) => (
        <CategoryRow key={c.id} cat={c} index={i} />
      ))}
    </section>
  );
}
