"use client";

import React from "react";
import { site } from "@/lib/site";
import { Quote, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import GoldLine from "@/components/GoldLine";

export default function TestimonialsMarquee() {
  const testimonials = site.testimonials;
  // 4 sets create a perfectly balanced seamless infinite marquee loop with -50% translateX
  const marqueeItems = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];

  return (
    <section
      id="testimonials"
      className="relative bg-[#EAE2D3] text-[#0A1628] py-10 sm:py-12 lg:py-12 overflow-hidden border-t border-[#0A1628]/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-6 sm:mb-8 lg:mb-10 w-full">
        {/* Section Headline */}
        <div className="max-w-3xl space-y-2 sm:space-y-3">
          <span className="font-mono text-[13px] sm:text-xs tracking-[0.16em] text-[#7A5A22] uppercase block font-semibold">
            WHAT OUR RESIDENTS SAY
          </span>
          <Reveal
            as="h2"
            delay={0}
            className="font-serif text-2xl sm:text-4xl lg:text-[42px] text-[#0A1628] font-normal tracking-tight leading-[1.12]"
          >
            Families who
          </Reveal>
          <Reveal
            as="h2"
            delay={0.12}
            className="font-serif text-2xl sm:text-4xl lg:text-[42px] text-[#0A1628] font-normal tracking-tight leading-[1.12]"
          >
            <span className="italic font-light text-[#7A5A22]">found their home</span>.
          </Reveal>
          <GoldLine delay={0.3} className="mt-5" />
        </div>
      </div>

      {/* Marquee Viewport with Left/Right Vignette Fades */}
      <div className="relative w-full overflow-hidden py-2 sm:py-3 select-none group">
        {/* Left Edge Gradient Fade */}
        <div className="max-sm:hidden absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#EAE2D3] via-[#EAE2D3]/90 to-transparent z-20 pointer-events-none" />

        {/* Right Edge Gradient Fade */}
        <div className="max-sm:hidden absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#EAE2D3] via-[#EAE2D3]/90 to-transparent z-20 pointer-events-none" />

        {/* Continuous Marquee Track */}
        <div className="animate-marquee max-sm:[animation:none] max-sm:w-full max-sm:will-change-auto max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden flex items-stretch gap-5 sm:gap-7 px-4">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className={`flex-none max-sm:snap-center max-sm:w-[85%] w-[300px] sm:w-[420px] lg:w-[480px] bg-[#FAF7F2] border border-[#0A1628]/10 shadow-[0_16px_40px_-24px_rgba(10,22,40,0.22)] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#B8924A] hover:shadow-[0_24px_50px_-20px_rgba(10,22,40,0.3)] relative group/card ${
                idx >= testimonials.length ? "max-sm:hidden" : ""
              }`}
            >
              {/* Card Header with Quote Mark & Stars */}
              <div className="flex items-center justify-between pb-3 border-b border-[#0A1628]/10 mb-4 font-mono text-xs text-[#7A5A22]">
                <div className="flex items-center space-x-2">
                  <Quote className="w-4 h-4 text-[#B8924A]" />
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#B8924A] text-[#B8924A]" />
                  ))}
                </div>
              </div>

              {/* The Quote in Big Serif Text */}
              <p className="font-serif text-base sm:text-lg lg:text-xl text-[#0A1628] font-normal italic leading-snug sm:leading-relaxed mb-5">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Resident Sign-off & Architectural Coordinate */}
              <div className="pt-3 border-t border-[#0A1628]/10 flex items-end justify-between font-mono">
                <div>
                  <div className="text-sm sm:text-base font-serif text-[#0A1628] font-semibold tracking-wide">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#7A5A22] mt-0.5 tracking-wider">
                    {item.residence}
                  </div>
                  <div className="text-[13px] sm:text-xs text-[#0A1628]/60 mt-0.5">
                    {item.city}
                  </div>
                </div>

                <div className="text-right text-[13px] text-[#7A5A22] tracking-wider uppercase font-semibold hidden sm:block">
                  Verified Resident
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
