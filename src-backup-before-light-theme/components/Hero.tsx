"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Project } from "@/lib/types";
import { site, getWhatsAppUrl } from "@/lib/site";
import { ArrowUpRight, Compass, ShieldCheck, Maximize2 } from "lucide-react";

interface HeroProps {
  featuredProjects: Project[];
  onSelectProject: (project: Project) => void;
}

export default function Hero({ featuredProjects, onSelectProject }: HeroProps) {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const currentProject = featuredProjects[activeProjectIdx] || featuredProjects[0];

  const whatsappMessage = `Hello ${site.companyName}, I would like to schedule a private site visit for ${currentProject.name} in ${currentProject.location}.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);

  return (
    <section className="relative min-h-screen bg-[#0A1628] text-[#F3EEE4] pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden blueprint-grid-dark grain-overlay">
      {/* Precision CAD Boundary Lines */}
      <div className="absolute top-24 left-6 right-6 lg:left-12 lg:right-12 h-[1px] bg-[#1F3A5F]/40 pointer-events-none hidden sm:block">
        <div className="absolute left-0 -top-1.5 font-mono text-[9px] text-[#B8924A] tracking-widest">
          + 0.00 BASELINE
        </div>
        <div className="absolute right-0 -top-1.5 font-mono text-[9px] text-[#1F3A5F] tracking-widest uppercase">
          {site.state} ARCHITECTURAL ATLAS
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Technical Coordinate & Status Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#1F3A5F]/30 text-xs text-[#F3EEE4]/60 font-mono">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-[#B8924A] animate-pulse" />
            <span className="text-[#B8924A] tracking-wider uppercase font-semibold">
              FLAGSHIP ATELIER
            </span>
            <span className="text-[#1F3A5F]">|</span>
            <span className="tracking-widest uppercase">
              {site.officeAddress.city} • {site.officeAddress.coordinates}
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6 text-[11px] tracking-wider text-[#F3EEE4]/50">
            <span>ELEVATION: {currentProject.elevation}</span>
            <span>MAHARERA: {site.reraNumber}</span>
            <span>MONOLITHIC CONCRETE &amp; STONE</span>
          </div>
        </div>

        {/* Hero Main Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Monumental Typography & Architectural Statement (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 border border-[#B8924A]/40 bg-[#B8924A]/10 px-3 py-1">
                <Compass className="w-3.5 h-3.5 text-[#B8924A]" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#B8924A] uppercase">
                  ARCHITECTURAL RESIDENCES • EST. {site.establishedYear}
                </span>
              </div>

              <Reveal
                as="h1"
                delay={0.1}
                duration={1.1}
                className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-[80px] font-normal leading-[1.04] tracking-tight block"
              >
                Monumental <br />
                <span className="italic font-light text-[#B8924A]">sanctuaries</span> <br />
                in stone &amp; light.
              </Reveal>
            </div>

            {/* Dimension Motif Arrow */}
            <div className="relative py-2 flex items-center">
              <div className="h-[1px] bg-[#1F3A5F] flex-1 relative">
                <span className="absolute left-0 -top-1 w-2 h-2 border-l border-t border-[#B8924A] rotate-45" />
                <span className="absolute right-0 -top-1 w-2 h-2 border-r border-t border-[#B8924A] -rotate-45" />
              </div>
              <span className="px-4 font-mono text-[11px] tracking-widest text-[#B8924A] shrink-0">
                {"DIMENSION // 11'-6\" TO 13'-0\" CLEAR VOLUME"}
              </span>
              <div className="h-[1px] bg-[#1F3A5F] flex-1" />
            </div>

            <Reveal
              as="p"
              delay={0.25}
              duration={0.9}
              className="text-base sm:text-lg text-[#F3EEE4]/80 font-light leading-relaxed max-w-2xl"
            >
              {site.companyName} creates bespoke residential landmarks across {site.state}.
              Every residence is engineered as an enduring architectural statement—synthesizing
              raw tactile materiality, climatically optimized double-height volumes, and peerless spatial privacy.
            </Reveal>

            {/* CTAs and Direct Touchpoints */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center space-x-3 px-6 sm:px-7 py-3.5 bg-[#B8924A] text-[#0A1628] font-mono text-xs tracking-[0.18em] uppercase font-bold hover:bg-[#D4AF67] transition-all duration-300 shadow-[0_0_25px_rgba(184,146,74,0.25)]"
                data-cursor="DISCOVER"
              >
                <span>Explore Catalog</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3.5 border border-[#1F3A5F] hover:border-[#B8924A] text-[#F3EEE4] hover:text-[#B8924A] font-mono text-xs tracking-[0.18em] uppercase transition-all duration-300 bg-[#0A1628]/60"
                data-cursor="INQUIRE"
              >
                <span>Private Consultation</span>
              </a>
            </div>

            {/* Architectural Studio Credentials from site.json */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#1F3A5F]/40 max-w-xl">
              <div>
                <span className="font-serif text-2xl sm:text-3xl text-[#F3EEE4] block font-light">
                  {site.counters.deliveredLandmarks}
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase mt-1 block">
                  Delivered Landmarks
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl text-[#F3EEE4] block font-light">
                  {site.counters.sqFtConstructed}
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase mt-1 block">
                  Sq.Ft Constructed
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl text-[#F3EEE4] block font-light">
                  {site.counters.onTimeCompliance}
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase mt-1 block">
                  MahaRERA On-Time
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Framed Preview with CAD Coordinates (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-[#1F3A5F] p-3 sm:p-4 bg-[#0E1E36]/50 backdrop-blur-sm">
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1F3A5F]/40 font-mono text-[10px] text-[#B8924A]">
                <span>RESIDENCE SPEC // {currentProject.id.toUpperCase()}</span>
                <span>{currentProject.elevation}</span>
              </div>

              <div
                className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden group cursor-pointer"
                onClick={() => onSelectProject(currentProject)}
                data-cursor="VIEW"
              >
                <Image
                  src={currentProject.images[0]}
                  alt={currentProject.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/30 to-transparent" />

                <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 bg-[#0A1628]/85 border border-[#B8924A] px-2.5 py-1 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8924A]" />
                  <span className="font-mono text-[10px] tracking-wider text-[#F3EEE4] uppercase font-semibold">
                    {currentProject.status}
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#0A1628]/80 border border-[#1F3A5F] flex items-center justify-center text-[#F3EEE4] group-hover:border-[#B8924A] group-hover:text-[#B8924A] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 space-y-2 z-10">
                  <div className="font-mono text-[10px] tracking-widest text-[#B8924A] uppercase">
                    {currentProject.location}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F3EEE4] font-medium leading-tight">
                    {currentProject.name}
                  </h3>
                  <div className="flex items-center justify-between pt-2 border-t border-[#1F3A5F]/40 font-mono text-xs text-[#F3EEE4]/80">
                    <span>{currentProject.bhkOptions}</span>
                    <span className="text-[#B8924A] font-semibold">
                      {currentProject.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Quick Switcher Ticker */}
              <div className="mt-4 pt-3 border-t border-[#1F3A5F]/40 flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#F3EEE4]/50">CURATED PREVIEW:</span>
                <div className="flex space-x-2">
                  {featuredProjects.slice(0, 4).map((proj, idx) => (
                    <button
                      key={proj.id}
                      onClick={() => setActiveProjectIdx(idx)}
                      className={`px-2.5 py-1 text-[10px] border transition-all ${
                        activeProjectIdx === idx
                          ? "border-[#B8924A] bg-[#B8924A] text-[#0A1628] font-bold"
                          : "border-[#1F3A5F] text-[#F3EEE4]/70 hover:border-[#B8924A]/60"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] text-[#F3EEE4]/50">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-3 h-3 text-[#B8924A]" />
                <span>{currentProject.reraNumber}</span>
              </div>
              <span className="text-[#B8924A]">{currentProject.coordinates}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
