"use client";

import { useId } from "react";
import type { Product } from "@/data/types";

/**
 * Ilustração vetorial de cada tipo de produto, no estilo da marca.
 * É usada enquanto o produto não tem foto real (campo `imagem`).
 */

const isDark = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
};

export function ProductVisual({ product, className = "" }: { product: Product; className?: string }) {
  if (product.imagem) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={product.imagem} alt={product.nome} className={`h-full w-full object-contain ${className}`} />;
  }
  return <ProductArt tipo={product.arte.tipo} cor={product.arte.cor} rotulo={product.arte.rotulo} className={className} label={product.nome} />;
}

export function ProductArt({
  tipo,
  cor,
  rotulo,
  className = "",
  label,
}: {
  tipo: Product["arte"]["tipo"];
  cor: string;
  rotulo?: string;
  className?: string;
  label?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const dark = isDark(cor);
  const ink = "#101010";
  const bone = "#F2EFE9";
  const labelBg = dark ? bone : ink;
  const labelFg = dark ? ink : bone;
  const shade = `url(#shade-${uid})`;
  const gloss = `url(#gloss-${uid})`;

  const text = (x: number, y: number, size = 15) =>
    rotulo ? (
      <text x={x} y={y} textAnchor="middle" fontFamily="Archivo Black, sans-serif" fontSize={size} fill={labelFg} letterSpacing="1">
        {rotulo}
      </text>
    ) : null;

  const brand = (x: number, y: number, color = labelFg) => (
    <g transform={`translate(${x} ${y})`} stroke={color} strokeLinecap="round">
      <path d="M-14 4h28" strokeWidth="3.2" />
      <path d="M-10 -6v6M0 -8v8M10 -6v6" strokeWidth="2.4" />
    </g>
  );

  let body: React.ReactNode;
  switch (tipo) {
    case "pomada":
    case "balm": {
      const h = tipo === "pomada" ? 64 : 44;
      const y = 196 - h;
      body = (
        <>
          <rect x="38" y={y} width="124" height={h} rx="10" fill={cor} />
          <rect x="38" y={y} width="124" height={h} rx="10" fill={shade} />
          <rect x="34" y={y - 26} width="132" height="30" rx="9" fill={tipo === "balm" ? "#B9B4AC" : ink} />
          <rect x="34" y={y - 26} width="132" height="30" rx="9" fill={gloss} />
          <rect x="54" y={y + 10} width="92" height={h - 20} rx="4" fill={labelBg} />
          {brand(100, y + 22)}
          {text(100, y + h - 14, tipo === "pomada" ? 15 : 12)}
        </>
      );
      break;
    }
    case "po":
      body = (
        <>
          <rect x="70" y="88" width="60" height="108" rx="14" fill={cor} />
          <rect x="70" y="88" width="60" height="108" rx="14" fill={shade} />
          <rect x="66" y="62" width="68" height="32" rx="8" fill={ink} />
          <circle cx="88" cy="70" r="2" fill="#444" />
          <circle cx="100" cy="70" r="2" fill="#444" />
          <circle cx="112" cy="70" r="2" fill="#444" />
          <rect x="76" y="112" width="48" height="62" rx="4" fill={labelBg} />
          {brand(100, 128)}
          {text(100, 162, 16)}
        </>
      );
      break;
    case "gel":
      body = (
        <>
          <path d="M66 40h68l-6 128H72z" fill={cor} />
          <path d="M66 40h68l-6 128H72z" fill={shade} />
          <rect x="62" y="30" width="76" height="12" rx="2" fill={cor} />
          <path d="M64 34h72" stroke="#00000033" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="70" y="166" width="60" height="30" rx="6" fill={ink} />
          <rect x="74" y="76" width="52" height="64" rx="4" fill={labelBg} />
          {brand(100, 94)}
          {text(100, 128, 16)}
        </>
      );
      break;
    case "frasco":
      body = (
        <>
          <rect x="62" y="72" width="76" height="124" rx="18" fill={cor} />
          <rect x="62" y="72" width="76" height="124" rx="18" fill={shade} />
          <rect x="84" y="50" width="32" height="26" rx="5" fill={dark ? "#2c2c2c" : ink} />
          <path d="M92 50V36h30" stroke={dark ? "#2c2c2c" : ink} strokeWidth="8" strokeLinecap="round" fill="none" />
          <rect x="70" y="104" width="60" height="70" rx="4" fill={labelBg} />
          {brand(100, 122)}
          {text(100, 160, rotulo && rotulo.length > 6 ? 9.5 : rotulo && rotulo.length > 5 ? 11 : 14)}
        </>
      );
      break;
    case "oleo":
      body = (
        <>
          <rect x="64" y="96" width="72" height="100" rx="20" fill={cor} />
          <rect x="64" y="96" width="72" height="100" rx="20" fill={shade} />
          <rect x="86" y="80" width="28" height="20" rx="3" fill={ink} />
          <path d="M90 80c0-30 20-30 20 0z" fill={ink} />
          <rect x="72" y="120" width="56" height="58" rx="4" fill={labelBg} />
          {brand(100, 136)}
          {text(100, 166, 14)}
        </>
      );
      break;
    case "pente":
      body = (
        <g transform="rotate(-18 100 120)">
          <rect x="34" y="78" width="132" height="26" rx="8" fill={cor} />
          <rect x="34" y="78" width="132" height="26" rx="8" fill={shade} />
          {Array.from({ length: 20 }, (_, i) => (
            <rect key={i} x={40 + i * 6.3} y="102" width={i < 9 ? 4 : 2.6} height={i < 9 ? 62 : 54} rx="1.5" fill={cor} />
          ))}
          {brand(100, 91, "#00000066")}
        </g>
      );
      break;
    case "escova":
      body = (
        <>
          <ellipse cx="100" cy="132" rx="68" ry="44" fill={cor} />
          <ellipse cx="100" cy="132" rx="68" ry="44" fill={shade} />
          <ellipse cx="100" cy="140" rx="58" ry="34" fill="#3a2a1d" />
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i / 36) * Math.PI * 2;
            const r = 14 + (i % 3) * 11;
            return <circle key={i} cx={100 + Math.cos(a) * r * 1.6} cy={140 + Math.sin(a) * r * 0.9} r="2.4" fill="#C9B79C" />;
          })}
          {brand(100, 106, bone)}
        </>
      );
      break;
    case "borrifador":
      body = (
        <>
          <rect x="66" y="98" width="68" height="98" rx="16" fill={cor} />
          <rect x="66" y="98" width="68" height="98" rx="16" fill={shade} />
          <rect x="84" y="80" width="32" height="22" rx="4" fill="#2c2c2c" />
          <path d="M80 80h46l14-14v-12H92c-8 0-12 6-12 12z" fill="#2c2c2c" />
          <path d="M108 80l-4 28" stroke="#2c2c2c" strokeWidth="8" strokeLinecap="round" />
          <circle cx="152" cy="60" r="3" fill="#D66A36" opacity=".6" />
          <circle cx="164" cy="54" r="2" fill="#D66A36" opacity=".4" />
          <circle cx="160" cy="68" r="2.4" fill="#D66A36" opacity=".5" />
          <rect x="76" y="124" width="48" height="50" rx="4" fill={bone} />
          {brand(100, 148, ink)}
        </>
      );
      break;
    case "kit":
      body = (
        <>
          <path d="M28 120h144v76H28z" fill={ink} />
          <path d="M28 120h144v76H28z" fill={shade} />
          <rect x="44" y="70" width="40" height="62" rx="12" fill={cor} />
          <rect x="52" y="54" width="24" height="18" rx="3" fill="#2c2c2c" />
          <rect x="92" y="98" width="60" height="30" rx="6" fill="#B9B4AC" />
          <rect x="92" y="94" width="60" height="10" rx="4" fill="#d8d3cb" />
          <path d="M28 120h144" stroke={cor} strokeWidth="4" />
          <rect x="60" y="146" width="80" height="34" rx="4" fill={bone} />
          {brand(100, 162, ink)}
        </>
      );
      break;
  }

  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label={label ?? rotulo ?? "Produto Na Régua"}>
      <defs>
        <linearGradient id={`shade-${uid}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
          <stop offset=".8" stopColor="#000" stopOpacity=".18" />
          <stop offset="1" stopColor="#000" stopOpacity=".32" />
        </linearGradient>
        <linearGradient id={`gloss-${uid}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`shadow-${uid}`}>
          <stop offset="0" stopColor="#000" stopOpacity=".45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="200" rx="80" ry="10" fill={`url(#shadow-${uid})`} />
      {body}
    </svg>
  );
}
