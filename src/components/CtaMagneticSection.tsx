"use client";

import React, { useRef, useState } from "react";
import { site, getWhatsAppUrl, getPhoneTel } from "@/lib/site";
import { MessageSquare, Phone, Calendar, ArrowUpRight, Compass, Download } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryContext";
import Reveal from "@/components/Reveal";
import GoldLine from "@/components/GoldLine";

interface CtaMagneticSectionProps {
  onOpenBookingModal?: () => void;
}

export default function CtaMagneticSection({ onOpenBookingModal }: CtaMagneticSectionProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const { openEnquiryModal } = useEnquiry();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current || window.matchMedia("(hover: none)").matches) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    // Constrain pull within 35px
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const maxPull = 32;
    const pullFactor = Math.min(distance / 200, 1);

    setBtnOffset({
      x: (deltaX / (distance || 1)) * maxPull * pullFactor,
      y: (deltaY / (distance || 1)) * maxPull * pullFactor,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setBtnOffset({ x: 0, y: 0 });
  };

  const whatsappMessage = `Hello ${site.companyName}, I would like to reserve a private architectural consultation and site walkthrough for your residences in ${site.state}.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);

  return (
    <section
      id="contact"
      className="relative bg-[#FBF8F2] text-[#0A1628] pt-8 pb-8 lg:pt-12 lg:pb-12 overflow-hidden border-t border-[#1F3A5F]/25 "
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#B8924A]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Decorative Outer CAD Grid Borders */}
      <div className="hidden border border-[#1F3A5F]/20 pointer-events-none">
        <div className="hidden absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
        <div className="hidden absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
        <div className="hidden absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
        <div className="hidden absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

        {/* Dimension Line Coordinate */}
        <div className="absolute top-4 left-6 right-6 hidden sm:flex items-center justify-between font-mono text-xs text-[#7A5A22] tracking-[0.14em] uppercase">
          <span>PRIVATE SANCTUARY CONCIERGE // SECTION 08</span>
          <span>MAHARERA: {site.reraNumber}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10 text-center space-y-6 sm:space-y-10">
        {/* Monogram Tag */}
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 bg-[#F3EEE4] border border-[#B8924A]/60">
          <Compass className="w-3.5 h-3.5 text-[#7A5A22]" />
          <span className="font-mono text-xs tracking-[0.16em] text-[#7A5A22] uppercase font-semibold">
            {site.companyName} • VISIT US
          </span>
        </div>

        {/* Giant Headline */}
        <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
          <div>
            <Reveal
              as="h2"
              delay={0}
              className="font-serif text-[40px] sm:text-7xl md:text-6xl lg:text-[72px] text-[#0A1628] font-normal tracking-tight leading-[1.02]"
            >
              Visit your
            </Reveal>
            <Reveal
              as="h2"
              delay={0.12}
              className="font-serif text-[40px] sm:text-7xl md:text-6xl lg:text-[72px] text-[#0A1628] font-normal tracking-tight leading-[1.02]"
            >
              <span className="italic font-light text-[#7A5A22]">future home</span>.
            </Reveal>
          </div>
          <GoldLine delay={0.3} className="mx-auto mt-4 sm:mt-6" />

          <p className="text-[15px] sm:text-lg text-[#0A1628]/75 font-light max-w-2xl mx-auto leading-relaxed pt-1 sm:pt-2">
            Experience spacious floor plans, premium finishes, and quiet interiors in person at our site office in Nanded.
          </p>
        </div>

        {/* Magnetic Button Area */}
        <div className="py-0 sm:py-3 flex flex-col items-center justify-center space-y-3">
          <div className="flex w-full flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <a
              ref={buttonRef}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenBookingModal) {
                  onOpenBookingModal();
                } else {
                  openEnquiryModal({ mode: "visit" });
                }
              }}
              className="group relative inline-flex items-center justify-center space-x-2.5 sm:space-x-4 px-5 py-3.5 sm:px-8 sm:py-4 max-w-full bg-[#B8924A] text-[#0A1628] text-sm sm:text-base tracking-wide font-semibold shadow-[0_8px_24px_-8px_rgba(184,146,74,0.6)] sm:shadow-[0_0_50px_rgba(184,146,74,0.45)] hover:bg-[#D4AF67] transition-all duration-150 select-none cursor-pointer"
              style={{
                transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
                transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              data-cursor="RESERVE"
            >
              {/* Magnetic Outer Pulse Frame */}
              <span className="hidden sm:block absolute -inset-1.5 border border-[#B8924A]/60 group-hover:scale-105 transition-transform duration-300 pointer-events-none" />

              <Calendar className="w-5 h-5 shrink-0 text-[#0A1628]" />
              <span className="relative z-10">Schedule Private Site Visit</span>
              <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            <button
              type="button"
              onClick={() => openEnquiryModal({ mode: "brochure" })}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 sm:py-4 border border-[#1F3A5F]/30 hover:border-[#B8924A] bg-[#FAF7F2] text-[#0A1628] hover:text-[#7A5A22] text-sm sm:text-base tracking-wide font-semibold transition-all shadow-sm"
              data-cursor="BROCHURE"
            >
              <Download className="w-4 h-4 text-[#7A5A22]" />
              <span>Download Portfolio Brochure</span>
            </button>
          </div>

          {/* Subtext under button */}
          <div className="mt-2 sm:mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] sm:text-xs text-[#0A1628]/70">
            <span className="hidden sm:flex items-center space-x-2">
              <MessageSquare className="w-3.5 h-3.5 text-[#7A5A22]" />
              <span>Direct WhatsApp Concierge</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <a href={getPhoneTel()} className="hover:text-[#B8924A] transition-colors flex items-center space-x-1.5 font-semibold text-[#7A5A22]">
              <Phone className="w-3.5 h-3.5" />
              <span>Call: {site.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline">•</span>
            <span className="w-full text-center sm:w-auto">{site.officeTimings}</span>
          </div>
        </div>

        {/* Bottom Architectural Coordinates Datum */}
        <div className="pt-4 border-t border-[#1F3A5F]/20 flex flex-wrap items-center justify-between gap-2 sm:gap-4 font-mono text-[10px] sm:text-xs text-[#0A1628]/50 max-w-4xl mx-auto">
          <div>ATELIER: {site.officeAddress.fullAddress}</div>
          <div className="hidden sm:block text-[#7A5A22]">MUNICIPAL RERA: {site.reraNumber}</div>
        </div>
      </div>
    </section>
  );
}
