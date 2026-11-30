"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { categoryById } from "@/data/categories";
import type { Product } from "@/data/types";
import { ProductVisual } from "./ProductArt";
import { ExampleBadge, PriceTag } from "./PriceTag";
import { SplitTitle } from "./Reveal";
import { useShop } from "./ShopProvider";

const tabs: { id: string; label: string; pick: (p: Product) => boolean }[] = [
  { id: "mais-vendidos", label: "Mais vendidos", pick: (p) => !!p.maisVendido },
  { id: "destaques", label: "Em destaque", pick: (p) => !!p.destaque },
  { id: "novidades", label: "Novidades", pick: (p) => !!p.novidade },
  { id: "ofertas", label: "Ofertas", pick: (p) => !!p.precoPromocional },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Highlights() {
  const [tab, setTab] = useState(tabs[0].id);
  const { openProduct, openBuy } = useShop();
  const list = useMemo(() => products.filter(tabs.find((t) => t.id === tab)!.pick).slice(0, 4), [tab]);
  const [hero, ...rest] = list;

  return (
    <section id="destaques" className="relative rounded-t-[40px] bg-bone text-ink md:rounded-t-[72px]">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-24 md:px-8 md:pb-36 md:pt-32">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <h2 className="font-display text-5xl leading-[0.9] tracking-[-0.04em] md:text-7xl">
            <SplitTitle text="Os que" />
            <br />
            <span className="font-serif font-normal italic tracking-[-0.02em]">
              <SplitTitle text="não saem da bancada." delay={0.15} />
            </span>
          </h2>

          <div role="tablist" aria-label="Destaques" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:px-0">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                aria-controls="destaques-painel"
                onClick={() => setTab(t.id)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  tab === t.id ? "text-bone" : "text-ink/60 hover:text-ink"
                }`}
              >
                {tab === t.id && (
                  <motion.span layoutId="hl-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="destaques-painel" role="tabpanel" className="mt-16 md:mt-20">
          <AnimatePresence mode="wait">
            {hero && (
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease }}
                className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20"
              >
                {/* Produto principal */}
                <button onClick={() => openProduct(hero.id)} className="group relative text-left" aria-label={`Ver detalhes: ${hero.nome}`}>
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[32px] bg-[#e7e2d9]">
                    <span className="absolute left-6 top-6 z-10 font-display text-[22vw] leading-none tracking-[-0.06em] text-ink/[0.06] md:text-[12rem]" aria-hidden="true">
                      01
                    </span>
                    <motion.div
                      initial={{ scale: 0.8, rotate: -8 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 1.1, ease }}
                      className="absolute inset-[8%] transition-transform duration-700 ease-out-expo group-hover:scale-[1.07] group-hover:-rotate-3"
                    >
                      <ProductVisual product={hero} className="drop-shadow-[0_40px_40px_rgba(16,16,16,.35)]" />
                    </motion.div>
                    <span className="absolute bottom-5 right-5 grid h-14 w-14 place-items-center rounded-full bg-ink text-bone transition-transform duration-500 ease-out-expo group-hover:rotate-45 group-hover:scale-110">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-ash-dark">
                        {categoryById[hero.categoria].nome}
                        {hero.exemplo && <ExampleBadge tone="dark" />}
                      </div>
                      <h3 className="font-display text-3xl tracking-tight md:text-4xl">{hero.nome}</h3>
                      <p className="mt-1 text-ink/65">{hero.descricao}</p>
                    </div>
                    <PriceTag product={hero} size="lg" tone="dark" />
                  </div>
                </button>

                {/* Lista ao lado */}
                <ol className="flex flex-col">
                  {rest.map((p, i) => (
                    <motion.li
                      key={p.id}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease }}
                      className="ruler text-ink/25"
                    >
                      <div className="group flex items-center gap-5 py-6 text-ink">
                        <span className="w-8 font-display text-sm text-ink/40">0{i + 2}</span>
                        <button onClick={() => openProduct(p.id)} className="relative h-24 w-24 shrink-0 rounded-full bg-[#e7e2d9]" aria-label={`Ver detalhes: ${p.nome}`}>
                          <span className="absolute inset-1 transition-transform duration-500 ease-out-expo group-hover:scale-125 group-hover:-rotate-6">
                            <ProductVisual product={p} />
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <button onClick={() => openProduct(p.id)} className="text-left">
                            <h3 className="font-display text-xl leading-tight tracking-tight transition-colors group-hover:text-ember">{p.nome}</h3>
                          </button>
                          <div className="mt-1.5">
                            <PriceTag product={p} size="sm" tone="dark" />
                          </div>
                        </div>
                        <button
                          onClick={() => openBuy(p.id)}
                          className="hidden rounded-full border border-ink/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-ink hover:text-bone sm:block"
                        >
                          Comprar
                        </button>
                      </div>
                    </motion.li>
                  ))}
                  {rest.length === 0 && <li className="py-6 text-ink/60">Mais produtos chegando nesta seleção.</li>}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
