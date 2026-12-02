"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, site } from "@/lib/site";

export default function GlobalFloatingWidgets() {
  const [show, setShow] = useState(false);

  // Stay hidden on the first screen so the hero is clean
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappUrl = getWhatsAppUrl(site.whatsappDefaultMessage);

  return (
    <div
      className={`fixed bottom-5 right-5 hidden lg:flex items-center z-40 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {/* Brass WhatsApp Chat Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sales Concierge on WhatsApp"
        data-cursor="WHATSAPP"
        className="group relative flex h-12 w-12 items-center justify-center bg-[#B8924A] text-[#0A1628] shadow-[0_10px_30px_rgba(10,22,40,0.35)] transition-all duration-300 hover:bg-[#D4AF67] hover:scale-105"
      >
        <MessageCircle className="h-6 w-6 text-[#0A1628]" />
        <span className="sr-only">Chat on WhatsApp</span>

        {/* Hover label for desktop */}
        <span className="absolute right-16 whitespace-nowrap bg-[#0A1628] text-[#F3EEE4] font-mono text-[13px] px-2.5 py-1 border border-[#B8924A]/50 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity hidden sm:block">
          WhatsApp Concierge
        </span>
      </a>
    </div>
  );
}
