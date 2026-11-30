"use client";

import { MotionConfig } from "motion/react";
import { About } from "@/components/About";
import { BuyDialog } from "@/components/BuyDialog";
import { Categories } from "@/components/Categories";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Marquee } from "@/components/Marquee";
import { Nav } from "@/components/Nav";
import { ProductDetail } from "@/components/ProductDetail";
import { Shop } from "@/components/Shop";
import { ShopProvider } from "@/components/ShopProvider";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <ShopProvider>
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Categories />
          <Highlights />
          <div className="bg-bone">
            <div className="rounded-t-[40px] bg-ink md:rounded-t-[72px]">
              <Shop />
              <Marquee reverse className="text-bone" />
              <About />
            </div>
          </div>
        </main>
        <Footer />
        <ProductDetail />
        <BuyDialog />
      </ShopProvider>
    </MotionConfig>
  );
}
