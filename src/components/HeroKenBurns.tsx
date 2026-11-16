"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Project } from "@/lib/types";
import { site } from "@/lib/site";
import { ArrowUpRight, Compass } from "lucide-react";

interface HeroKenBurnsProps {
  project: Project;
  onOpenModal: (project: Project) => void;
}

export default function HeroKenBurns({ project, onOpenModal }: HeroKenBurnsProps) {
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#0A1628] flex items-center justify-center">
      {/* 1. Full-screen Background with Ken Burns Zoom & Parallax */}
      <div
        className="absolute inset-0 w-full h-[120%] -top-[10%] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.28}px, 0)`,
        }}
      >
        <div className="relative w-full h-full animate-ken-burns">
          <Image
            src={project.images[0]}
            alt={project.name}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-75 contrast-105"
          />
        </div>
      </div>

      {/* 2. Architectural Blueprint Grid & Film Grain Overlays */}
      <div className="absolute inset-0 bg-[#0A1628]/60 backdrop-blur-[1px] pointer-events-none" />
      <div className="absolute inset-0 blueprint-grid-dark opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/40 to-[#0A1628]/80 pointer-events-none" />

      {/* 3. Small Blueprint Grid & Dimension Lines (Fade in) */}
      <div className="absolute inset-6 sm:inset-12 border border-[#1F3A5F]/50 pointer-events-none transition-opacity duration-1000 delay-300">
        {/* Corner Ticks */}
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

        {/* Top CAD Line with Coordinates */}
        <div className="absolute top-3 left-4 right-4 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#B8924A] tracking-widest uppercase">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B8924A] animate-ping" />
            <span>{site.officeAddress.city} ATELIER // {site.officeAddress.coordinates}</span>
          </div>
          <div className="hidden md:flex items-center space-x-4 text-[#F3EEE4]/60">
            <span>ELEV: {project.elevation}</span>
            <span>RERA: {site.reraNumber}</span>
          </div>
        </div>

        {/* Horizontal Dimension Arrow over image */}
        <div className="absolute bottom-16 sm:bottom-20 left-4 right-4 hidden sm:flex items-center justify-between text-[#B8924A] font-mono text-[10px] tracking-widest">
          <div className="h-[1px] flex-1 bg-[#1F3A5F]/60" />
          <span className="px-3 bg-[#0A1628]/80 py-0.5 border border-[#1F3A5F]/60">
            &lt;--- 48&apos;-6&quot; MONOLITHIC AXIS // 11&apos;-6&quot; CLEAR VOLUME ---&gt;
          </span>
          <div className="h-[1px] flex-1 bg-[#1F3A5F]/60" />
        </div>
      </div>

      {/* 4. Hero Content & Line-by-Line Mask Reveal */}
      <div
        className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-6 pt-12"
        style={{
          transform: `translate3d(0, ${scrollY * 0.12}px, 0)`,
        }}
      >
        {/* Monogram / Category Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#0A1628]/90 border border-[#B8924A]/50">
          <Compass className="w-3.5 h-3.5 text-[#B8924A]" />
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#B8924A] uppercase">
            {site.companyName} • {site.descriptor}
          </span>
        </div>

        {/* Huge Serif Headline: Line-by-Line Mask Reveal */}
        <div className="space-y-1 sm:space-y-2">
          {/* Line 1 */}
          <div className="overflow-hidden">
            <h1
              className={`font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[84px] text-[#F3EEE4] font-normal leading-[1.08] tracking-tight transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              We don&apos;t build flats.
            </h1>
          </div>

          {/* Line 2 */}
          <div className="overflow-hidden">
            <h2
              className={`font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[84px] text-[#B8924A] italic font-light leading-[1.08] tracking-tight transition-transform duration-1000 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              We build legacies.
            </h2>
          </div>
        </div>

        {/* Narrative Subtitle */}
        <div className="overflow-hidden max-w-2xl mx-auto">
          <p
            className={`text-sm sm:text-base md:text-lg text-[#F3EEE4]/80 font-light leading-relaxed transition-all duration-1000 delay-300 ease-out ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            Monumental residential sanctuaries sculpted in stone, proportion, and light across {site.state}.
            Featuring {site.counters.deliveredLandmarks} delivered landmarks and {site.counters.sqFtConstructed} constructed with zero plan deviation.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-wrap items-center justify-center gap-4 pt-4 transition-all duration-1000 delay-450 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a
            href="#projects"
            className="group inline-flex items-center space-x-3 px-7 py-3.5 bg-[#B8924A] text-[#0A1628] font-mono text-xs tracking-[0.18em] uppercase font-bold hover:bg-[#D4AF67] transition-all shadow-[0_0_25px_rgba(184,146,74,0.3)]"
            data-cursor="DISCOVER"
          >
            <span>Explore Residences</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="inline-flex items-center space-x-2 px-6 py-3.5 border border-[#1F3A5F] hover:border-[#B8924A] text-[#F3EEE4] hover:text-[#B8924A] font-mono text-xs tracking-[0.18em] uppercase transition-all bg-[#0A1628]/80 backdrop-blur-sm"
            data-cursor="INSPECT"
          >
            <span>Inspect Blueprint</span>
          </button>
        </div>
      </div>

      {/* 5. Animated "Scroll" Indicator with Pulsing Line */}
      <a
        href="#numbers"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 text-[#B8924A] opacity-80 hover:opacity-100 transition-opacity"
        aria-label="Scroll to content"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase">SCROLL</span>
        <div className="w-[1px] h-9 bg-[#1F3A5F] relative overflow-hidden">
          <div className="w-full h-3 bg-[#B8924A] animate-scroll-drop" />
        </div>
      </a>
    </section>
  );
}
