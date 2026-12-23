"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Instagram } from "lucide-react";
import { RESTAURANT_CONFIG } from "@/data/restaurant";
import { MOTION_EASE } from "@/lib/animations";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
] as const;

interface NavbarProps {
  onOrderClick: () => void;
}

export default function Navbar({ onOrderClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      const current = offsets.reduce((best, item) =>
        item.top < best.top ? item : best
      );
      if (window.scrollY < 240) {
        setActiveId("home");
      } else if (current) {
        setActiveId(current.id);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#10100F]/94 backdrop-blur-md border-b border-[#F8F2E9]/10 py-3.5"
            : "bg-gradient-to-b from-[#10100F]/80 via-[#10100F]/35 to-transparent py-5 lg:py-6"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          {/* Left: Brand Mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="group flex items-center gap-3 shrink-0"
            aria-label={`${RESTAURANT_CONFIG.brandName} home`}
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-[#D6A34D]/55 rotate-45 transition-transform duration-500 group-hover:rotate-[135deg]">
              <span className="-rotate-45 group-hover:-rotate-[135deg] transition-transform duration-500 font-serif text-xs tracking-wider text-[#D6A34D]">
                VS
              </span>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl tracking-[0.14em] text-[#F8F2E9] uppercase">
                Salem VS
              </span>
              <span className="text-[10px] tracking-[0.32em] text-[#D6A34D] uppercase mt-1">
                Biriyani
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-9"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`group relative py-1 text-[11px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#D6A34D]"
                      : "text-[#F8F2E9]/80 hover:text-[#F8F2E9]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1px] bg-[#D6A34D] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Order Now CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOrderClick}
              className="hidden sm:inline-flex items-center gap-2 border border-[#D97724] bg-[#D97724]/95 hover:bg-[#c86919] text-[#10100F] text-[11px] font-semibold uppercase tracking-[0.22em] px-5 py-2.5 transition-all duration-300 hover:shadow-[0_0_24px_rgba(217,119,36,0.35)] cursor-pointer"
            >
              Order Now
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center p-2.5 text-[#F8F2E9] border border-[#F8F2E9]/15 hover:border-[#D6A34D]/60 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Editorial Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-[#10100F] flex flex-col justify-between p-6 sm:p-10 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-[#F8F2E9]/10 pb-5">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl tracking-[0.14em] text-[#F8F2E9] uppercase">
                  Salem VS
                </span>
                <span className="text-[10px] tracking-[0.32em] text-[#D6A34D] uppercase mt-1">
                  Biriyani
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2.5 text-[#F8F2E9] border border-[#F8F2E9]/15 hover:border-[#D6A34D]/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto py-8">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.06 * idx,
                    duration: 0.45,
                    ease: MOTION_EASE.editorial,
                  }}
                  className="group flex items-baseline justify-between border-b border-[#F8F2E9]/8 pb-4"
                >
                  <span className="font-serif text-4xl font-light text-[#F8F2E9] group-hover:text-[#D6A34D] transition-colors">
                    {link.label}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-[#B9B0A4]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 pt-6 border-t border-[#F8F2E9]/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOrderClick();
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#D97724] text-[#10100F] text-xs font-semibold uppercase tracking-[0.22em] py-4 cursor-pointer"
              >
                Order Now
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={RESTAURANT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B9B0A4] hover:text-[#D6A34D] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {RESTAURANT_CONFIG.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
