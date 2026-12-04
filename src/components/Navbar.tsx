"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Menu, X, Phone, Calendar } from "lucide-react";
import { site, getWhatsAppUrl, getPhoneTel } from "@/lib/site";
import { useEnquiry } from "@/components/EnquiryContext";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openEnquiryModal } = useEnquiry();
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>("[data-mobile-tabs]");
    const activeTab = scroller?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!scroller || !activeTab) return;
    const targetLeft = activeTab.offsetLeft - scroller.clientWidth / 2 + activeTab.offsetWidth / 2;
    const clamped = Math.max(0, Math.min(targetLeft, scroller.scrollWidth - scroller.clientWidth));
    scroller.scrollTo({ left: clamped, behavior: "auto" });
  }, [pathname]);
  const lastScrollY = useRef(0);
  const phoneTel = getPhoneTel();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (document.documentElement.dataset.jumpLock === "1") {
        setIsVisible(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY <= 120) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 2) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current - 2) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    const onJumpLock = (e: Event) => {
      const locked = (e as CustomEvent<boolean>).detail;
      if (locked) {
        setIsVisible(false);
      } else {
        lastScrollY.current = window.scrollY;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("nav-jump-lock", onJumpLock);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("nav-jump-lock", onJumpLock);
    };
  }, []);

  const navLinks = [
    { name: "Home", short: "Home", href: "/", code: "01" },
    { name: "Projects", short: "Projects", href: "/projects", code: "02" },
    { name: "About", short: "About", href: "/about", code: "03" },
    { name: "Contact", short: "Contact", href: "/contact", code: "04" },
  ];

  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
          } ${isScrolled
            ? "bg-[#F3EEE4]/92 backdrop-blur-md border-b border-[#1F3A5F]/20 shadow-[0_1px_0_rgba(184,146,74,0.35),0_8px_24px_-12px_rgba(10,22,40,0.35)] pt-1.5 lg:pt-3 pb-0"
            : "bg-[#F3EEE4]/90 backdrop-blur-md border-b border-[#1F3A5F]/20 py-3 lg:pt-4 lg:pb-0"
          }`}
      >
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-1 overflow-hidden lg:overflow-visible transition-all duration-300 lg:max-h-none lg:opacity-100 ${isScrolled ? "max-h-0 opacity-0" : "max-h-16 opacity-100"}`}>
          <div className="flex items-center justify-between">
            {/* Architectural Logo from site.json */}
            <Link
              href="/"
              className="group flex items-center space-x-3 transition-opacity"
              data-cursor="HOME"
            >
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 border border-[#B8924A]/60 flex items-center justify-center transition-all duration-300 group-hover:border-[#B8924A]">
                <div className="absolute inset-0.5 border border-[#1F3A5F]/25 pointer-events-none" />
                <span className="font-serif text-[#0A1628] text-lg sm:text-xl font-medium tracking-tight">
                  {site.brandMonogram}
                </span>
                <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-[#B8924A]" />
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-[13px] sm:text-base xl:text-lg tracking-[0.08em] uppercase text-[#0A1628] font-medium leading-none">
                  {site.companyName}
                </span>
                <span className="hidden 2xl:block whitespace-nowrap font-mono text-xs tracking-[0.16em] text-[#7A5A22] uppercase mt-1 leading-none">
                  Est. {site.establishedYear} • {site.state}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-3 xl:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group relative py-1 whitespace-nowrap text-xs sm:text-[13px] tracking-[0.1em] uppercase transition-colors ${isActive(link.href)
                      ? "text-[#0A1628] font-semibold"
                      : "text-[#0A1628]/70 hover:text-[#0A1628]"
                    }`}
                >
                  <span>{link.name}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-[#B8924A] transition-all duration-300 group-hover:w-full ${isActive(link.href) ? "w-full" : "w-0"
                      }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Action Buttons: Click-to-Call, WhatsApp & Schedule Visit */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Click-to-Call Button (Desktop & Tablet) */}
              <a
                href={phoneTel}
                aria-label={`Call ${site.companyName}: ${site.phoneDisplay}`}
                className="hidden 2xl:inline-flex items-center space-x-2 whitespace-nowrap px-3 py-1.5 border border-[#1F3A5F]/20 hover:border-[#B8924A] bg-[#F3EEE4] text-[#0A1628] hover:text-[#7A5A22] transition-colors"
                data-cursor="CALL"
              >
                <Phone className="w-3.5 h-3.5 text-[#7A5A22]" />
                <span className="font-mono text-xs tracking-wider font-semibold">
                  {site.phoneDisplay}
                </span>
              </a>

              {/* Schedule Visit Trigger */}
              <button
                type="button"
                onClick={() => openEnquiryModal({ mode: "visit" })}
                className="hidden sm:inline-flex items-center space-x-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 bg-[#0A1628] text-[#F3EEE4] hover:bg-[#16243A] border border-[#B8924A]/60 transition-all font-mono text-xs tracking-[0.14em] uppercase font-bold whitespace-nowrap"
                data-cursor="VISIT"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D4AF67]" />
                <span>Book Visit</span>
              </button>

              {/* Mobile: quick call button (replaces the hamburger) */}
              <a
                href={phoneTel}
                aria-label="Call sales desk"
                className="lg:hidden inline-flex items-center gap-2 px-3 py-2 bg-[#0A1628] text-[#F3EEE4] border border-[#B8924A]/60 font-mono text-xs tracking-[0.14em] uppercase font-bold"
              >
                <Phone className="w-4 h-4 text-[#D4AF67]" />
                <span>Call</span>
              </a>

              {/* Mobile Menu Trigger (now hidden) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="hidden items-center gap-2 px-3 py-2 text-[#0A1628]/80 hover:text-[#B8924A] border border-[#1F3A5F]/20 hover:border-[#B8924A]/60 transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-[#7A5A22]" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
                <span className="font-mono text-xs tracking-[0.14em] uppercase font-bold">
                  {mobileMenuOpen ? "Close" : "Menu"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="lg:hidden relative mt-0">
          <nav
            aria-label="Primary"
            data-mobile-tabs
            className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex items-stretch justify-between px-2 sm:px-6 pb-0">
              {navLinks.map((link) => (
                <li key={link.name} className="flex-1 min-w-fit">
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`relative flex w-full items-center justify-center px-1 py-2.5 font-sans text-[11.5px] min-[400px]:text-[12px] tracking-[0.12em] min-[400px]:tracking-[0.16em] uppercase whitespace-nowrap transition-colors ${
                      isActive(link.href)
                        ? "text-[#0A1628] font-semibold after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-8 after:-translate-x-1/2 after:bg-[#B8924A]"
                        : "text-[#0A1628]/60 active:text-[#7A5A22]"
                    }`}
                  >
                    {link.short}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Blueprint Horizon Line */}
        <div className="w-full h-[1px] bg-[#1F3A5F]/30 relative mt-0 lg:mt-3.5">
          <div className="hidden lg:block absolute left-1/4 top-0 -translate-y-1/2 w-1.5 h-1.5 bg-[#B8924A]/50 rounded-full" />
          <div className="hidden lg:block absolute right-1/4 top-0 -translate-y-1/2 w-1.5 h-1.5 bg-[#B8924A]/50 rounded-full" />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#F3EEE4]/98 backdrop-blur-xl transition-all duration-500 lg:hidden flex flex-col justify-between p-6 pt-28 ${mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-8"
          }`}
      >
        <div className="space-y-6">
          <div className="border-b border-[#1F3A5F]/20 pb-4">
            <span className="font-mono text-xs tracking-[0.16em] text-[#7A5A22] uppercase">
              ARCHITECTURAL DIRECTORY
            </span>
          </div>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-baseline justify-between py-2 border-b border-[#1F3A5F]/20 text-[#0A1628] hover:text-[#B8924A] transition-colors"
              >
                <span className="font-serif text-2xl tracking-wide">
                  {link.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Drawer Footer */}
        <div className="border-t border-[#1F3A5F]/20 pt-5 space-y-3">
          <div className="flex justify-between items-center text-[#0A1628]/60 font-mono text-xs tracking-wider">
            <span>
              {site.officeAddress.city.toUpperCase()} • {site.officeAddress.coordinates}
            </span>
            <span>RERA: {site.reraNumber}</span>
          </div>

          {/* Click to Call on Mobile Menu */}
          <a
            href={phoneTel}
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-[#FAF7F2] border border-[#B8924A] text-[#0A1628] font-mono text-xs tracking-[0.16em] uppercase font-bold hover:bg-[#B8924A] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#7A5A22]" />
            <span>Call Sales Desk: {site.phoneDisplay}</span>
          </a>

          {/* Book Visit / Schedule Walkthrough */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openEnquiryModal({ mode: "visit" });
            }}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-[#0A1628] text-[#F3EEE4] font-mono text-xs tracking-[0.16em] uppercase font-bold hover:bg-[#16243A] transition-colors"
          >
            <Calendar className="w-4 h-4 text-[#D4AF67]" />
            <span>Schedule Private Site Visit</span>
          </button>

          {/* WhatsApp Direct */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-[0.16em] uppercase font-bold border border-[#B8924A]/40 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
            <span>Connect on WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
