"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Search, X } from "lucide-react";
import { products } from "@/data/products";
import { categories, categoryById } from "@/data/categories";
import type { Product } from "@/data/types";
import { normalize } from "@/lib/format";
import { ProductVisual } from "./ProductArt";
import { ExampleBadge, PriceTag } from "./PriceTag";
import { SplitTitle } from "./Reveal";
import { useShop, type Filter } from "./ShopProvider";

const filters: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  ...categories.map((c) => ({ id: c.id as Filter, label: c.nome })),
  { id: "ofertas", label: "Ofertas" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function ProductCard({ p, index }: { p: Product; index: number }) {
  const { openProduct, openBuy } = useShop();
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay: Math.min(index, 8) * 0.04, ease }}
      className="group relative lg:[&:nth-child(4n+2)]:mt-16 lg:[&:nth-child(4n+4)]:mt-16"
    >
      <button onClick={() => openProduct(p.id)} className="block w-full text-left" aria-label={`Ver detalhes: ${p.nome}`}>
        <div className="relative aspect-[4/5]">
          <div className="absolute inset-x-[6%] bottom-[4%] top-[14%] rounded-[999px] bg-graphite transition-all duration-700 ease-out-expo group-hover:inset-x-0 group-hover:top-[6%] group-hover:rounded-[36px] group-hover:bg-[#2a2a2a]" />
          <motion.div layoutId={`art-${p.id}`} className="absolute inset-[10%] transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:scale-[1.08]">
            <ProductVisual product={p} className="drop-shadow-[0_30px_30px_rgba(0,0,0,.5)]" />
          </motion.div>
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {p.precoPromocional && <span className="rounded-full bg-ember px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">Oferta</span>}
            {p.novidade && <span className="rounded-full bg-bone px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">Novo</span>}
          </div>
          <span className="absolute bottom-3 right-3 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-bone text-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
            <Plus size={20} />
          </span>
        </div>
      </button>
      <div className="mt-4 px-1">
        <div className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-ash">
          {categoryById[p.categoria].nome}
          {p.exemplo && <ExampleBadge />}
        </div>
        <button onClick={() => openProduct(p.id)} className="text-left">
          <h3 className="font-display text-lg leading-tight tracking-tight transition-colors group-hover:text-ember md:text-xl">{p.nome}</h3>
        </button>
        <p className="mt-1 line-clamp-2 text-sm text-bone/55">{p.descricao}</p>
        <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <PriceTag product={p} size="sm" />
          <button
            onClick={() => openBuy(p.id)}
            className="group/buy relative overflow-hidden rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-bone ring-1 ring-bone/25 transition-[box-shadow,color] duration-300 hover:text-ink hover:ring-ember"
          >
            <span className="relative z-10">Comprar</span>
            <span className="absolute inset-0 -z-0 scale-0 rounded-full bg-ember transition-transform duration-500 ease-out-expo group-hover/buy:scale-100" />
          </button>
        </div>
      </div>
    </motion.li>
  );
}

export function Shop() {
  const { filter, setFilter, query, setQuery } = useShop();

  const list = useMemo(() => {
    const q = normalize(query.trim());
    return products.filter((p) => {
      const byFilter = filter === "todos" ? true : filter === "ofertas" ? !!p.precoPromocional : p.categoria === filter;
      if (!byFilter) return false;
      if (!q) return true;
      const hay = normalize([p.nome, p.descricao, categoryById[p.categoria].nome, ...p.caracteristicas].join(" "));
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
  }, [filter, query]);

  return (
    <section id="vitrine" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-[15vw] leading-[0.85] tracking-[-0.05em] md:text-8xl lg:text-[124px]">
          <SplitTitle text="Vitrine" />
        </h2>

        <div className="flex flex-col gap-5 lg:items-end">
          <label className="group relative flex w-full items-center lg:w-80">
            <span className="sr-only">Buscar produto</span>
            <Search className="pointer-events-none absolute left-0 text-bone/50" size={18} />
            <input
              id="busca"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar: pomada, óleo, pente..."
              className="w-full bg-transparent py-3 pl-8 pr-8 text-base text-bone placeholder:text-bone/35 focus:outline-none"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-0 text-bone/60 hover:text-bone" aria-label="Limpar busca">
                <X size={18} />
              </button>
            )}
            <span className="ruler absolute inset-x-0 bottom-0 h-[18px] text-bone/25" aria-hidden="true" />
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-500 ease-out-expo group-focus-within:scale-x-100" aria-hidden="true" />
          </label>

          <div role="tablist" aria-label="Filtrar por categoria" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  filter === f.id ? "text-ink" : "text-bone/60 hover:text-bone"
                }`}
              >
                {filter === f.id && (
                  <motion.span layoutId="shop-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 text-xs font-semibold uppercase tracking-[0.28em] text-ash" aria-live="polite">
        {list.length} {list.length === 1 ? "produto" : "produtos"}
        {query && <> para &ldquo;{query}&rdquo;</>}
      </p>

      <motion.ul layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.ul>

      {list.length === 0 && (
        <div className="py-20 text-center">
          <p className="font-serif text-4xl italic">Nada na régua com esse nome.</p>
          <button
            onClick={() => {
              setQuery("");
              setFilter("todos");
            }}
            className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-ember underline-offset-4 hover:underline"
          >
            Ver todos os produtos
          </button>
        </div>
      )}
    </section>
  );
}
