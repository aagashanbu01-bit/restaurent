"use client";

import Image from "next/image";
import { RESTAURANT_CONFIG } from "@/data/restaurant";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#191817] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left: Editorial Restaurant Photography with subtle parallax */}
          <div className="lg:col-span-6 relative" data-reveal>
            <div className="relative aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] overflow-hidden bg-[#10100F]">
              <div
                data-parallax="26"
                className="relative w-full h-[112%] -top-[6%]"
              >
                <Image
                  src="/images/restaurant-interior.jpg"
                  alt="Warm dark-luxury dining interior with brass pendant lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10100F]/60 via-transparent to-transparent"
              />
            </div>

            {/* Subtle overlapping architectural frame caption */}
            <div className="hidden sm:flex absolute -bottom-6 -right-6 lg:-right-10 bg-[#10100F] border border-[#D6A34D]/25 px-7 py-5 flex-col gap-1 max-w-[240px]">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#D6A34D]">
                Our Philosophy
              </span>
              <span className="font-serif italic text-xl text-[#F8F2E9] leading-snug">
                Honest flavour, unhurried hospitality.
              </span>
            </div>
          </div>

          {/* Right: Editorial Brand Story */}
          <div className="lg:col-span-6 lg:pl-4">
            <div
              data-reveal
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-8 bg-[#D6A34D]" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6A34D]">
                About the Restaurant
              </p>
            </div>

            <h2
              data-reveal
              data-reveal-delay="0.08"
              className="font-serif text-[clamp(2.6rem,4.8vw,4.35rem)] font-light leading-[1.0] tracking-[-0.015em] text-[#F8F2E9] uppercase"
            >
              More Than Just{" "}
              <span className="block italic font-normal text-[#D6A34D]">
                a Meal.
              </span>
            </h2>

            <div
              data-reveal
              data-reveal-delay="0.16"
              className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#B9B0A4] font-light max-w-xl"
            >
              {RESTAURANT_CONFIG.aboutParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === RESTAURANT_CONFIG.aboutParagraphs.length - 1
                      ? "text-xs italic text-[#B9B0A4]/75 pt-2 border-t border-[#F8F2E9]/10"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Minimal typographic highlights (no boxy cards) */}
            <div
              data-reveal
              data-reveal-delay="0.24"
              className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#F8F2E9]/12"
            >
              {RESTAURANT_CONFIG.aboutHighlights.map((item) => (
                <div key={item.label}>
                  <p className="font-serif text-xl text-[#F8F2E9]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B9B0A4]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
