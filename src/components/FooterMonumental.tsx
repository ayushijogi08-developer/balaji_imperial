"use client";

import React from "react";
import Link from "next/link";
import {
  MessageSquare,
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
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
    <footer className="relative bg-[#EAE2D3] text-[#0A1628] pt-10 pb-24 lg:pt-20 lg:pb-8 border-t border-[#0A1628]/10 overflow-hidden">
      {/* Top Architectural Scale Ruler */}
      <div className="hidden absolute top-0 left-0 right-0 h-4 border-b border-[#0A1628]/10 items-center justify-between px-4 font-mono text-sm text-[#7A5A22]/70 overflow-hidden select-none">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-0 lg:pt-4">
        {/* Requirement 4: Small visible "Sample content" marker in footer only */}
        {site.showSampleNotice && (
          <div className="bg-[#B8924A]/10 border border-[#B8924A]/50 p-3 sm:p-4 mb-6 lg:mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-sm text-[#0A1628]">
            <div className="flex items-center space-x-2.5">
              <AlertCircle className="w-4 h-4 text-[#0A1628]/55 shrink-0" />
              <div>
                <span className="text-[#7A5A22] font-bold uppercase tracking-wider mr-2">
                  [ SAMPLE CONTENT NOTICE ]
                </span>
                <span className="text-[#0A1628]/80 text-sm">
                  All specifications, prices, phone numbers, and project imagery are temporary placeholders.
                </span>
              </div>
            </div>
            <div className="text-xs text-[#7A5A22] uppercase bg-[#F3EEE4] px-2.5 py-1 border border-[#B8924A]/40 max-w-full leading-normal">
              Toggle &ldquo;showSampleNotice&rdquo;: false in /data/site.json
            </div>
          </div>
        )}

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-7 lg:gap-10 pb-6 lg:pb-16 border-b border-[#0A1628]/10">
          {/* Brand & Contact Column (4 cols) */}
          <div className="col-span-2 lg:col-span-4 space-y-4 lg:space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 border border-[#B8924A] flex items-center justify-center font-serif text-xl text-[#0A1628]">
                {site.brandMonogram}
              </div>
              <div>
                <span className="font-serif text-xl tracking-[0.1em] uppercase text-[#0A1628] block font-medium leading-tight">
                  {site.companyName}
                </span>
                <span className="font-mono text-sm tracking-[0.16em] text-[#0A1628]/80 uppercase block">
                  {site.descriptor}
                </span>
              </div>
            </div>

            <p className="hidden md:block text-sm text-[#0A1628]/80 font-light leading-relaxed max-w-sm">
              {site.founder.quote}
            </p>

            {/* Direct Contact Links */}
            <div className="space-y-2.5 font-sans text-sm text-[#0A1628]/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#0A1628]/55 shrink-0 mt-0.5" />
                <span>{site.officeAddress.fullAddress}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Clock className="w-3.5 h-3.5 text-[#0A1628]/55 shrink-0" />
                <span>{site.officeTimings}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-3.5 h-3.5 text-[#0A1628]/55 shrink-0" />
                <a href={getPhoneTel()} className="hover:text-[#7A5A22] transition-colors">
                  {site.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-3.5 h-3.5 text-[#0A1628]/55 shrink-0" />
                <a href={getEmailMailto()} className="hover:text-[#7A5A22] transition-colors">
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
                className="w-8 h-8 border border-[#1F3A5F]/30 hover:border-[#B8924A] flex items-center justify-center text-[#0A1628]/80 hover:text-[#7A5A22] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1F3A5F]/30 hover:border-[#B8924A] flex items-center justify-center text-[#0A1628]/80 hover:text-[#7A5A22] transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1F3A5F]/30 hover:border-[#B8924A] flex items-center justify-center text-[#0A1628]/80 hover:text-[#7A5A22] transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-[#1F3A5F]/30 hover:border-[#B8924A] flex items-center justify-center text-[#0A1628]/80 hover:text-[#7A5A22] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Project Navigation (3 cols) */}
          <div className="col-span-2 lg:col-span-3 space-y-3 lg:space-y-4">
            <span className="font-mono text-sm tracking-[0.16em] text-[#0A1628]/80 uppercase block font-semibold">
              OUR PROJECTS
            </span>
            <ul className="text-sm font-sans text-[#0A1628]">
              {projects.map((proj, idx) => (
                <li key={proj.id} className={`border-b border-[#0A1628]/15 ${idx > 3 ? "hidden lg:block" : ""}`}>
                  <Link
                    href={`/projects/${proj.id}`}
                    className="group flex items-center justify-between gap-3 py-2 lg:py-2.5 font-medium hover:text-[#7A5A22] hover:pl-1.5 transition-all"
                  >
                    <span className="flex items-baseline gap-2">
                      <span className="font-mono text-xs text-[#7A5A22]">0{idx + 1}</span>
                      <span className="underline decoration-[#B8924A]/60 underline-offset-4 group-hover:decoration-[#B8924A]">
                        {proj.name}
                      </span>
                      <span className="text-xs font-normal text-[#0A1628]/60">{proj.city}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#B8924A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 pt-1 font-mono text-xs tracking-[0.16em] uppercase font-bold text-[#7A5A22] hover:text-[#0A1628] transition-colors"
            >
              <span>View all projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="col-span-2 lg:col-span-2 space-y-2 lg:space-y-4">
            <span className="font-mono text-sm tracking-[0.16em] text-[#0A1628]/80 uppercase block font-semibold">
              NAVIGATION
            </span>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 lg:block lg:space-y-2 text-sm font-sans text-[#0A1628]/85">
              <li>
                <Link href="/projects" className="hover:text-[#7A5A22] transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#7A5A22] transition-colors">
                  Our Story &amp; Values
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#7A5A22] transition-colors">
                  Schedule Site Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Geodetic Registration & WhatsApp (3 cols) */}
          <div className="max-lg:hidden lg:col-span-3 space-y-4">
            <span className="font-mono text-sm tracking-[0.16em] text-[#0A1628]/80 uppercase block font-semibold">
              CONTACT
            </span>
            <div className="border border-[#0A1628]/10 p-3 bg-[#FAF7F2] font-mono text-sm text-[#0A1628]/80 space-y-1">
              <div className="text-[#7A5A22]">RERA No: {site.reraNumber}</div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 border border-[#B8924A] bg-[#B8924A]/10 text-[#7A5A22] hover:bg-[#B8924A] hover:text-[#0A1628] font-mono text-sm tracking-wider uppercase transition-all w-full justify-center"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Concierge</span>
            </a>

            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-sm font-mono text-[#7A5A22] hover:text-[#0A1628] pt-2"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* MahaRERA Compliance Notice */}
        <div className="py-4 lg:py-6 border-b border-[#0A1628]/10 space-y-1.5 lg:space-y-2 font-mono text-xs lg:text-sm text-[#0A1628]/70 leading-relaxed">
          <div className="flex items-center space-x-2 text-[#7A5A22]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="font-semibold uppercase tracking-wider">
              MAHARERA REGISTRATION
            </span>
          </div>
          <p>
            All projects developed by {site.companyName} are subject to MahaRERA registration.
            Master RERA Registration: {site.reraNumber}. Project-wise RERA numbers are on each project page.{" "}
            Official registry and sanctions can be verified at{" "}
            <a
              href="https://maharera.mahaonline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7A5A22] underline hover:text-[#0A1628]"
            >
              https://maharera.mahaonline.gov.in
            </a>.
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-4 border-t border-[#0A1628]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-sm text-[#0A1628]/70 lg:pr-20">
          <div>
            © {new Date().getFullYear()} {site.companyName}. All Rights Reserved.
            <button
              onClick={scrollToTop}
              className="lg:hidden ml-3 inline-flex items-center gap-1 text-[#7A5A22]"
            >
              <ArrowUp className="w-3 h-3" />
              Top
            </button>
          </div>
          <div className="flex flex-wrap space-x-4 [&>span:nth-child(n+4)]:hidden sm:[&>span:nth-child(n+4)]:inline">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Disclaimer</span>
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
