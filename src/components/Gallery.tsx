"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/gallery";
import { MOTION_EASE } from "@/lib/animations";

export default function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [slideshowPlaying, setSlideshowPlaying] = useState(false);

  const items =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    setSlideshowPlaying(false);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, closeLightbox, showPrev, showNext]);

  // Lightbox slideshow auto-advance
  useEffect(() => {
    if (lightboxIdx === null || !slideshowPlaying) return;
    const id = window.setInterval(showNext, 3800);
    return () => window.clearInterval(id);
  }, [lightboxIdx, slideshowPlaying, showNext]);

  const openSlideshow = () => {
    setLightboxIdx(0);
    setSlideshowPlaying(true);
  };

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section id="gallery" className="relative bg-[#10100F] py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Heading */}
        <div
          data-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#F8F2E9]/10"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-[#D6A34D]" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6A34D]">
                Visual Gallery
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.98] text-[#F8F2E9] uppercase">
              Atmosphere &{" "}
              <span className="italic font-normal text-[#D6A34D]">Table</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={openSlideshow}
            className="self-start lg:self-end inline-flex items-center gap-2.5 border border-[#D6A34D]/45 hover:border-[#D6A34D] text-[#F8F2E9] hover:text-[#D6A34D] px-5 py-3 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            Launch Slideshow
          </button>
        </div>

        {/* Numbered Filter Bar */}
        <div
          className="mt-10 flex items-center gap-6 sm:gap-10 overflow-x-auto pb-3 border-b border-[#F8F2E9]/8"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {GALLERY_CATEGORIES.map((cat, i) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIdx(null);
                  setSlideshowPlaying(false);
                }}
                className={`group relative shrink-0 pb-2 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                  active
                    ? "text-[#D6A34D]"
                    : "text-[#B9B0A4] hover:text-[#F8F2E9]"
                }`}
              >
                <span className="text-[10px] mr-2 opacity-60">
                  0{i + 1}.
                </span>
                {cat}
                {active && (
                  <motion.span
                    layoutId="galleryActiveUnderline"
                    transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
                    className="absolute left-0 right-0 -bottom-[13px] h-[1.5px] bg-[#D6A34D]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Responsive Editorial Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => {
              const spanClass =
                category === "All"
                  ? item.span === "wide"
                    ? "lg:col-span-7 aspect-[16/10]"
                    : item.span === "tall"
                      ? "lg:col-span-5 aspect-[4/3] lg:aspect-[16/14]"
                      : "lg:col-span-4 aspect-[4/3]"
                  : "lg:col-span-4 aspect-[4/3]";

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
                  onClick={() => {
                    setLightboxIdx(idx);
                    setSlideshowPlaying(false);
                  }}
                  className={`group relative w-full overflow-hidden bg-[#191817] text-left cursor-pointer focus-visible:outline-[#D6A34D] ${spanClass}`}
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Hover Editorial Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10100F]/88 via-[#10100F]/15 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#D6A34D]">
                        {item.category}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#F8F2E9] mt-1 leading-tight">
                        {item.title}
                      </h3>
                    </div>
                    <span className="h-9 w-9 shrink-0 inline-flex items-center justify-center border border-[#F8F2E9]/30 text-[#F8F2E9] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-xs text-[#B9B0A4]/70 text-center">
          Temporary editorial photography displayed. Ready to be replaced with
          Salem VS Biriyani’s client-supplied photographs.
        </p>
      </div>

      {/* Fullscreen Lightbox Modal with Slideshow Mode */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-[#070706]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery lightbox: ${activeItem.title}`}
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between gap-4 text-[#F8F2E9]">
              <div className="flex items-center gap-4">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#D6A34D]">
                  {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-[#B9B0A4]">
                  {activeItem.category}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSlideshowPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 border border-[#F8F2E9]/20 hover:border-[#D6A34D] px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  {slideshowPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#D6A34D]" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#D6A34D]" /> Slideshow
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="p-2 border border-[#F8F2E9]/20 hover:border-[#D6A34D] hover:text-[#D6A34D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Lightbox Image Viewport */}
            <div className="relative flex-1 my-6 flex items-center justify-center min-h-0">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-0 sm:left-2 z-20 h-11 w-11 inline-flex items-center justify-center border border-[#F8F2E9]/20 bg-[#10100F]/70 hover:border-[#D6A34D] hover:text-[#D6A34D] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: MOTION_EASE.editorial }}
                  className="relative w-full max-w-5xl h-full max-h-[70vh]"
                >
                  <Image
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-0 sm:right-2 z-20 h-11 w-11 inline-flex items-center justify-center border border-[#F8F2E9]/20 bg-[#10100F]/70 hover:border-[#D6A34D] hover:text-[#D6A34D] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Caption */}
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F8F2E9]">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-[#B9B0A4]">{activeItem.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
