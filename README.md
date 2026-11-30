# Na Régua — site

Vitrine da marca Na Régua. Next.js 16 + TypeScript + Tailwind CSS 4 + Motion + Lucide.

## Rodar no seu computador

Precisa do Node.js 20 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Publicar

```bash
npm run build
```

Gera a pasta `out/`, um site estático. Dá pra subir em qualquer hospedagem:
- **Vercel** (mais fácil): importe o repositório do GitHub, ela detecta o Next.js sozinha.
- **Netlify / Hostinger / outra**: envie o conteúdo de `out/`.

## Onde mexer

| O que | Arquivo |
|---|---|
| Produtos (nome, preço, oferta, links Shopee/ML, foto) | `src/data/products.ts` |
| Categorias (nome, frase, descrição) | `src/data/categories.ts` |
| Instagram, WhatsApp, e-mail, links das lojas, CNPJ | `src/data/site.ts` |
| Cores e fontes | `src/app/globals.css` (bloco `@theme`) |
| Título e descrição para o Google | `src/app/layout.tsx` |

### Adicionar um produto
Copie um bloco em `products.ts`, troque o `id` (não pode repetir) e os campos.
- `precoPromocional`: deixe de fora quando não houver oferta.
- `maisVendido`, `destaque`, `novidade`: `true` faz o produto aparecer nessas abas.
- `links.shopee` / `links.mercadoLivre`: cole o link do anúncio. Com `null`, o botão mostra "link ainda não cadastrado".
- `exemplo: true` mostra a etiqueta EXEMPLO. Tire nos produtos reais.

### Colocar foto real
Salve a foto em `public/produtos/` (PNG com fundo transparente fica melhor) e preencha
`imagem: "/produtos/nome-do-arquivo.png"`. Enquanto não houver foto, o site desenha a ilustração do campo `arte`.

## Estrutura

```
src/
  app/            layout (SEO, fontes) e página
  components/     uma seção por arquivo (Hero, Categories, Highlights, Shop, About, Footer...)
                  + ProductDetail (detalhe), BuyDialog (escolha do marketplace)
  data/           catálogo: o único lugar com conteúdo de produto
  lib/            formatação de preço e busca
```

Para um painel administrativo no futuro: troque a importação de `products` por uma
chamada a um banco (Supabase, Firebase...) que devolva o mesmo formato `Product` de `src/data/types.ts`.
O resto do site não muda.

## Acessibilidade e movimento
- Quem ativa "reduzir movimento" no sistema vê o site sem as animações.
- Janelas fecham com Esc e o foco do teclado fica preso dentro delas.
