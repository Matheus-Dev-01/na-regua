"use client";

import { useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { productById, products } from "@/data/products";
import { categoryById } from "@/data/categories";
import { ProductVisual } from "./ProductArt";
import { ExampleBadge, PriceTag } from "./PriceTag";
import { useShop } from "./ShopProvider";
import { useDialog } from "./useDialog";

const ease = [0.16, 1, 0.3, 1] as const;

export function ProductDetail() {
  const { openProductId, openProduct, openBuy, buyProductId } = useShop();
  const p = openProductId ? productById[openProductId] : null;
  const close = useCallback(() => openProduct(null), [openProduct]);
  // Enquanto a janela de compra estiver aberta, ela cuida do teclado.
  const ref = useDialog(!!p && !buyProductId, close);

  const related = p ? products.filter((x) => x.categoria === p.categoria && x.id !== p.id).slice(0, 3) : [];

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          key="detail"
          className="fixed inset-0 z-[80] overflow-y-auto bg-ink/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={close}
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="relative mx-auto my-0 min-h-full max-w-6xl bg-ink md:my-8 md:min-h-0 md:rounded-[40px] md:ring-1 md:ring-bone/10"
          >
            <button
              data-autofocus
              onClick={close}
              className="absolute right-4 top-4 z-20 grid h-12 w-12 place-items-center rounded-full bg-bone text-ink transition-transform duration-500 ease-out-expo hover:rotate-90"
              aria-label="Fechar detalhes"
            >
              <X size={22} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative flex min-h-[52vh] items-center justify-center overflow-hidden bg-graphite md:min-h-[640px] md:rounded-l-[40px]">
                <motion.div
                  className="absolute aspect-square w-[70%] max-w-[460px] rounded-full bg-ember"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1, ease, delay: 0.1 }}
                  aria-hidden="true"
                />
                <span className="absolute bottom-4 left-5 font-display text-[18vw] leading-none tracking-[-0.06em] text-bone/[0.05] md:text-[9rem]" aria-hidden="true">
                  {categoryById[p.categoria].nome.toUpperCase()}
                </span>
                <motion.div layoutId={`art-${p.id}`} className="relative w-[72%] max-w-[420px]" transition={{ duration: 0.8, ease }}>
                  <ProductVisual product={p} className="drop-shadow-[0_50px_50px_rgba(0,0,0,.6)]" />
                </motion.div>
              </div>

              <div className="flex flex-col p-6 pb-10 md:p-12">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease }}>
                  <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.26em] text-ash">
                    {categoryById[p.categoria].nome}
                    {p.exemplo && <ExampleBadge />}
                  </div>
                  <h2 id="detail-title" className="font-display text-4xl leading-[0.95] tracking-[-0.03em] md:text-6xl">
                    {p.nome}
                  </h2>
                  <p className="mt-4 font-serif text-2xl italic text-bone/85">{p.descricao}</p>
                  <div className="mt-8">
                    <PriceTag product={p} size="lg" />
                  </div>
                  <p className="mt-8 leading-relaxed text-bone/65">{p.descricaoCompleta}</p>

                  <ul className="mt-8">
                    {p.caracteristicas.map((c, i) => (
                      <motion.li
                        key={c}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + i * 0.06, duration: 0.6, ease }}
                        className="ruler flex items-center gap-4 py-3.5 text-bone/20"
                      >
                        <span className="font-display text-xs text-ember">0{i + 1}</span>
                        <span className="text-bone">{c}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <button
                    onClick={() => openBuy(p.id)}
                    className="group mt-10 flex w-full items-center justify-between rounded-full bg-ember py-2 pl-7 pr-2 font-bold uppercase tracking-[0.14em] text-ink"
                  >
                    <span>Comprar este produto</span>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-bone transition-transform duration-500 ease-out-expo group-hover:translate-x-[-6px]">
                      <ArrowRight size={20} />
                    </span>
                  </button>
                  <p className="mt-3 text-center text-xs text-bone/45">Você escolhe: Shopee ou Mercado Livre.</p>
                </motion.div>

                {related.length > 0 && (
                  <div className="mt-14">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-ash">Combina com</p>
                    <div className="flex gap-4">
                      {related.map((r) => (
                        <button key={r.id} onClick={() => openProduct(r.id)} className="group flex-1 text-left">
                          <div className="aspect-square rounded-full bg-graphite p-2 transition-colors duration-500 group-hover:bg-ember">
                            <ProductVisual product={r} className="transition-transform duration-500 ease-out-expo group-hover:scale-110" />
                          </div>
                          <p className="mt-2 text-sm font-semibold leading-tight">{r.nome}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
