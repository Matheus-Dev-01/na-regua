import { discountPercent, formatPrice } from "@/lib/format";
import type { Product } from "@/data/types";

export function PriceTag({ product, size = "md", tone = "light" }: { product: Product; size?: "sm" | "md" | "lg"; tone?: "light" | "dark" }) {
  const promo = product.precoPromocional;
  const off = discountPercent(product.preco, promo);
  const main = promo && off ? promo : product.preco;
  const big = size === "lg" ? "text-5xl md:text-6xl" : size === "md" ? "text-2xl" : "text-lg";
  const muted = tone === "light" ? "text-bone/45" : "text-ash-dark";
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className={`font-display tracking-tight ${big}`}>{formatPrice(main)}</span>
      {off > 0 && (
        <>
          <span className={`text-sm line-through ${muted}`}>
            <span className="sr-only">De </span>
            {formatPrice(product.preco)}
          </span>
          <span className="rounded-full bg-ember px-2 py-0.5 text-[11px] font-bold text-ink">-{off}%</span>
        </>
      )}
    </div>
  );
}

export function ExampleBadge({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] ${
        tone === "light" ? "bg-bone/10 text-bone/70" : "bg-ink/10 text-ink/70"
      }`}
      title="Produto demonstrativo"
    >
      Exemplo
    </span>
  );
}
