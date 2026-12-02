"use client";

import React from "react";
import { site } from "@/lib/site";
import { Quote, Star } from "lucide-react";

export default function TestimonialsMarquee() {
  const testimonials = site.testimonials;
  // Double array to create seamless infinite marquee loop
  const marqueeItems = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="relative bg-[#060D18] text-[#F3EEE4] py-24 lg:py-32 overflow-hidden border-t border-[#1F3A5F]/40 blueprint-grid-dark grain-overlay"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-14">
        {/* Top CAD Tag */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1F3A5F]/40 font-mono text-[11px] text-[#B8924A] uppercase tracking-widest">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 bg-[#B8924A] rounded-full animate-pulse" />
            <span className="font-bold">SECTION 07</span>
            <span className="hidden sm:inline">{"//"}</span>
            <span>RESIDENT VOICES &amp; TESTIMONIALS</span>
          </div>
          <div className="text-[#F3EEE4]/60">
            OVER {site.counters.happyFamilies} FAMILIES ACROSS {site.state.toUpperCase()}
          </div>
        </div>

        {/* Section Headline */}
        <div className="mt-8 max-w-3xl space-y-4">
          <span className="font-mono text-xs tracking-[0.25em] text-[#B8924A] uppercase block font-semibold">
            LIVING IN ARCHITECTURAL FIDELITY
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight leading-[1.1]">
            Reflections from patrons who <br />
            <span className="italic font-light text-[#B8924A]">chose enduring sanctuary</span>.
          </h2>
        </div>
      </div>

      {/* Marquee Viewport with Left/Right Vignette Fades */}
      <div className="relative w-full overflow-hidden py-4 select-none group">
        {/* Left Edge Gradient Fade */}
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#060D18] via-[#060D18]/80 to-transparent z-20 pointer-events-none" />

        {/* Right Edge Gradient Fade */}
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#060D18] via-[#060D18]/80 to-transparent z-20 pointer-events-none" />

        {/* Continuous Marquee Track */}
        <div className="animate-marquee flex items-stretch space-x-6 sm:space-x-8 px-4">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex-none w-[360px] sm:w-[500px] lg:w-[620px] bg-[#0E1E36]/70 border border-[#1F3A5F] p-8 sm:p-10 flex flex-col justify-between backdrop-blur-sm transition-all duration-300 hover:border-[#B8924A] hover:bg-[#112442] shadow-[0_4px_30px_rgba(0,0,0,0.3)] relative group/card"
            >
              {/* Corner CAD Ticks */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B8924A]" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B8924A]" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B8924A]" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B8924A]" />

              {/* Card Header with Quote Mark & Stars */}
              <div className="flex items-center justify-between pb-4 border-b border-[#1F3A5F]/50 mb-6 font-mono text-[10px] text-[#B8924A]">
                <div className="flex items-center space-x-2">
                  <Quote className="w-5 h-5 text-[#B8924A]" />
                  <span className="uppercase tracking-widest">RESIDENCE TESTIMONIAL</span>
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#B8924A] text-[#B8924A]" />
                  ))}
                </div>
              </div>

              {/* The Quote in Big Serif Text */}
              <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#F3EEE4] font-normal italic leading-relaxed mb-8 group-hover/card:text-[#FAF7F2] transition-colors">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Resident Sign-off & Architectural Coordinate */}
              <div className="pt-4 border-t border-[#1F3A5F]/50 flex items-end justify-between font-mono">
                <div>
                  <div className="text-sm sm:text-base font-serif text-[#F3EEE4] font-semibold tracking-wide">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#B8924A] mt-0.5 tracking-wider">
                    {item.residence}
                  </div>
                  <div className="text-[10px] text-[#F3EEE4]/50 mt-0.5">
                    {item.city}
                  </div>
                </div>

                <div className="text-right text-[10px] text-[#F3EEE4]/40">
                  <div className="text-[#B8924A]">VERIFIED PATRON</div>
                  <div>CAD BLUEPRINT HANDOVER</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="mt-8 text-center font-mono text-[10px] text-[#F3EEE4]/40 tracking-widest uppercase">
        HOVER OVER ANY CARD TO PAUSE MARQUEE • VERIFIED RESIDENT TESTIMONIALS
      </div>
    </section>
  );
}
