"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { SLIDESHOW_DISHES, type MenuCategory } from "@/data/menu";
import { MOTION_EASE } from "@/lib/animations";

interface FoodSlideshowProps {
  onExploreCategory: (category: MenuCategory) => void;
}

const AUTO_ADVANCE_MS = 6500;

export default function FoodSlideshow({
  onExploreCategory,
}: FoodSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = SLIDESHOW_DISHES.length;

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, goNext]);

  const slide = SLIDESHOW_DISHES[index];

  return (
    <section
      id="showcase"
      className="relative w-full h-[82svh] min-h-[540px] max-h-[860px] overflow-hidden bg-[#10100F]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Signature dishes slideshow"
    >
      {/* Crossfading full-bleed photography with subtle Ken Burns zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.01 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.05, ease: "easeInOut" },
            scale: { duration: 7.2, ease: "linear" },
          }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            sizes="100vw"
            priority={index === 0}
            className="object-cover object-center"
          />
          {/* Editorial cinematic vignette for effortless legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#10100F]/92 via-[#10100F]/55 to-[#10100F]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10100F]/90 via-transparent to-[#10100F]/45"
          />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content Overlay */}
      <div className="relative z-10 h-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 flex flex-col justify-between py-12 lg:py-16">
        <div className="flex items-center justify-between">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6A34D]">
            Signature Showcase
          </p>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B9B0A4]">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </p>
        </div>

        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
            >
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D97724] mb-4">
                {slide.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2.4rem,5.4vw,4.6rem)] font-light leading-[0.98] text-[#F8F2E9]">
                {slide.title}
              </h2>
              <p className="mt-5 max-w-lg text-[15px] sm:text-base leading-relaxed text-[#B9B0A4]">
                {slide.description}
              </p>
              <button
                type="button"
                onClick={() => onExploreCategory(slide.targetCategory)}
                className="group mt-8 inline-flex items-center gap-2.5 border-b border-[#D6A34D] pb-2 text-[11px] uppercase tracking-[0.24em] text-[#F8F2E9] hover:text-[#D6A34D] transition-colors cursor-pointer"
              >
                Explore Menu
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Pagination & Controls */}
        <div className="flex items-end justify-between gap-6">
          {/* Progress Pagination Indicators */}
          <div
            className="flex items-center gap-2.5 sm:gap-3"
            role="tablist"
            aria-label="Choose slide"
          >
            {SLIDESHOW_DISHES.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${i + 1}: ${item.title}`}
                  onClick={() => setIndex(i)}
                  className="group py-2 cursor-pointer"
                >
                  <span
                    className={`block h-[2px] transition-all duration-500 ${
                      active
                        ? "w-14 sm:w-20 bg-[#D6A34D]"
                        : "w-7 sm:w-10 bg-[#F8F2E9]/25 group-hover:bg-[#F8F2E9]/55"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Manual Next / Prev Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous dish slide"
              className="h-11 w-11 inline-flex items-center justify-center border border-[#F8F2E9]/25 bg-[#10100F]/50 backdrop-blur-sm text-[#F8F2E9] hover:border-[#D6A34D] hover:text-[#D6A34D] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next dish slide"
              className="h-11 w-11 inline-flex items-center justify-center border border-[#F8F2E9]/25 bg-[#10100F]/50 backdrop-blur-sm text-[#F8F2E9] hover:border-[#D6A34D] hover:text-[#D6A34D] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
