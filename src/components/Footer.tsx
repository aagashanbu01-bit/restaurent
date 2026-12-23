"use client";

import { ArrowUp, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { RESTAURANT_CONFIG, buildWhatsAppUrl } from "@/data/restaurant";

const FOOTER_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
] as const;

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B0B0A] border-t border-[#F8F2E9]/10 text-[#F8F2E9]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#D6A34D]/55 rotate-45">
                <span className="-rotate-45 font-serif text-xs text-[#D6A34D]">
                  VS
                </span>
              </span>
              <div className="leading-none">
                <span className="block font-serif text-xl tracking-[0.14em] uppercase">
                  Salem VS
                </span>
                <span className="block text-[10px] tracking-[0.32em] text-[#D6A34D] uppercase mt-1">
                  Biriyani
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#B9B0A4] max-w-sm font-light">
              Authentic South Indian biriyanis, crisp spiced starters, and
              charcoal pepper grills crafted for memorable gatherings and warm
              hospitality.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={RESTAURANT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Salem VS Biriyani on Instagram"
                className="h-10 w-10 inline-flex items-center justify-center border border-[#F8F2E9]/15 hover:border-[#D6A34D] text-[#B9B0A4] hover:text-[#D6A34D] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Salem VS Biriyani on WhatsApp"
                className="h-10 w-10 inline-flex items-center justify-center border border-[#F8F2E9]/15 hover:border-[#D6A34D] text-[#B9B0A4] hover:text-[#D6A34D] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${RESTAURANT_CONFIG.email}`}
                aria-label="Email Salem VS Biriyani"
                className="h-10 w-10 inline-flex items-center justify-center border border-[#F8F2E9]/15 hover:border-[#D6A34D] text-[#B9B0A4] hover:text-[#D6A34D] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D6A34D] mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-sm text-[#B9B0A4] hover:text-[#F8F2E9] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Outlets */}
          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D6A34D] mb-5">
              Outlets (Pending Confirmation)
            </p>
            <ul className="space-y-4">
              {RESTAURANT_CONFIG.branches.map((branch) => (
                <li key={branch.id} className="text-sm">
                  <p className="text-[#F8F2E9] font-medium">{branch.label}</p>
                  <p className="text-xs text-[#B9B0A4] mt-0.5">{branch.city}</p>
                  <a
                    href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-xs text-[#D6A34D] hover:underline mt-1"
                  >
                    <Phone className="w-3 h-3" />
                    {branch.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D6A34D] mb-5">
              Connect
            </p>
            <div className="space-y-3 text-sm text-[#B9B0A4]">
              <a
                href={RESTAURANT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#F8F2E9] transition-colors"
              >
                {RESTAURANT_CONFIG.instagramHandle}
              </a>
              <a
                href={`mailto:${RESTAURANT_CONFIG.email}`}
                className="block hover:text-[#F8F2E9] transition-colors lg:whitespace-nowrap text-[13px]"
              >
                {RESTAURANT_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#F8F2E9]/8 bg-[#080807]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#B9B0A4]">
          <p>
            © {year} {RESTAURANT_CONFIG.brandName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 uppercase tracking-[0.22em] text-[#D6A34D] hover:text-[#F8F2E9] transition-colors cursor-pointer"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
