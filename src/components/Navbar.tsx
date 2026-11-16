"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { MessageSquare, Menu, X, ArrowUpRight } from "lucide-react";
import { site, getWhatsAppUrl } from "@/lib/site";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Projects", href: "/projects", code: "01" },
    { name: "Floor Plans", href: "/floor-plans", code: "02" },
    { name: "Gallery", href: "/gallery", code: "03" },
    { name: "About", href: "/about", code: "04" },
    { name: "Contact", href: "/contact", code: "05" },
  ];

  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          isScrolled
            ? "bg-[#0A1628]/92 backdrop-blur-md border-b border-[#1F3A5F]/40 shadow-[0_4px_30px_rgba(5,11,20,0.5)] py-3.5"
            : "bg-transparent border-b border-[#1F3A5F]/20 py-5 sm:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Architectural Logo from site.json */}
            <Link
              href="/"
              className="group flex items-center space-x-3 transition-opacity"
              data-cursor="HOME"
            >
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 border border-[#B8924A]/60 flex items-center justify-center transition-all duration-300 group-hover:border-[#B8924A]">
                <div className="absolute inset-0.5 border border-[#1F3A5F]/50 pointer-events-none" />
                <span className="font-serif text-[#F3EEE4] text-lg sm:text-xl font-medium tracking-tight">
                  {site.brandMonogram}
                </span>
                <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-[#B8924A]" />
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl tracking-[0.12em] uppercase text-[#F3EEE4] font-medium leading-none">
                  {site.companyName}
                </span>
                <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] text-[#B8924A] uppercase mt-1 leading-none">
                  Est. {site.establishedYear} • {site.state}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group relative py-1 text-xs sm:text-[13px] tracking-[0.16em] uppercase text-[#F3EEE4]/70 hover:text-[#F3EEE4] transition-colors"
                >
                  <span className="font-mono text-[9px] text-[#B8924A] mr-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                    {link.code}
                  </span>
                  <span>{link.name}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#B8924A] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Action Buttons: WhatsApp & Mobile Trigger */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center space-x-2 px-3.5 sm:px-4 py-2 border border-[#B8924A] bg-[#B8924A]/10 hover:bg-[#B8924A] text-[#B8924A] hover:text-[#0A1628] transition-all duration-300 rounded-none shadow-[0_0_15px_rgba(184,146,74,0.15)]"
                data-cursor="CHAT"
              >
                <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" />
                <span className="font-mono text-xs tracking-[0.15em] uppercase font-semibold">
                  WhatsApp
                </span>
                <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-[#F3EEE4]/80 hover:text-[#B8924A] border border-[#1F3A5F]/40 hover:border-[#B8924A]/60 transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-[#B8924A]" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Blueprint Horizon Line */}
        <div className="w-full h-[1px] bg-[#1F3A5F]/30 relative mt-3 sm:mt-3.5">
          <div className="absolute left-1/4 top-0 -translate-y-1/2 w-1.5 h-1.5 bg-[#B8924A]/50 rounded-full" />
          <div className="absolute right-1/4 top-0 -translate-y-1/2 w-1.5 h-1.5 bg-[#B8924A]/50 rounded-full" />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#0A1628]/98 backdrop-blur-xl transition-all duration-500 lg:hidden blueprint-grid-dark flex flex-col justify-between p-6 pt-28 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-8"
        }`}
      >
        <div className="space-y-6">
          <div className="border-b border-[#1F3A5F]/40 pb-4">
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#B8924A] uppercase">
              ARCHITECTURAL DIRECTORY
            </span>
          </div>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-baseline justify-between py-2 border-b border-[#1F3A5F]/20 text-[#F3EEE4] hover:text-[#B8924A] transition-colors"
              >
                <span className="font-serif text-2xl tracking-wide">
                  {link.name}
                </span>
                <span className="font-mono text-xs text-[#B8924A] opacity-70">
                  REF. {link.code}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Drawer Footer */}
        <div className="border-t border-[#1F3A5F]/40 pt-6 space-y-4">
          <div className="flex justify-between items-center text-[#F3EEE4]/60 font-mono text-[10px] tracking-wider">
            <span>
              {site.officeAddress.city.toUpperCase()} • {site.officeAddress.coordinates}
            </span>
            <span>MAHARERA: {site.reraNumber}</span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center space-x-2 py-3.5 bg-[#B8924A] text-[#0A1628] font-mono text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#D4AF67] transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Connect on WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
