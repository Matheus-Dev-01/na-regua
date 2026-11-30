import type { NextConfig } from "next";

// output: "export" gera um site estático (pasta /out) que pode ir para
// qualquer hospedagem (Vercel, Netlify, Hostinger...). Se um dia houver
// painel administrativo com API, basta remover esta linha.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Só para a prévia publicada no Claude: caminhos relativos para os arquivos.
  ...(process.env.PREVIEW ? { assetPrefix: "./" } : {}),
};

export default nextConfig;
