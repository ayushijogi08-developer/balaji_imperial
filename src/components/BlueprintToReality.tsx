"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Project } from "@/lib/types";
import { Sliders } from "lucide-react";

interface BlueprintToRealityProps {
  project: Project;
}

export default function BlueprintToReality({ project }: BlueprintToRealityProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.5); // Default 50% split
  const [manualScrub, setManualScrub] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (manualScrub) return;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;

      if (totalScrollable <= 0) return;

      // When the top of container hits the top of viewport
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [manualScrub]);

  const percentage = Math.round(scrollProgress * 100);

  // Source images
  const blueprintImg =
    project.floorPlan[0]?.image || "/images/projects/imperial-heights/floorplan-3bhk.png";
  const realityImg =
    project.interior[0] || project.images[2] || "/images/projects/imperial-heights/interior-living.jpg";

  return (
    <section
      id="blueprint-to-reality"
      ref={containerRef}
      className="relative bg-[#0A1628] text-[#F3EEE4] h-[220vh] blueprint-grid-dark grain-overlay"
    >
      {/* Sticky Screen Viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between p-4 sm:p-8 lg:p-12 overflow-hidden">
        {/* Top Header & Dimension Marker */}
        <div className="flex flex-wrap items-center justify-between gap-4 z-20 pb-4 border-b border-[#1F3A5F]/40 font-mono text-xs">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 bg-[#B8924A] rounded-full animate-pulse" />
            <span className="text-[#B8924A] font-bold uppercase tracking-widest">
              SIGNATURE MOTION // 04
            </span>
            <span className="text-[#1F3A5F]">|</span>
            <span className="text-[#F3EEE4]/70">BLUEPRINT TO REALITY</span>
          </div>

          <div className="flex items-center space-x-6 text-[#F3EEE4]/60 text-[11px]">
            <span>MUNICIPAL CAD ACCURACY: 100%</span>
            <span className="text-[#B8924A] font-semibold">{project.name}</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="my-2 z-20 max-w-2xl">
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#B8924A] uppercase block font-semibold mb-1">
            THE ARCHITECTURAL METAMORPHOSIS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#F3EEE4] font-normal leading-tight">
            Every line on paper becomes <br className="hidden sm:inline" />
            <span className="italic font-light text-[#B8924A]">an enduring reality in stone</span>.
          </h2>
        </div>

        {/* The Interactive Comparison Frame */}
        <div className="relative flex-1 w-full max-w-6xl mx-auto my-2 border border-[#1F3A5F] overflow-hidden group select-none">
          {/* Layer 1: The Blueprint (Bottom Layer) */}
          <div className="absolute inset-0 bg-[#0A1628] flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full">
              <Image
                src={blueprintImg}
                alt="CAD Architectural Blueprint"
                fill
                sizes="(max-width: 1200px) 100vw, 80vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#0A1628]/25" />

              {/* Blueprint Labels */}
              <div className="absolute top-6 left-6 bg-[#0A1628]/90 border border-[#B8924A] p-2.5 font-mono text-[10px] text-[#B8924A]">
                <div>MUNICIPAL CAD DRAWING</div>
                <div className="text-[#F3EEE4] text-xs font-bold mt-0.5">
                  LIVING SALON // {project.floorPlan[0]?.cadLayout.livingSalon || "28'-0\" × 18'-6\""}
                </div>
              </div>
            </div>
          </div>

          {/* Layer 2: The Finished Reality (Top Layer clipped by scrollProgress) */}
          <div
            className="absolute inset-0 overflow-hidden will-change-[clip-path]"
            style={{
              clipPath: `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`,
            }}
          >
            <div className="relative w-full h-full bg-[#0E1E36]">
              <Image
                src={realityImg}
                alt="Constructed Luxury Living Salon"
                fill
                sizes="(max-width: 1200px) 100vw, 80vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 via-transparent to-transparent" />

              {/* Reality Label */}
              <div className="absolute top-6 right-6 bg-[#0A1628]/90 border border-[#B8924A] p-2.5 font-mono text-[10px] text-[#B8924A] text-right">
                <div>FINISHED MONOLITHIC REALITY</div>
                <div className="text-[#F3EEE4] text-xs font-bold mt-0.5">
                  100% SPECIFICATION ADHERENCE
                </div>
              </div>
            </div>
          </div>

          {/* Moving Brass Divider Line */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-[#B8924A] shadow-[0_0_15px_rgba(184,146,74,0.8)] z-30 pointer-events-none"
            style={{ left: `${percentage}%` }}
          >
            {/* Center Handle Badge */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0A1628] border-2 border-[#B8924A] flex items-center justify-center text-[#B8924A] shadow-lg">
              <Sliders className="w-5 h-5 rotate-90" />
            </div>
          </div>

          {/* Dynamic Dimension Callouts that appear with progress */}
          <div
            className={`absolute bottom-6 left-6 z-30 bg-[#0A1628]/92 border border-[#B8924A]/60 px-3 py-2 font-mono text-xs transition-all duration-500 ${
              scrollProgress > 0.2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="text-[#B8924A] block text-[10px]">CEILING VOLUME</span>
            <span className="font-semibold text-[#F3EEE4]">
              {project.specs.ceilingHeight}
            </span>
          </div>

          <div
            className={`absolute bottom-6 right-6 z-30 bg-[#0A1628]/92 border border-[#B8924A]/60 px-3 py-2 font-mono text-xs text-right transition-all duration-500 ${
              scrollProgress > 0.6 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="text-[#B8924A] block text-[10px]">ACOUSTIC SPECIFICATION</span>
            <span className="font-semibold text-[#F3EEE4]">
              {project.specs.glazing}
            </span>
          </div>
        </div>

        {/* Bottom Interactive Scrub Controller */}
        <div className="z-20 pt-3 flex flex-wrap items-center justify-between gap-4 font-mono text-xs border-t border-[#1F3A5F]/30">
          <div className="flex items-center space-x-3 text-[#F3EEE4]/70">
            <span className="text-[#B8924A]">BLUEPRINT</span>
            <input
              type="range"
              min="0"
              max="100"
              value={percentage}
              onChange={(e) => {
                setManualScrub(true);
                setScrollProgress(Number(e.target.value) / 100);
              }}
              className="w-36 sm:w-60 accent-[#B8924A] cursor-ew-resize bg-[#1F3A5F]"
              aria-label="Blueprint to Reality reveal slider"
            />
            <span className="text-[#B8924A]">REALITY</span>
          </div>

          <div className="text-[11px] text-[#F3EEE4]/50 hidden sm:block">
            SCROLL DOWN TO REVEAL TRANSFORMATION • OR DRAG SLIDER
          </div>
        </div>
      </div>
    </section>
  );
}
