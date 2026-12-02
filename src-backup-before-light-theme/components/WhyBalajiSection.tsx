"use client";

import React from "react";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
export default function WhyBalajiSection() {
  const points = site.whyChooseUs;

  return (
    <section
      id="about"
      className="relative bg-[#F3EEE4] text-[#0A1628] py-24 lg:py-32 overflow-hidden blueprint-grid-ivory border-y border-[#0A1628]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Technical Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A1628]/15 pb-4 font-mono text-[11px] text-[#0A1628]/60">
          <div className="flex items-center space-x-3">
            <span className="text-[#B8924A] font-bold">SECTION 06</span>
            <span className="hidden sm:inline">{"//"}</span>
            <span className="tracking-widest uppercase">THE ARCHITECTURAL DOCTRINE</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-[#B8924A] font-semibold uppercase">EST. {site.establishedYear} • {site.state}</span>
            <span>STRUCTURAL PURITY</span>
          </div>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-12 mb-16">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#B8924A] uppercase block font-semibold">
              WHY {site.companyName.toUpperCase()}
            </span>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight leading-[1.08]"
            >
              Four principles of <br />
              <span className="italic font-light text-[#B8924A]">uncompromising structural mastery</span>.
            </Reveal>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <div className="dimension-line-h">
              <span className="bg-[#F3EEE4] px-2 font-mono text-[10px] text-[#B8924A] tracking-wider z-10">
                128&apos;-0&quot; AXIAL INTEGRITY
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#0A1628]/70 leading-relaxed font-light">
              We reject cosmetic plaster and superficial real estate veneer. Every development is an enduring monument engineered for centuries.
            </p>
          </div>
        </div>

        {/* Editorial Asymmetrical Layout (Not Equal Cards) */}
        <div className="space-y-12">
          {/* Row 1: Large Wide Spread (Point 01) */}
          {points[0] && (
            <div className="group relative border border-[#0A1628]/20 bg-[#FAF7F2] p-6 sm:p-10 shadow-[0_4px_24px_rgba(10,22,40,0.03)] hover:border-[#B8924A] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-2">
                  <span className="font-serif text-6xl sm:text-7xl lg:text-8xl text-[#B8924A]/40 group-hover:text-[#B8924A] transition-colors block font-light leading-none">
                    01
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-[#B8924A] uppercase mt-2 block">
                    {points[0].code}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-medium leading-snug">
                    {points[0].title}
                  </h3>
                  <div className="font-mono text-xs text-[#B8924A] tracking-wider uppercase">
                    {points[0].subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[#0A1628]/75 leading-relaxed font-light">
                    {points[0].description}
                  </p>
                </div>

                <div className="lg:col-span-4 border-l border-[#0A1628]/15 pl-6 space-y-2">
                  <span className="font-mono text-[10px] text-[#0A1628]/50 block uppercase">
                    ENGINEERING METRIC
                  </span>
                  <span className="font-mono text-sm sm:text-base text-[#0A1628] font-bold block">
                    {points[0].metric}
                  </span>
                  <span className="text-xs text-[#0A1628]/60 font-light block">
                    100% monolithic reinforced structural foundation
                  </span>
                </div>
              </div>

              {/* Animated Line Reveal */}
              <div className="w-full h-[1px] bg-[#0A1628]/15 mt-6 relative overflow-hidden">
                <div className="w-0 group-hover:w-full h-full bg-[#B8924A] transition-all duration-700" />
              </div>
            </div>
          )}

          {/* Row 2: Asymmetric 2-Column Split (Point 02 & Point 03) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Point 02 (5 cols) */}
            {points[1] && (
              <div className="lg:col-span-5 group relative border border-[#0A1628]/20 bg-[#EDE7DC] p-6 sm:p-8 flex flex-col justify-between hover:border-[#B8924A] transition-all duration-300">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-5xl sm:text-6xl text-[#B8924A]/40 group-hover:text-[#B8924A] transition-colors font-light leading-none">
                      02
                    </span>
                    <span className="font-mono text-[10px] text-[#B8924A] uppercase bg-[#0A1628]/5 px-2 py-1">
                      {points[1].code}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#0A1628] font-medium leading-snug">
                    {points[1].title}
                  </h3>
                  <div className="font-mono text-xs text-[#B8924A] tracking-wider uppercase">
                    {points[1].subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[#0A1628]/75 leading-relaxed font-light">
                    {points[1].description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#0A1628]/15 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#0A1628]/60">THERMAL DELTA</span>
                  <span className="text-[#B8924A] font-bold">{points[1].metric}</span>
                </div>
              </div>
            )}

            {/* Point 03 (7 cols) */}
            {points[2] && (
              <div className="lg:col-span-7 group relative border border-[#0A1628]/20 bg-[#FAF7F2] p-6 sm:p-8 flex flex-col justify-between hover:border-[#B8924A] transition-all duration-300">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-5xl sm:text-6xl text-[#B8924A]/40 group-hover:text-[#B8924A] transition-colors font-light leading-none">
                      03
                    </span>
                    <span className="font-mono text-[10px] text-[#B8924A] uppercase bg-[#0A1628]/5 px-2 py-1">
                      {points[2].code}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-medium leading-snug">
                    {points[2].title}
                  </h3>
                  <div className="font-mono text-xs text-[#B8924A] tracking-wider uppercase">
                    {points[2].subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[#0A1628]/75 leading-relaxed font-light">
                    {points[2].description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#0A1628]/15 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#0A1628]/60">VOLUME CLEARANCE</span>
                  <span className="text-[#B8924A] font-bold">{points[2].metric}</span>
                </div>
              </div>
            )}
          </div>

          {/* Row 3: Offset Right Feature Card (Point 04) */}
          {points[3] && (
            <div className="group relative border border-[#0A1628]/20 bg-[#FAF7F2] p-6 sm:p-10 hover:border-[#B8924A] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-2">
                  <span className="font-serif text-6xl sm:text-7xl lg:text-8xl text-[#B8924A]/40 group-hover:text-[#B8924A] transition-colors block font-light leading-none">
                    04
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-[#B8924A] uppercase mt-2 block">
                    {points[3].code}
                  </span>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-medium leading-snug">
                    {points[3].title}
                  </h3>
                  <div className="font-mono text-xs text-[#B8924A] tracking-wider uppercase">
                    {points[3].subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[#0A1628]/75 leading-relaxed font-light">
                    {points[3].description}
                  </p>
                </div>

                <div className="lg:col-span-3 border-l border-[#0A1628]/15 pl-6 space-y-2">
                  <span className="font-mono text-[10px] text-[#0A1628]/50 block uppercase">
                    GOVERNANCE AUDIT
                  </span>
                  <span className="font-mono text-sm sm:text-base text-[#B8924A] font-bold block">
                    {points[3].metric}
                  </span>
                  <span className="text-xs text-[#0A1628]/60 font-light block">
                    RERA ID: {site.reraNumber}
                  </span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-[#0A1628]/15 mt-6 relative overflow-hidden">
                <div className="w-0 group-hover:w-full h-full bg-[#B8924A] transition-all duration-700" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
