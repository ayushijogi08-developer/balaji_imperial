"use client";

import React, { useRef, useState } from "react";
import { site, getWhatsAppUrl, getPhoneTel } from "@/lib/site";
import { MessageSquare, Phone, Calendar, ArrowUpRight, Compass } from "lucide-react";

interface CtaMagneticSectionProps {
  onOpenBookingModal?: () => void;
}

export default function CtaMagneticSection({ onOpenBookingModal }: CtaMagneticSectionProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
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
      className="relative bg-[#050B14] text-[#F3EEE4] py-28 lg:py-40 overflow-hidden border-t border-[#1F3A5F]/50 blueprint-grid-dark grain-overlay"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#B8924A]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Decorative Outer CAD Grid Borders */}
      <div className="absolute inset-6 sm:inset-12 border border-[#1F3A5F]/40 pointer-events-none">
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

        {/* Dimension Line Coordinate */}
        <div className="absolute top-4 left-6 right-6 hidden sm:flex items-center justify-between font-mono text-[9px] text-[#B8924A] tracking-widest uppercase">
          <span>PRIVATE SANCTUARY CONCIERGE // SECTION 08</span>
          <span>MAHARERA: {site.reraNumber}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10 text-center space-y-10">
        {/* Monogram Tag */}
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 bg-[#0A1628] border border-[#B8924A]/60">
          <Compass className="w-3.5 h-3.5 text-[#B8924A]" />
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#B8924A] uppercase font-semibold">
            {site.companyName} • BESPOKE ADVISORY
          </span>
        </div>

        {/* Giant Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[104px] text-[#F3EEE4] font-normal tracking-tight leading-[1.02]">
            Visit your <br className="hidden sm:inline" />
            <span className="italic font-light text-[#B8924A]">future home</span>.
          </h2>

          <p className="text-base sm:text-xl text-[#F3EEE4]/75 font-light max-w-2xl mx-auto leading-relaxed pt-2">
            Experience volumetric scale, monolithic stone finishes, and acoustic silence in person at our Maharashtra atelier or site enclaves.
          </p>
        </div>

        {/* Magnetic Button Area */}
        <div className="py-6 flex flex-col items-center justify-center">
          <a
            ref={buttonRef}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (onOpenBookingModal) {
                e.preventDefault();
                onOpenBookingModal();
              }
            }}
            className="group relative inline-flex items-center space-x-2.5 sm:space-x-4 px-6 py-4.5 sm:px-14 sm:py-7 max-w-full bg-[#B8924A] text-[#0A1628] font-mono text-xs sm:text-sm tracking-[0.16em] sm:tracking-[0.22em] uppercase font-bold shadow-[0_0_50px_rgba(184,146,74,0.45)] hover:bg-[#D4AF67] transition-all duration-150 select-none cursor-pointer"
            style={{
              transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
              transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            data-cursor="RESERVE"
          >
            {/* Magnetic Outer Pulse Frame */}
            <span className="absolute -inset-1.5 border border-[#B8924A]/60 group-hover:scale-105 transition-transform duration-300 pointer-events-none" />

            <Calendar className="w-5 h-5 shrink-0 text-[#0A1628]" />
            <span className="relative z-10">Schedule Private Site Visit</span>
            <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>

          {/* Subtext under button */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-[#F3EEE4]/60">
            <span className="flex items-center space-x-2">
              <MessageSquare className="w-3.5 h-3.5 text-[#B8924A]" />
              <span>Direct WhatsApp Concierge</span>
            </span>
            <span>•</span>
            <a href={getPhoneTel()} className="hover:text-[#B8924A] transition-colors flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-[#B8924A]" />
              <span>{site.phoneDisplay}</span>
            </a>
            <span>•</span>
            <span>{site.officeTimings}</span>
          </div>
        </div>

        {/* Bottom Architectural Coordinates Datum */}
        <div className="pt-8 border-t border-[#1F3A5F]/40 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] text-[#F3EEE4]/40 max-w-4xl mx-auto">
          <div>ATELIER: {site.officeAddress.fullAddress}</div>
          <div className="text-[#B8924A]">MUNICIPAL RERA: {site.reraNumber}</div>
        </div>
      </div>
    </section>
  );
}
