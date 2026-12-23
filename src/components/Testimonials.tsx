"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  MessageCircle,
  Quote,
  Star,
} from "lucide-react";
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from "@/data/restaurant";
import { MOTION_EASE } from "@/lib/animations";

export default function Testimonials() {
  const reviews = RESTAURANT_CONFIG.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  const hasVerifiedReviews = reviews.length > 0;

  const prev = () =>
    setActiveIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setActiveIndex((i) => (i + 1) % reviews.length);

  return (
    <section
      id="testimonials"
      className="relative bg-[#191817] py-24 sm:py-32 border-y border-[#F8F2E9]/8 overflow-hidden"
    >
      {/* Decorative subtle oversized quotation mark */}
      <Quote
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-10 w-44 h-44 text-[#D6A34D]/[0.04]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-reveal
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6A34D] mb-4">
            Guest Impressions
          </p>
          <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4rem)] font-light text-[#F8F2E9] leading-[1.02] uppercase">
            Words from{" "}
            <span className="italic font-normal text-[#D6A34D]">Our Table</span>
          </h2>
        </div>

        {hasVerifiedReviews ? (
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={reviews[activeIndex].id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
                className="text-center border border-[#D6A34D]/20 bg-[#10100F] px-6 sm:px-12 py-12"
              >
                <div className="flex items-center justify-center gap-1 mb-6">
                  {Array.from({ length: reviews[activeIndex].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#D6A34D] text-[#D6A34D]"
                      />
                    )
                  )}
                </div>
                <p className="font-serif italic text-2xl sm:text-3xl leading-relaxed text-[#F8F2E9]">
                  “{reviews[activeIndex].text}”
                </p>
                <footer className="mt-8">
                  <p className="text-xs uppercase tracking-[0.26em] text-[#D6A34D]">
                    {reviews[activeIndex].author}
                  </p>
                  <p className="text-[11px] text-[#B9B0A4] mt-1">
                    Verified via {reviews[activeIndex].source}
                    {reviews[activeIndex].dateLabel
                      ? ` • ${reviews[activeIndex].dateLabel}`
                      : ""}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {reviews.length > 1 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous review"
                  className="h-11 w-11 inline-flex items-center justify-center border border-[#F8F2E9]/20 hover:border-[#D6A34D] hover:text-[#D6A34D] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2">
                  {reviews.map((r, i) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Show review ${i + 1}`}
                      className={`h-1.5 transition-all duration-300 cursor-pointer ${
                        i === activeIndex
                          ? "w-8 bg-[#D6A34D]"
                          : "w-2 bg-[#F8F2E9]/25"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next review"
                  className="h-11 w-11 inline-flex items-center justify-center border border-[#F8F2E9]/20 hover:border-[#D6A34D] hover:text-[#D6A34D] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Authentic honesty: never invent fake reviews */
          <div
            data-reveal
            className="max-w-2xl mx-auto border border-[#D6A34D]/25 bg-[#10100F] px-6 sm:px-12 py-12 text-center"
          >
            <Quote className="w-7 h-7 text-[#D6A34D] mx-auto mb-5 opacity-80" />
            <p className="font-serif italic text-2xl sm:text-3xl text-[#F8F2E9] leading-snug">
              We publish only genuine guest reviews.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#B9B0A4] max-w-lg mx-auto">
              Verified Google, Instagram, and dining feedback from Salem VS
              Biriyani guests will be curated right here. Dined with us
              recently? Share your moment with us below.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={RESTAURANT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#D6A34D]/55 hover:border-[#D6A34D] text-[#F8F2E9] hover:text-[#D6A34D] px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                Tag {RESTAURANT_CONFIG.instagramHandle}
              </a>
              <a
                href={buildWhatsAppUrl(
                  RESTAURANT_CONFIG.defaultWhatsappNumber,
                  "Hello Salem VS Biriyani! I would like to share my dining feedback."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D97724] hover:bg-[#c86919] text-[#10100F] font-semibold px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Share Feedback
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
