"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { RESTAURANT_CONFIG } from "@/data/restaurant";
import { MOTION_EASE } from "@/lib/animations";

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-56 h-56 rounded-full border border-[#D6A34D]/20 animate-pulse bg-[radial-gradient(circle,rgba(217,119,36,0.14)_0%,transparent_70%)]" />
    </div>
  ),
});

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToSlideshow = () => {
    document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#10100F] flex flex-col justify-between pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-12"
    >
      {/* Subtle ambient background warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[68vw] max-w-[920px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(217,119,36,0.14)_0%,rgba(214,163,77,0.05)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-[-12%] w-[52vw] max-w-[680px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(214,163,77,0.07)_0%,transparent_65%)] blur-3xl"
      />

      {/* Main Content Split */}
      <div className="relative z-10 my-auto mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-4">
        {/* Left: Editorial Headline & CTAs */}
        <div className="lg:col-span-6 xl:col-span-5 text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: MOTION_EASE.editorial }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-[1px] w-8 bg-[#D6A34D]" aria-hidden="true" />
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#D6A34D] font-medium">
              {RESTAURANT_CONFIG.tagline}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.12,
              ease: MOTION_EASE.editorial,
            }}
            className="font-serif font-light text-[#F8F2E9] text-[clamp(3.1rem,6.8vw,6rem)] leading-[0.94] tracking-[-0.02em] uppercase"
          >
            <span className="block">{RESTAURANT_CONFIG.heroHeadingLines[0]}</span>
            <span className="block italic text-[#D6A34D] font-normal mt-1">
              {RESTAURANT_CONFIG.heroHeadingLines[1]}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.26,
              ease: MOTION_EASE.editorial,
            }}
            className="mt-7 max-w-md text-[15px] sm:text-base leading-relaxed text-[#B9B0A4] font-light"
          >
            {RESTAURANT_CONFIG.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.38,
              ease: MOTION_EASE.editorial,
            }}
            className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToMenu}
              className="group inline-flex items-center gap-2.5 bg-[#D97724] hover:bg-[#c86919] text-[#10100F] text-[11px] font-semibold uppercase tracking-[0.2em] px-5 sm:px-7 py-3.5 sm:py-4 transition-all duration-300 hover:shadow-[0_0_28px_rgba(217,119,36,0.4)] cursor-pointer"
            >
              Explore Our Menu
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOrderClick}
              className="group inline-flex items-center gap-2 border border-[#D6A34D]/55 hover:border-[#D6A34D] text-[#F8F2E9] hover:text-[#D6A34D] text-[11px] font-medium uppercase tracking-[0.2em] px-5 sm:px-7 py-3.5 sm:py-4 transition-all duration-300 cursor-pointer"
            >
              Order Now
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Right: Interactive 3D Biriyani Platter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease: MOTION_EASE.editorial }}
          className="lg:col-span-6 xl:col-span-7 relative h-[280px] sm:h-[430px] lg:h-[600px] xl:h-[680px] w-full order-1 lg:order-2"
        >
          <Hero3D />
          <p className="pointer-events-none hidden sm:block absolute bottom-2 right-4 text-[10px] uppercase tracking-[0.24em] text-[#B9B0A4]/65">
            Move cursor to tilt platter
          </p>
        </motion.div>
      </div>

      {/* Bottom editorial bar & scroll cue */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-6 flex items-center justify-between border-t border-[#F8F2E9]/8">
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-[#B9B0A4]">
          <span>South Indian Craft</span>
          <span className="hidden sm:inline text-[#D6A34D]/50">•</span>
          <span className="hidden sm:inline">Salem & Coimbatore</span>
        </div>

        <button
          type="button"
          onClick={scrollToSlideshow}
          className="group inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-[#B9B0A4] hover:text-[#D6A34D] transition-colors cursor-pointer"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
        </button>
      </div>
    </section>
  );
}
