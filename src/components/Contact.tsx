"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  RESTAURANT_CONFIG,
  buildMapsLink,
  buildWhatsAppUrl,
} from "@/data/restaurant";

interface ContactProps {
  onOrderClick: () => void;
}

export default function Contact({ onOrderClick }: ContactProps) {
  const [selectedId, setSelectedId] = useState(
    RESTAURANT_CONFIG.branches[0]?.id ?? ""
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const activeBranch =
    RESTAURANT_CONFIG.branches.find((b) => b.id === selectedId) ??
    RESTAURANT_CONFIG.branches[0];

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = [
      `Hello Salem VS Biriyani (${activeBranch.label})!`,
      name ? `Name: ${name}` : "",
      phone ? `Phone: ${phone}` : "",
      message ? `Message: ${message}` : "I would like to inquire about dining or ordering.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      buildWhatsAppUrl(activeBranch.whatsappNumber, composed),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="contact"
      className="relative bg-[#10100F] py-24 sm:py-32 lg:py-36"
    >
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
                Visit & Connect
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.98] text-[#F8F2E9] uppercase">
              Find Our{" "}
              <span className="italic font-normal text-[#D6A34D]">Tables</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOrderClick}
            className="self-start lg:self-end inline-flex items-center gap-2.5 bg-[#D97724] hover:bg-[#c86919] text-[#10100F] font-semibold px-7 py-4 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer"
          >
            Order Now
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Configurable Branch Selector */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {RESTAURANT_CONFIG.branches.map((branch) => {
            const active = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedId(branch.id)}
                className={`text-left p-6 border transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[#191817] border-[#D6A34D]"
                    : "bg-[#191817]/40 border-[#F8F2E9]/10 hover:border-[#D6A34D]/45"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#D6A34D]">
                    {branch.city}
                  </span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D97724]" />
                  )}
                </div>
                <h3 className="font-serif text-2xl text-[#F8F2E9]">
                  {branch.label}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#B9B0A4] line-clamp-2">
                  {branch.address}
                </p>
                <p className="mt-4 text-xs font-medium text-[#F8F2E9]/90">
                  {branch.phone}
                </p>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-[11px] text-[#B9B0A4]/75">
          Outlet listings shown above are compiled from public directories and
          are fully configurable in{" "}
          <code className="text-[#D6A34D]/90">src/data/restaurant.ts</code>. No
          branch is marked primary until confirmed by the client.
        </p>

        {/* Active Branch Details + Map + WhatsApp Inquiry Form */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Details + Embedded Google Map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative w-full aspect-[16/10] bg-[#191817] border border-[#F8F2E9]/10 overflow-hidden">
              <iframe
                key={activeBranch.id}
                title={`Interactive area map for Salem VS Biriyani - ${activeBranch.label}`}
                src={activeBranch.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 invert-[0.92] hue-rotate-180 brightness-[0.88] contrast-[0.95] saturate-[0.45]"
              />
              <a
                href={buildMapsLink(activeBranch.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#10100F]/90 backdrop-blur-sm border border-[#D6A34D]/50 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-[#D6A34D] hover:bg-[#D6A34D] hover:text-[#10100F] transition-colors"
              >
                Open in Google Maps
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#191817] border border-[#F8F2E9]/10 p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#D6A34D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6A34D] mb-1.5">
                    Address
                  </p>
                  <p className="text-sm leading-relaxed text-[#F8F2E9]/90">
                    {activeBranch.address}
                  </p>
                  <a
                    href={buildMapsLink(activeBranch.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 text-[11px] uppercase tracking-[0.2em] text-[#D97724] hover:text-[#D6A34D]"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#D6A34D] shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6A34D] mb-1">
                      Phone & WhatsApp
                    </p>
                    <a
                      href={`tel:${activeBranch.phone.replace(/\s+/g, "")}`}
                      className="text-sm text-[#F8F2E9] hover:text-[#D6A34D] transition-colors"
                    >
                      {activeBranch.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#D6A34D] shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6A34D] mb-1">
                      Opening Hours
                    </p>
                    <p className="text-sm text-[#B9B0A4]">
                      {activeBranch.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#D6A34D] shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6A34D] mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${RESTAURANT_CONFIG.email}`}
                      className="text-sm text-[#B9B0A4] hover:text-[#F8F2E9] transition-colors break-all"
                    >
                      {RESTAURANT_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct WhatsApp Inquiry Form */}
          <div className="lg:col-span-5 bg-[#191817] border border-[#D6A34D]/20 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D97724] mb-3">
                Direct Message
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#F8F2E9]">
                Get in Touch
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B9B0A4]">
                Questions about catering, group orders, or branch hours? Send a
                direct message to our{" "}
                <span className="text-[#F8F2E9]">{activeBranch.label}</span>{" "}
                outlet via WhatsApp.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#B9B0A4] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-[#10100F] border border-[#F8F2E9]/14 focus:border-[#D6A34D] px-4 py-3.5 text-sm text-[#F8F2E9] placeholder:text-[#B9B0A4]/45 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#B9B0A4] mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full bg-[#10100F] border border-[#F8F2E9]/14 focus:border-[#D6A34D] px-4 py-3.5 text-sm text-[#F8F2E9] placeholder:text-[#B9B0A4]/45 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#B9B0A4] mb-2"
                  >
                    Message or Order Inquiry
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you'd like to order or ask..."
                    className="w-full bg-[#10100F] border border-[#F8F2E9]/14 focus:border-[#D6A34D] px-4 py-3.5 text-sm text-[#F8F2E9] placeholder:text-[#B9B0A4]/45 outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#D97724] hover:bg-[#c86919] text-[#10100F] font-semibold text-xs uppercase tracking-[0.22em] py-4 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send via WhatsApp
                </button>
              </form>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F8F2E9]/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={buildWhatsAppUrl(activeBranch.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#D6A34D] hover:text-[#F8F2E9] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Quick WhatsApp Chat
              </a>
              <a
                href={`tel:${activeBranch.phone.replace(/\s+/g, "")}`}
                className="text-[11px] uppercase tracking-[0.2em] text-[#B9B0A4] hover:text-[#F8F2E9] transition-colors"
              >
                Call Outlet
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
