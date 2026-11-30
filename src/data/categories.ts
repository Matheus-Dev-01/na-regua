import type { Category } from "./types";

export const categories: Category[] = [
  {
    id: "cabelo",
    nome: "Cabelo",
    chamada: "Forma, textura, fixação.",
    descricao: "Pomadas, gel, pó e lavagem. Do penteado clássico ao bagunçado de propósito.",
    arte: "pomada",
  },
  {
    id: "barba",
    nome: "Barba",
    chamada: "Alinhada até o último fio.",
    descricao: "Óleo, balm e limpeza para a barba que você deixa crescer de propósito.",
    arte: "oleo",
  },
  {
    id: "acessorios",
    nome: "Acessórios",
    chamada: "As ferramentas da cadeira.",
    descricao: "Pentes, escovas e borrifadores escolhidos por quem usa todo dia.",
    arte: "pente",
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  Category["id"],
  Category
>;
