"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, MessageSquare, Calendar } from "lucide-react";
import { site, getPhoneTel, getWhatsAppUrl } from "@/lib/site";
import { useEnquiry } from "@/components/EnquiryContext";

export default function MobileQuickBar() {
  const { openEnquiryModal } = useEnquiry();
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  // Show after scrolling 150px down so the hero is initially clean
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 150);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible || pathname?.startsWith("/contact")) return null;

  const phoneTel = getPhoneTel();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <aside
      aria-label="Mobile Quick Actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/85 backdrop-blur-md border-t border-[#1F3A5F]/20 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(10,22,40,0.18)] transition-all duration-300"
    >
      <div className="max-w-md mx-auto grid grid-cols-[1fr_1fr_1.4fr] gap-2">
        {/* 1. Click-to-Call */}
        <a
          href={phoneTel}
          aria-label={`Call ${site.companyName} at ${site.phoneDisplay}`}
          className="flex items-center justify-center gap-1.5 min-h-[44px] py-3 px-1 bg-transparent border border-[#1F3A5F]/20 rounded-lg text-[#0A1628] transition-colors font-sans text-[11px] tracking-[0.12em] uppercase font-semibold text-center"
        >
          <Phone className="w-4 h-4 text-[#7A5A22]" />
          <span className="truncate max-w-full">Call Now</span>
        </a>

        {/* 2. WhatsApp Direct */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center gap-1.5 min-h-[44px] py-3 px-1 bg-[#0A1628] hover:bg-[#16243A] rounded-lg text-[#F3EEE4] transition-colors font-sans text-[11px] tracking-[0.12em] uppercase font-bold text-center"
        >
          <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
          <span className="truncate max-w-full">WhatsApp</span>
        </a>

        {/* 3. Book Visit / Brochure Modal */}
        <button
          type="button"
          onClick={() => openEnquiryModal({ mode: "visit" })}
          aria-label="Book Site Visit or Download Brochure"
          className="flex items-center justify-center gap-1.5 min-h-[44px] py-3 px-1 bg-[#B8924A] hover:bg-[#D4AF67] rounded-lg text-[#0A1628] transition-colors font-sans text-[11px] tracking-[0.12em] uppercase font-bold text-center"
        >
          <Calendar className="w-4 h-4 text-[#0A1628]" />
          <span className="truncate max-w-full">Book Visit</span>
        </button>
      </div>
    </aside>
  );
}
