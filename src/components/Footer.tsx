"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "@/data/site";
import { LogoMark } from "./Logo";
import { useShop, type Filter } from "./ShopProvider";

function ExtLink({ href, children }: { href: string | null; children: React.ReactNode }) {
  if (!href) {
    return (
      <span className="text-bone/40">
        {children} <span className="text-[10px] uppercase tracking-[0.2em]">em breve</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-bone/80 transition-colors hover:text-ember">
      {children}
    </a>
  );
}

export function Footer() {
  const { goToFilter } = useShop();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["40%", "0%"]);

  const nav: { label: string; filter?: Filter; href?: string }[] = [
    { label: "Cabelo", filter: "cabelo" },
    { label: "Barba", filter: "barba" },
    { label: "Acessórios", filter: "acessorios" },
    { label: "Ofertas", filter: "ofertas" },
    { label: "Sobre", href: "#sobre" },
  ];

  return (
    <footer ref={ref} className="relative overflow-hidden bg-graphite pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <LogoMark className="h-12 w-12" />
          <p className="mt-6 max-w-xs font-serif text-2xl italic leading-snug text-bone/85">Testado na cadeira. Vendido pra você.</p>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-2">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.26em] text-ash">Loja</p>
          <ul className="space-y-2.5">
            {nav.map((n) => (
              <li key={n.label}>
                <button
                  onClick={() => (n.filter ? goToFilter(n.filter) : document.querySelector(n.href!)?.scrollIntoView({ behavior: "smooth" }))}
                  className="text-bone/80 transition-colors hover:text-ember"
                >
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.26em] text-ash">Onde comprar</p>
          <ul className="space-y-2.5">
            <li><ExtLink href={site.lojaShopee}>Shopee</ExtLink></li>
            <li><ExtLink href={site.lojaMercadoLivre}>Mercado Livre</ExtLink></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.26em] text-ash">Contato</p>
          <ul className="space-y-2.5">
            <li><ExtLink href={site.instagram}>Instagram</ExtLink></li>
            <li><ExtLink href={site.whatsapp}>WhatsApp</ExtLink></li>
            <li><ExtLink href={site.email ? `mailto:${site.email}` : null}>E-mail</ExtLink></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-wrap justify-between gap-3 px-5 text-xs text-bone/45 md:px-8">
        <span>
          © {new Date().getFullYear()} Na Régua · Uma linha da Barbearia Almeida · {site.cidade}
          {site.cnpj ? ` · CNPJ ${site.cnpj}` : ""}
        </span>
        <span>Produtos e preços desta versão são demonstrativos.</span>
      </div>

      <div className="ruler mx-auto mt-8 h-[18px] max-w-7xl text-bone/20" aria-hidden="true" />

      <motion.div style={{ y }} className="select-none whitespace-nowrap text-center font-display text-[15.5vw] leading-[0.78] tracking-[-0.06em] text-bone" aria-hidden="true">
        NA RÉGUA
      </motion.div>
    </footer>
  );
}
