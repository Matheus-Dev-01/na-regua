"use client";

import { useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { productById } from "@/data/products";
import { ProductVisual } from "./ProductArt";
import { PriceTag } from "./PriceTag";
import { useShop } from "./ShopProvider";
import { useDialog } from "./useDialog";

const ease = [0.16, 1, 0.3, 1] as const;

function MarketOption({
  name,
  hint,
  href,
  accent,
  index,
}: {
  name: string;
  hint: string;
  href: string | null;
  accent: string;
  index: number;
}) {
  const inner = (
    <>
      <span className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-lg text-ink" style={{ background: accent }} aria-hidden="true">
          {name[0]}
        </span>
        <span>
          <span className="block font-display text-xl tracking-tight">{name}</span>
          <span className="block text-sm text-bone/55">{href ? hint : "Link ainda não cadastrado"}</span>
        </span>
      </span>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-bone/10 transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-bone group-hover:text-ink">
        {href ? <ArrowUpRight size={20} /> : <Clock size={18} />}
      </span>
    </>
  );
  const cls = "group flex w-full items-center justify-between gap-4 rounded-[28px] bg-graphite p-4 pr-5 text-left transition-colors duration-300";
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.07, duration: 0.6, ease }}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-[#2b2b2b]`}>
          {inner}
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      ) : (
        <div className={`${cls} cursor-not-allowed opacity-60`} aria-disabled="true">
          {inner}
        </div>
      )}
    </motion.div>
  );
}

export function BuyDialog() {
  const { buyProductId, openBuy } = useShop();
  const p = buyProductId ? productById[buyProductId] : null;
  const close = useCallback(() => openBuy(null), [openBuy]);
  const ref = useDialog(!!p, close);

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          key="buy"
          className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/70 backdrop-blur-sm md:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="buy-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease }}
            className="relative w-full max-w-lg rounded-t-[36px] bg-ink p-6 pb-8 ring-1 ring-bone/10 md:rounded-[36px] md:p-8"
          >
            <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-bone/20 md:hidden" aria-hidden="true" />
            <button data-autofocus onClick={close} className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-bone/10 hover:bg-bone/20" aria-label="Fechar">
              <X size={18} />
            </button>

            <div className="flex items-center gap-4 pr-12">
              <div className="h-20 w-20 shrink-0 rounded-full bg-graphite p-1.5">
                <ProductVisual product={p} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-ash">Onde você prefere comprar?</p>
                <h2 id="buy-title" className="mt-1 font-display text-2xl leading-tight tracking-tight">
                  {p.nome}
                </h2>
                <div className="mt-1">
                  <PriceTag product={p} size="sm" />
                </div>
              </div>
            </div>

            <div className="ruler mt-6 h-[18px] text-bone/20" aria-hidden="true" />

            <div className="mt-6 flex flex-col gap-3">
              <MarketOption index={0} name="Shopee" hint="Abre o anúncio na Shopee" href={p.links.shopee} accent="#EE6A3A" />
              <MarketOption index={1} name="Mercado Livre" hint="Abre o anúncio no Mercado Livre" href={p.links.mercadoLivre} accent="#F2D64B" />
            </div>

            <p className="mt-5 text-center text-xs leading-relaxed text-bone/45">
              {p.exemplo
                ? "Produto de exemplo: os links de compra serão cadastrados em breve."
                : "Pagamento e entrega feitos pelo marketplace, com a proteção dele."}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
