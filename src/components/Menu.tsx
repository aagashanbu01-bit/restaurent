"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from "@/data/menu";
import { MOTION_EASE } from "@/lib/animations";

interface MenuProps {
  activeCategory: MenuCategory;
  onCategoryChange: (cat: MenuCategory) => void;
  onInquireDish: (dishName: string) => void;
}

export default function Menu({
  activeCategory,
  onCategoryChange,
  onInquireDish,
}: MenuProps) {
  return (
    <section id="menu" className="relative bg-[#10100F] py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#F8F2E9]/10">
          <div data-reveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-[#D6A34D]" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6A34D]">
                Signature Menu
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.98] text-[#F8F2E9] uppercase">
              Curated{" "}
              <span className="italic font-normal text-[#D6A34D]">
                Flavours
              </span>
            </h2>
          </div>

          <p
            data-reveal
            data-reveal-delay="0.1"
            className="max-w-md text-sm leading-relaxed text-[#B9B0A4]"
          >
            Explore representative highlights across our kitchen. Current
            availability and verified dish pricing are confirmed directly when
            you order or visit.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 no-scrollbar"
          role="tablist"
          aria-label="Filter menu by category"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`relative shrink-0 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 cursor-pointer ${
                  active
                    ? "text-[#10100F] font-semibold"
                    : "text-[#B9B0A4] hover:text-[#F8F2E9] border border-[#F8F2E9]/12 hover:border-[#D6A34D]/45"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ duration: 0.22, ease: MOTION_EASE.editorial }}
                    className="absolute inset-0 bg-[#D6A34D]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Grid — keeps images mounted for instant, flash-free category switching */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14">
          {MENU_ITEMS.map((item) => {
            const visible =
              activeCategory === "All" || item.category === activeCategory;
            return (
              <article
                key={item.id}
                hidden={!visible}
                className={`group flex-col sm:flex-row gap-6 pb-10 border-b border-[#F8F2E9]/10 transition-opacity duration-300 ${
                  visible ? "flex opacity-100" : "hidden opacity-0"
                }`}
              >
                {/* Dish Photography */}
                <div className="relative w-full sm:w-44 md:w-40 lg:w-48 aspect-[4/3] sm:aspect-square shrink-0 overflow-hidden bg-[#191817]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, 192px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#10100F]/35 via-transparent to-transparent"
                  />
                </div>

                {/* Dish Copy */}
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#D97724]">
                        {item.category}
                      </span>
                      {item.tag && (
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#B9B0A4]/80">
                          {item.tag}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl lg:text-[26px] font-normal text-[#F8F2E9] group-hover:text-[#D6A34D] transition-colors leading-snug">
                        {item.name}
                      </h3>
                      {typeof item.price === "number" && (
                        <span className="shrink-0 font-serif text-xl text-[#D6A34D]">
                          {item.currency ?? "₹"}
                          {item.price}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#B9B0A4] font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 pt-3">
                    <span className="text-[11px] text-[#B9B0A4]/70 italic">
                      {typeof item.price === "number"
                        ? "Verified price"
                        : "Price confirmed at branch"}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInquireDish(item.name)}
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#D6A34D] hover:text-[#F8F2E9] transition-colors cursor-pointer"
                    >
                      Inquire
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-xs text-[#B9B0A4]/70 text-center">
          Note: Menu entries and imagery shown above are editable showcase
          placeholders pending final verified menu and photography from Salem VS
          Biriyani.
        </p>
      </div>
    </section>
  );
}
