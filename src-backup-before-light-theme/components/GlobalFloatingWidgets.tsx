"use client";

import React, { useState } from "react";
import { MessageSquare, Calculator, X } from "lucide-react";
import { getWhatsAppUrl, site } from "@/lib/site";
import HomeLoanCalculator from "@/components/HomeLoanCalculator";

export default function GlobalFloatingWidgets() {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isChatHovered, setIsChatHovered] = useState(false);

  const whatsappUrl = getWhatsAppUrl(site.whatsappDefaultMessage);

  return (
    <>
      {/* Floating Action Container - Fixed Bottom Right */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
        
        {/* Floating EMI Calculator Modal Drawer */}
        {isCalculatorOpen && (
          <div className="pointer-events-auto w-[92vw] max-w-sm sm:max-w-md animate-in fade-in slide-in-from-bottom-6 duration-300 shadow-2xl mb-2">
            <div className="relative">
              <button
                onClick={() => setIsCalculatorOpen(false)}
                className="absolute -top-3 -right-3 z-50 w-7 h-7 bg-[#0A1628] border border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] flex items-center justify-center transition-colors shadow-lg"
                aria-label="Close Calculator"
              >
                <X className="w-4 h-4" />
              </button>
              <HomeLoanCalculator compact={true} />
            </div>
          </div>
        )}

        <div className="flex items-center space-x-2.5 pointer-events-auto">
          {/* 1. Floating EMI Calculator Trigger Pill */}
          <button
            type="button"
            onClick={() => setIsCalculatorOpen(!isCalculatorOpen)}
            className={`group relative flex items-center space-x-2 px-3.5 py-2.5 border backdrop-blur-md transition-all duration-300 shadow-lg ${
              isCalculatorOpen
                ? "bg-[#B8924A] text-[#0A1628] border-[#B8924A] font-bold"
                : "bg-[#0A1628]/95 text-[#F3EEE4] border-[#1F3A5F] hover:border-[#B8924A]"
            }`}
            data-cursor="CALC"
            aria-label="Toggle Home Loan EMI Calculator"
          >
            <div className="w-5 h-5 flex items-center justify-center text-[#B8924A] group-hover:scale-110 transition-transform">
              <Calculator className={`w-4 h-4 ${isCalculatorOpen ? "text-[#0A1628]" : "text-[#B8924A]"}`} />
            </div>
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase hidden sm:inline">
              EMI Calculator
            </span>
            <div className={`w-1.5 h-1.5 rounded-full ${isCalculatorOpen ? "bg-[#0A1628]" : "bg-[#B8924A] animate-pulse"}`} />
          </button>

          {/* 2. Floating WhatsApp Concierge Button */}
          <div className="relative">
            {/* Tooltip on hover */}
            {isChatHovered && (
              <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0A1628]/95 border border-[#B8924A]/60 px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#F3EEE4] shadow-xl pointer-events-none hidden md:block animate-in fade-in slide-in-from-right-2 duration-200">
                <span className="text-[#B8924A] font-bold mr-1.5">●</span>
                Chat with Balaji Concierge
              </div>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsChatHovered(true)}
              onMouseLeave={() => setIsChatHovered(false)}
              className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#0A1628]/95 border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-[#0A1628] shadow-[0_4px_25px_rgba(37,211,102,0.35)] transition-all duration-300"
              data-cursor="WHATSAPP"
              aria-label="Direct WhatsApp Concierge"
            >
              {/* Outer Pulsing Glow Wave */}
              <span className="absolute inset-0 border border-[#25D366] animate-ping opacity-30 pointer-events-none" />

              {/* Architectural Corner Accents */}
              <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-[#B8924A]" />
              <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-[#B8924A]" />

              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:scale-110" />

              {/* Online Green Indicator Dot */}
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#25D366] rounded-full border border-[#0A1628]" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
