"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { CategoryId } from "@/data/types";

export type Filter = "todos" | CategoryId | "ofertas";

interface ShopState {
  filter: Filter;
  query: string;
  openProductId: string | null;
  buyProductId: string | null;
  setQuery: (q: string) => void;
  /** Troca o filtro e rola até a vitrine. */
  goToFilter: (f: Filter) => void;
  setFilter: (f: Filter) => void;
  openProduct: (id: string | null) => void;
  openBuy: (id: string | null) => void;
}

const ShopContext = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("todos");
  const [query, setQuery] = useState("");
  const [openProductId, openProduct] = useState<string | null>(null);
  const [buyProductId, openBuy] = useState<string | null>(null);

  const goToFilter = useCallback((f: Filter) => {
    setFilter(f);
    setQuery("");
    document.getElementById("vitrine")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const value = useMemo(
    () => ({ filter, query, openProductId, buyProductId, setQuery, goToFilter, setFilter, openProduct, openBuy }),
    [filter, query, openProductId, buyProductId, goToFilter],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop precisa estar dentro de <ShopProvider>");
  return ctx;
}
