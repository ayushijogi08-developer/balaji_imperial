"use client";

import React from "react";
import Link from "next/link";
import {
  MessageSquare,
  ArrowUp,
  ShieldCheck,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { site, getWhatsAppUrl, getPhoneTel, getEmailMailto } from "@/lib/site";
import { projects } from "@/lib/projects";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function FooterMonumental() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="relative bg-[#040810] text-[#F3EEE4] pt-20 pb-8 border-t border-[#1F3A5F]/50 blueprint-grid-dark grain-overlay overflow-hidden">
      {/* Top Architectural Scale Ruler */}
      <div className="absolute top-0 left-0 right-0 h-4 border-b border-[#1F3A5F]/40 flex items-center justify-between px-4 font-mono text-[8px] text-[#B8924A]/70 overflow-hidden select-none">
        <span>{"| 0'0\""}</span>
        <span className="hidden sm:inline">{"| 20'0\""}</span>
        <span className="hidden md:inline">{"| 40'0\""}</span>
        <span>{"| 60'0\""}</span>
        <span className="hidden sm:inline">{"| 80'0\""}</span>
        <span className="hidden md:inline">{"| 100'0\""}</span>
        <span>{"| 120'0\""}</span>
        <span className="hidden sm:inline">{"| 140'0\""}</span>
        <span>{"| 160'0\" CAD DATUM"}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        {/* Requirement 4: Small visible "Sample content" marker in footer only */}
        {site.showSampleNotice && (
          <div className="bg-[#B8924A]/10 border border-[#B8924A]/50 p-3.5 sm:p-4 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-xs text-[#F3EEE4]">
            <div className="flex items-center space-x-2.5">
              <AlertCircle className="w-4 h-4 text-[#B8924A] shrink-0" />
              <div>
                <span className="text-[#B8924A] font-bold uppercase tracking-wider mr-2">
                  [ SAMPLE CONTENT NOTICE ]
                </span>
                <span className="text-[#F3EEE4]/80 text-[11px]">
                  All specifications, prices, phone numbers, and project imagery are temporary placeholders.
                </span>
              </div>
            </div>
            <div className="text-[10px] text-[#B8924A] tracking-wider uppercase bg-[#0A1628] px-2.5 py-1 border border-[#B8924A]/40 shrink-0">
              Toggle &ldquo;showSampleNotice&rdquo;: false in /data/site.json
            </div>
          </div>
        )}

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-[#1F3A5F]/40">
          {/* Brand & Contact Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 border border-[#B8924A] flex items-center justify-center font-serif text-xl text-[#F3EEE4]">
                {site.brandMonogram}
              </div>
              <div>
                <span className="font-serif text-2xl tracking-[0.15em] uppercase text-[#F3EEE4] block font-medium">
                  {site.companyName}
                </span>
                <span className="font-mono text-[9px] tracking-[0.25em] text-[#B8924A] uppercase block">
                  {site.descriptor}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#F3EEE4]/70 font-light leading-relaxed max-w-sm">
              {site.founder.quote}
            </p>

            {/* Direct Contact Links */}
            <div className="space-y-2.5 font-mono text-xs text-[#F3EEE4]/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#B8924A] shrink-0 mt-0.5" />
                <span>{site.officeAddress.fullAddress}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Clock className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                <span>{site.officeTimings}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                <a href={getPhoneTel()} className="hover:text-[#B8924A] transition-colors">
                  {site.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                <a href={getEmailMailto()} className="hover:text-[#B8924A] transition-colors">
                  {site.email}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center space-x-3">
              <a
                href={site.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1F3A5F] hover:border-[#B8924A] flex items-center justify-center text-[#F3EEE4]/70 hover:text-[#B8924A] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1F3A5F] hover:border-[#B8924A] flex items-center justify-center text-[#F3EEE4]/70 hover:text-[#B8924A] transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1F3A5F] hover:border-[#B8924A] flex items-center justify-center text-[#F3EEE4]/70 hover:text-[#B8924A] transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1F3A5F] hover:border-[#B8924A] flex items-center justify-center text-[#F3EEE4]/70 hover:text-[#B8924A] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Project Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#B8924A] uppercase block font-semibold">
              INDEX OF RESIDENCES ({projects.length})
            </span>
            <ul className="space-y-2 text-xs font-mono text-[#F3EEE4]/75">
              {projects.map((proj, idx) => (
                <li key={proj.id}>
                  <Link href={`/projects/${proj.id}`} className="hover:text-[#B8924A] transition-colors block">
                    0{idx + 1} {"//"} {proj.name} ({proj.city})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#B8924A] uppercase block font-semibold">
              NAVIGATION
            </span>
            <ul className="space-y-2 text-xs font-mono text-[#F3EEE4]/75">
              <li>
                <Link href="/projects" className="hover:text-[#B8924A] transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/floor-plans" className="hover:text-[#B8924A] transition-colors">
                  Interactive CAD Floor Plans
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#B8924A] transition-colors">
                  Architectural Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B8924A] transition-colors">
                  Our Story &amp; Values
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#B8924A] transition-colors">
                  Schedule Site Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Geodetic Registration & WhatsApp (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#B8924A] uppercase block font-semibold">
              RERA REGISTRATION &amp; CONCIERGE
            </span>
            <div className="border border-[#1F3A5F]/50 p-3 bg-[#0A1628]/60 font-mono text-[11px] text-[#F3EEE4]/70 space-y-1">
              <div>{site.officeAddress.city.toUpperCase()}: {site.officeAddress.coordinates}</div>
              <div>DATUM: WGS84 • ZONE 43N</div>
              <div className="text-[#B8924A]">MUNICIPAL RERA: {site.reraNumber}</div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 border border-[#B8924A] bg-[#B8924A]/10 text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] font-mono text-xs tracking-wider uppercase transition-all w-full justify-center"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Concierge</span>
            </a>

            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-xs font-mono text-[#B8924A] hover:text-[#D4AF67] pt-2"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>RETURN TO ELEVATION TOP</span>
            </button>
          </div>
        </div>

        {/* MahaRERA Compliance Notice */}
        <div className="py-6 border-b border-[#1F3A5F]/40 space-y-2 font-mono text-[10px] text-[#F3EEE4]/50 leading-relaxed">
          <div className="flex items-center space-x-2 text-[#B8924A]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="font-semibold uppercase tracking-wider">
              {site.state.toUpperCase()} REAL ESTATE REGULATORY AUTHORITY (MAHARERA) DISCLOSURE
            </span>
          </div>
          <p>
            All projects developed by {site.companyName} are subject to MahaRERA registration.
            Master RERA Registration: {site.reraNumber}. Individual project registration numbers:{" "}
            {projects.map((p) => `${p.name}: ${p.reraNumber}`).join(" | ")}.
            Official registry and sanctions can be verified at{" "}
            <a
              href="https://maharera.mahaonline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B8924A] underline hover:text-[#D4AF67]"
            >
              https://maharera.mahaonline.gov.in
            </a>.
          </p>
        </div>

        {/* Monumental Giant "BALAJI IMPERIAL" Text */}
        <div className="py-12 sm:py-16 text-center select-none overflow-hidden">
          <div
            className="font-serif text-5xl sm:text-7xl md:text-9xl lg:text-[140px] xl:text-[168px] font-normal tracking-[0.08em] uppercase text-transparent whitespace-nowrap leading-none transition-all duration-700 hover:text-[#B8924A]/10"
            style={{
              WebkitTextStroke: "1px rgba(184, 146, 74, 0.45)",
            }}
          >
            {site.companyName}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-4 border-t border-[#1F3A5F]/30 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] text-[#F3EEE4]/40">
          <div>
            © {new Date().getFullYear()} {site.companyName}. All Rights Reserved.
          </div>
          <div className="flex flex-wrap space-x-4">
            <span>Privacy Protocol</span>
            <span>•</span>
            <span>Architectural Disclaimers</span>
            <span>•</span>
            <span>RERA: {site.reraNumber}</span>
            <span>•</span>
            <span>Maharashtra, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
