import type { Product } from "./types";

/**
 * CATÁLOGO CENTRAL DA NA RÉGUA
 * ----------------------------------------------------------------
 * Todo o site lê daqui. Para adicionar um produto, copie um bloco,
 * mude o `id` e os campos. Para remover, apague o bloco.
 *
 * ATENÇÃO: todos os produtos abaixo são EXEMPLOS (exemplo: true),
 * com nomes, preços e descrições demonstrativos. Os links estão
 * como null até vocês cadastrarem os anúncios reais.
 */
export const products: Product[] = [
  {
    id: "pomada-matte",
    nome: "Pomada Matte",
    categoria: "cabelo",
    descricao: "Fixação forte, acabamento seco, zero brilho.",
    descricaoCompleta:
      "Para quem quer o cabelo no lugar o dia inteiro sem parecer que passou nada. Textura firme que amolece no calor da mão e sai com água.",
    caracteristicas: ["Fixação forte", "Efeito seco", "Sai com água", "Pote de 80 g"],
    preco: 39.9,
    precoPromocional: 34.9,
    arte: { tipo: "pomada", cor: "#D66A36", rotulo: "MATTE" },
    maisVendido: true,
    destaque: true,
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "pomada-brilho",
    nome: "Pomada Brilho Clássico",
    categoria: "cabelo",
    descricao: "O penteado de barbearia antiga, com brilho na medida.",
    descricaoCompleta:
      "Base aquosa, fácil de pentear e de refazer ao longo do dia. Pensada para topetes, laterais penteadas e risco marcado.",
    caracteristicas: ["Fixação média", "Brilho alto", "Base aquosa", "Pote de 80 g"],
    preco: 36.9,
    arte: { tipo: "pomada", cor: "#202020", rotulo: "BRILHO" },
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "po-texturizador",
    nome: "Pó Texturizador",
    categoria: "cabelo",
    descricao: "Volume na raiz em segundos, sem peso.",
    descricaoCompleta:
      "Polvilhe na raiz do cabelo seco e bagunce com os dedos. Dá corpo a cabelos finos e segura o penteado despojado.",
    caracteristicas: ["Volume instantâneo", "Efeito seco", "Frasco de 10 g"],
    preco: 32.9,
    arte: { tipo: "po", cor: "#F2EFE9", rotulo: "PÓ" },
    novidade: true,
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "gel-forte",
    nome: "Gel Fixação Forte",
    categoria: "cabelo",
    descricao: "Segura o penteado molhado ou seco.",
    descricaoCompleta:
      "Gel transparente que não descama. Use com o cabelo úmido para efeito molhado ou seque com secador para fixação máxima.",
    caracteristicas: ["Fixação extra forte", "Não descama", "Bisnaga de 200 g"],
    preco: 24.9,
    precoPromocional: 21.9,
    arte: { tipo: "gel", cor: "#D66A36", rotulo: "GEL" },
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "shampoo-diario",
    nome: "Shampoo Uso Diário",
    categoria: "cabelo",
    descricao: "Limpa sem ressecar, para lavar todo dia.",
    descricaoCompleta:
      "Fórmula suave pensada para quem lava o cabelo diariamente e usa pomada. Remove resíduo de finalizador sem deixar o fio áspero.",
    caracteristicas: ["Uso diário", "Remove resíduos de pomada", "Frasco de 250 ml"],
    preco: 34.9,
    arte: { tipo: "frasco", cor: "#101010", rotulo: "SHAMPOO" },
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "condicionador",
    nome: "Condicionador Leve",
    categoria: "cabelo",
    descricao: "Fio macio e fácil de pentear, sem pesar.",
    descricaoCompleta:
      "Desembaraça e deixa o cabelo fácil de modelar. Leve o suficiente para não atrapalhar a fixação da pomada depois.",
    caracteristicas: ["Toque leve", "Facilita o penteado", "Frasco de 250 ml"],
    preco: 34.9,
    arte: { tipo: "frasco", cor: "#888888", rotulo: "COND." },
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "oleo-barba",
    nome: "Óleo para Barba Madeira",
    categoria: "barba",
    descricao: "Barba macia, com brilho e perfume amadeirado.",
    descricaoCompleta:
      "Algumas gotas na palma, espalhe pela barba e penteie. Hidrata os fios, reduz o aspecto de palha e deixa um perfume discreto de madeira.",
    caracteristicas: ["Hidrata e dá brilho", "Perfume amadeirado", "Conta-gotas", "Frasco de 30 ml"],
    preco: 44.9,
    arte: { tipo: "oleo", cor: "#D66A36", rotulo: "ÓLEO" },
    maisVendido: true,
    destaque: true,
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "balm-barba",
    nome: "Balm Modelador",
    categoria: "barba",
    descricao: "Doma os fios rebeldes e dá forma ao contorno.",
    descricaoCompleta:
      "Manteiga leve que penteia e segura a barba no formato. Ideal para barbas médias e longas que insistem em ir para todo lado.",
    caracteristicas: ["Modela e hidrata", "Fixação leve", "Lata de 60 g"],
    preco: 39.9,
    precoPromocional: 33.9,
    arte: { tipo: "balm", cor: "#202020", rotulo: "BALM" },
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "shampoo-barba",
    nome: "Shampoo para Barba",
    categoria: "barba",
    descricao: "Limpeza feita para o fio da barba e a pele do rosto.",
    descricaoCompleta:
      "Mais suave que um shampoo de cabelo comum. Limpa a barba sem repuxar a pele por baixo dela.",
    caracteristicas: ["Suave para o rosto", "Espuma cremosa", "Frasco de 120 ml"],
    preco: 29.9,
    arte: { tipo: "frasco", cor: "#D66A36", rotulo: "BARBA" },
    novidade: true,
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "kit-barba",
    nome: "Kit Barba Alinhada",
    categoria: "barba",
    descricao: "Óleo, balm e pente de madeira numa caixa só.",
    descricaoCompleta:
      "O ritual completo montado pelo barbeiro: óleo para hidratar, balm para dar forma e pente de madeira para alinhar. Vem em caixa pronta para presente.",
    caracteristicas: ["Óleo 30 ml", "Balm 60 g", "Pente de madeira", "Caixa para presente"],
    preco: 119.9,
    precoPromocional: 99.9,
    arte: { tipo: "kit", cor: "#D66A36", rotulo: "KIT" },
    destaque: true,
    maisVendido: true,
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "pente-madeira",
    nome: "Pente de Madeira Duplo",
    categoria: "acessorios",
    descricao: "Dentes largos e finos, para barba e cabelo.",
    descricaoCompleta:
      "Madeira polida que não gera estática. Lado largo para desembaraçar, lado fino para alinhar a barba e o penteado.",
    caracteristicas: ["Madeira polida", "Antiestático", "Dois espaçamentos"],
    preco: 24.9,
    arte: { tipo: "pente", cor: "#B07A4A" },
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "escova-cerdas",
    nome: "Escova de Cerdas Naturais",
    categoria: "acessorios",
    descricao: "Espalha o óleo e penteia a barba de uma vez.",
    descricaoCompleta:
      "Cerdas firmes que distribuem o óleo e o balm por igual e ajudam a treinar a direção dos fios da barba.",
    caracteristicas: ["Cerdas naturais", "Cabo de madeira", "Cabe no bolso"],
    preco: 39.9,
    arte: { tipo: "escova", cor: "#202020" },
    novidade: true,
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
  {
    id: "borrifador",
    nome: "Borrifador Névoa Contínua",
    categoria: "acessorios",
    descricao: "A névoa fina que o barbeiro usa na cadeira.",
    descricaoCompleta:
      "Um aperto, vários segundos de névoa uniforme. Umedece o cabelo por igual antes de pentear ou modelar.",
    caracteristicas: ["Névoa contínua", "300 ml", "Gatilho macio"],
    preco: 29.9,
    precoPromocional: 26.9,
    arte: { tipo: "borrifador", cor: "#101010" },
    links: { shopee: null, mercadoLivre: null },
    exemplo: true,
  },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p])) as Record<string, Product>;
