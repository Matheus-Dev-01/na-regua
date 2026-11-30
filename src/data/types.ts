export type CategoryId = "cabelo" | "barba" | "acessorios";

export type ArtKind =
  | "pomada"
  | "po"
  | "gel"
  | "frasco"
  | "oleo"
  | "balm"
  | "pente"
  | "escova"
  | "borrifador"
  | "kit";

export interface Category {
  id: CategoryId;
  nome: string;
  /** Frase curta usada no topo da categoria. */
  chamada: string;
  descricao: string;
  arte: ArtKind;
}

export interface Product {
  /** Identificador único (não repetir). */
  id: string;
  nome: string;
  categoria: CategoryId;
  /** Uma linha, aparece na vitrine. */
  descricao: string;
  /** Texto completo, aparece no detalhe do produto. */
  descricaoCompleta: string;
  caracteristicas: string[];
  /** Preço cheio em reais. */
  preco: number;
  /** Preço com desconto. Deixe undefined quando não houver oferta. */
  precoPromocional?: number;
  /**
   * Caminho da foto real, ex.: "/produtos/pomada-matte.jpg" (arquivo em /public/produtos).
   * Enquanto não houver foto, o site desenha a ilustração definida em `arte`.
   */
  imagem?: string;
  arte: { tipo: ArtKind; cor: string; rotulo?: string };
  destaque?: boolean;
  maisVendido?: boolean;
  novidade?: boolean;
  links: {
    /** Link do anúncio deste produto na Shopee. null = ainda não cadastrado. */
    shopee: string | null;
    /** Link do anúncio deste produto no Mercado Livre. null = ainda não cadastrado. */
    mercadoLivre: string | null;
  };
  /** true = produto demonstrativo. Remova ou troque por false nos produtos reais. */
  exemplo?: boolean;
}
