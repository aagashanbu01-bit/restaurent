"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  MessageCircle,
  Phone,
  MapPin,
  Check,
  Copy,
  ArrowUpRight,
} from "lucide-react";
import {
  RESTAURANT_CONFIG,
  buildMapsLink,
  buildWhatsAppUrl,
} from "@/data/restaurant";
import { MOTION_EASE } from "@/lib/animations";

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
  initialDishName?: string | null;
}

export default function OrderModal({
  open,
  onClose,
  initialDishName,
}: OrderModalProps) {
  const [selectedBranchId, setSelectedBranchId] = useState(
    RESTAURANT_CONFIG.branches[0]?.id ?? ""
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  const activeBranch =
    RESTAURANT_CONFIG.branches.find((b) => b.id === selectedBranchId) ??
    RESTAURANT_CONFIG.branches[0];

  const orderMessage = initialDishName
    ? `Hello Salem VS Biriyani (${activeBranch.label})! I would like to order / check availability for: ${initialDishName}.`
    : `Hello Salem VS Biriyani (${activeBranch.label})! I would like to place an order / inquire about today's menu and pricing.`;

  const copyPhone = async (id: string, phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard unavailable — ignore silently
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close ordering panel"
            onClick={onClose}
            className="absolute inset-0 bg-[#080807]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.4, ease: MOTION_EASE.editorial }}
            className="relative w-full max-w-xl bg-[#191817] border border-[#D6A34D]/25 text-[#F8F2E9] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#F8F2E9]/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6A34D] mb-2">
                  Direct Order & Inquiry
                </p>
                <h2
                  id="order-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-light tracking-tight"
                >
                  Order from {RESTAURANT_CONFIG.brandName}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 text-[#B9B0A4] hover:text-[#F8F2E9] transition-colors border border-[#F8F2E9]/10 hover:border-[#D6A34D]/50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {initialDishName && (
              <div className="mt-5 px-4 py-3 bg-[#10100F] border-l-2 border-[#D97724]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B9B0A4]">
                  Selected Dish
                </p>
                <p className="font-serif text-xl text-[#F8F2E9] mt-0.5">
                  {initialDishName}
                </p>
              </div>
            )}

            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B9B0A4] mb-3">
                Select Outlet
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {RESTAURANT_CONFIG.branches.map((branch) => {
                  const selected = branch.id === activeBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`text-left px-3.5 py-3 border transition-all duration-300 cursor-pointer ${
                        selected
                          ? "border-[#D97724] bg-[#D97724]/12 text-[#F8F2E9]"
                          : "border-[#F8F2E9]/10 bg-[#10100F]/60 text-[#B9B0A4] hover:border-[#D6A34D]/40 hover:text-[#F8F2E9]"
                      }`}
                    >
                      <span className="block text-sm font-medium leading-tight">
                        {branch.label}
                      </span>
                      <span className="block text-[11px] text-[#B9B0A4] mt-1">
                        {branch.city.split(",")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected branch detail */}
            <div className="mt-6 p-4 bg-[#10100F] border border-[#F8F2E9]/8 space-y-3">
              <div className="flex items-start gap-3 text-sm text-[#B9B0A4]">
                <MapPin className="w-4 h-4 text-[#D6A34D] shrink-0 mt-0.5" />
                <span>{activeBranch.address}</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-3 text-[#F8F2E9]">
                  <Phone className="w-4 h-4 text-[#D6A34D] shrink-0" />
                  <span>{activeBranch.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyPhone(activeBranch.id, activeBranch.phone)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#B9B0A4] hover:text-[#D6A34D] transition-colors cursor-pointer"
                >
                  {copiedId === activeBranch.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D6A34D]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl(activeBranch.whatsappNumber, orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#D97724] hover:bg-[#c56719] text-[#10100F] font-semibold text-xs uppercase tracking-[0.2em] px-5 py-4 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
              <a
                href={`tel:${activeBranch.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2.5 border border-[#D6A34D]/50 hover:border-[#D6A34D] text-[#F8F2E9] hover:text-[#D6A34D] font-medium text-xs uppercase tracking-[0.2em] px-5 py-4 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Branch
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F8F2E9]/8 text-[11px] text-[#B9B0A4]">
              <span>Public listing details — confirm hours & menu pricing directly.</span>
              <a
                href={buildMapsLink(activeBranch.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D6A34D] hover:underline whitespace-nowrap"
              >
                Directions <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
