const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatPrice = (value: number) => brl.format(value);

export const discountPercent = (preco: number, promo?: number) =>
  promo && promo < preco ? Math.round((1 - promo / preco) * 100) : 0;

/** Normaliza texto para busca: minúsculas e sem acentos. */
export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
