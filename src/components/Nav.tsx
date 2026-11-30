"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { Logo, LogoMark } from "./Logo";
import { useShop, type Filter } from "./ShopProvider";

type Item = { label: string; filter?: Filter; href?: string };

const items: Item[] = [
  { label: "Início", href: "#inicio" },
  { label: "Cabelo", filter: "cabelo" },
  { label: "Barba", filter: "barba" },
  { label: "Acessórios", filter: "acessorios" },
  { label: "Ofertas", filter: "ofertas" },
  { label: "Sobre", href: "#sobre" },
];

export function Nav() {
  const { goToFilter, filter } = useShop();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string>("inicio");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setCompact(y > 80);
    setHidden(y > 600 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  // Qual seção está na tela, para marcar o item ativo.
  useEffect(() => {
    const ids = ["inicio", "categorias", "destaques", "vitrine", "sobre"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (it: Item) => {
    if (it.href === "#inicio") return section === "inicio";
    if (it.href === "#sobre") return section === "sobre";
    return section === "vitrine" && it.filter === filter;
  };

  const go = (it: Item) => {
    setOpen(false);
    if (it.filter) goToFilter(it.filter);
    else if (it.href) document.querySelector(it.href)?.scrollIntoView({ behavior: "smooth" });
  };

  const focusSearch = () => {
    setOpen(false);
    document.getElementById("vitrine")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("busca")?.focus({ preventScroll: true }), 700);
  };

  return (
    <>
      {/* Barra de progresso em forma de régua */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1.5 text-bone/25" aria-hidden="true">
        <motion.div className="h-full origin-left bg-ember" style={{ scaleX: progress }} />
      </div>

      <motion.header
        className="fixed inset-x-0 top-3 z-40 flex justify-center px-3"
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.nav
          aria-label="Principal"
          layout
          className={`flex items-center gap-2 rounded-full transition-colors duration-500 ${
            compact ? "bg-ink/70 py-2 pl-3 pr-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,.8)] backdrop-blur-xl" : "w-full max-w-7xl bg-transparent px-4 py-3"
          }`}
        >
          <a href="#inicio" onClick={(e) => { e.preventDefault(); go(items[0]); }} className="mr-auto shrink-0 rounded-full" aria-label="Na Régua, início">
            {compact ? <LogoMark className="h-8 w-8" /> : <Logo />}
          </a>

          <ul className={`hidden items-center lg:flex ${compact ? "mx-2" : "mx-auto"}`}>
            {items.map((it) => (
              <li key={it.label} className="relative">
                <button
                  onClick={() => go(it)}
                  className="relative px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-bone/70 transition-colors hover:text-bone"
                  aria-current={isActive(it) ? "true" : undefined}
                >
                  {it.label}
                  {isActive(it) && (
                    <motion.span
                      layoutId="nav-tick"
                      className="absolute inset-x-3.5 -bottom-0.5 flex h-2 items-end justify-between"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    >
                      <span className="h-2 w-px bg-ember" />
                      <span className="h-1 w-px bg-ember" />
                      <span className="h-2 w-px bg-ember" />
                      <span className="absolute inset-x-0 bottom-0 h-px bg-ember" />
                    </motion.span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={focusSearch}
              className="grid h-10 w-10 place-items-center rounded-full text-bone/80 transition hover:bg-bone/10 hover:text-bone"
              aria-label="Buscar produtos"
            >
              <Search size={18} />
            </button>
            <button
              onClick={() => goToFilter("todos")}
              className="group relative hidden overflow-hidden rounded-full bg-bone px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] text-ink sm:block"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-bone">Comprar</span>
              <span className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
            </button>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full bg-bone/10 text-bone lg:hidden"
              aria-label="Abrir menu"
              aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* Menu do celular: tela cheia, tipografia grande */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-ink px-6 pb-8 pt-5 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-bone/10" aria-label="Fechar menu">
                <X size={22} />
              </button>
            </div>
            <ul className="mt-12 flex flex-1 flex-col gap-1">
              {items.map((it, i) => (
                <motion.li
                  key={it.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button onClick={() => go(it)} className="group flex w-full items-baseline gap-4 py-1.5 text-left">
                    <span className="w-6 font-sans text-xs text-ash">0{i + 1}</span>
                    <span className="font-display text-[13vw] leading-[0.95] tracking-tight transition-colors group-hover:text-ember">{it.label}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
            <button onClick={focusSearch} className="flex items-center gap-3 border-t border-bone/10 pt-6 text-bone/80">
              <Search size={18} /> Buscar um produto
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
