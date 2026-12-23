"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_STORIES, type MenuCategory } from "@/data/menu";

interface FeaturedDishesProps {
  onExploreCategory: (category: MenuCategory) => void;
}

export default function FeaturedDishes({
  onExploreCategory,
}: FeaturedDishesProps) {
  const [first, second, third] = FEATURED_STORIES;

  return (
    <section
      id="experience"
      className="relative bg-[#191817] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-[#D6A34D]" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6A34D]">
                The Culinary Experience
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.98] text-[#F8F2E9] uppercase">
              Crafted for{" "}
              <span className="italic font-normal text-[#D6A34D]">
                the Senses
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#B9B0A4]">
            A visual glimpse into the aroma, textures, and flame behind every
            table spread.
          </p>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="space-y-20 lg:space-y-28">
          {/* Row 1: Large offset hero frame + caption */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div
              data-reveal
              className="lg:col-span-8 relative aspect-[16/10] overflow-hidden bg-[#10100F]"
            >
              <div
                data-parallax="24"
                className="relative w-full h-[112%] -top-[6%]"
              >
                <Image
                  src={first.image}
                  alt={first.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div data-reveal data-reveal-delay="0.1" className="lg:col-span-4">
              <span className="font-serif italic text-3xl text-[#D6A34D]/80">
                {first.index}
              </span>
              <p className="mt-2 text-[10px] uppercase tracking-[0.26em] text-[#D97724]">
                {first.subtitle}
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#F8F2E9] leading-tight">
                {first.title}
              </h3>
              <p className="mt-5 text-[15px] leading-relaxed text-[#B9B0A4] font-light">
                {first.description}
              </p>
              <button
                type="button"
                onClick={() => onExploreCategory(first.category)}
                className="group mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#D6A34D] hover:text-[#F8F2E9] transition-colors cursor-pointer"
              >
                View Biriyani
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Row 2: Reversed asymmetric dual editorial pairing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Smaller square spice story */}
            <div
              data-reveal
              className="lg:col-span-5 lg:mt-16 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#10100F]">
                <div
                  data-parallax="18"
                  className="relative w-full h-[112%] -top-[6%]"
                >
                  <Image
                    src={second.image}
                    alt={second.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-7">
                <span className="font-serif italic text-2xl text-[#D6A34D]/80">
                  {second.index}
                </span>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.26em] text-[#D97724]">
                  {second.subtitle}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light text-[#F8F2E9]">
                  {second.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#B9B0A4] font-light max-w-md">
                  {second.description}
                </p>
              </div>
            </div>

            {/* Larger offset ember grill story */}
            <div
              data-reveal
              data-reveal-delay="0.12"
              className="lg:col-span-7 flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#10100F]">
                <div
                  data-parallax="26"
                  className="relative w-full h-[112%] -top-[6%]"
                >
                  <Image
                    src={third.image}
                    alt={third.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="max-w-md">
                  <span className="font-serif italic text-2xl text-[#D6A34D]/80">
                    {third.index}
                  </span>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.26em] text-[#D97724]">
                    {third.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#F8F2E9]">
                    {third.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#B9B0A4] font-light">
                    {third.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onExploreCategory(third.category)}
                  className="group shrink-0 inline-flex items-center gap-2 border-b border-[#D6A34D]/60 pb-2 text-[11px] uppercase tracking-[0.24em] text-[#F8F2E9] hover:text-[#D6A34D] hover:border-[#D6A34D] transition-colors cursor-pointer"
                >
                  Explore Grills
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
