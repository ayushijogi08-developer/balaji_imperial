"use client";

import React from "react";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { Compass, Layers, ShieldCheck, Wind, Quote } from "lucide-react";

export default function Philosophy() {
  const iconMap = [Layers, Wind, Compass, ShieldCheck];

  return (
    <section
      id="about"
      className="relative bg-[#F3EEE4] text-[#0A1628] py-24 lg:py-32 overflow-hidden blueprint-grid-ivory border-y border-[#0A1628]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        {/* Top Architectural Measurement Bar */}
        <div className="flex flex-wrap items-center justify-between border-b border-[#0A1628]/15 pb-4 font-mono text-[11px] text-[#0A1628]/60">
          <div className="flex items-center space-x-3">
            <span className="text-[#B8924A] font-bold">SECTION 02</span>
            <span className="hidden sm:inline">{"//"}</span>
            <span className="tracking-widest uppercase">THE ARCHITECTURAL DOCTRINE</span>
          </div>
          <div className="hidden sm:flex items-center space-x-6 tracking-wider">
            <span className="uppercase">{site.officeAddress.city} • {site.officeAddress.line2}</span>
            <span>STRUCTURAL LIFESPAN &gt; 100 YEARS</span>
          </div>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#B8924A] uppercase block font-semibold">
              OUR STRUCTURAL PHILOSOPHY
            </span>
            <Reveal
              as="h2"
              delay={0.1}
              duration={1.0}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight leading-[1.08]"
            >
              We do not build generic towers. <br />
              We sculpt <span className="italic font-light text-[#B8924A]">enduring sanctuaries</span> for generations.
            </Reveal>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="dimension-line-h">
              <span className="bg-[#F3EEE4] px-2 font-mono text-[10px] text-[#B8924A] tracking-wider z-10">
                {"128'-0\" SITE AXIS"}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#0A1628]/70 leading-relaxed font-light">
              Founded over {site.counters.yearsExperience} in {site.state}, {site.companyName} operates at the intersection of classical proportion and contemporary engineering fidelity.
            </p>
          </div>
        </div>

        {/* The 4 Architectural Tenets from site.json */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pt-8 border-t border-[#0A1628]/10">
          {site.whyChooseUs.map((tenet, idx) => {
            const Icon = iconMap[idx % iconMap.length];
            return (
              <div
                key={tenet.code}
                className="group relative p-6 sm:p-8 bg-[#FAF7F2] border border-[#0A1628]/15 hover:border-[#B8924A] transition-all duration-300 shadow-[0_4px_20px_rgba(10,22,40,0.03)]"
                data-cursor="DOCTRINE"
              >
                <span className="absolute top-0 right-0 font-mono text-[10px] text-[#B8924A] bg-[#0A1628]/5 px-2.5 py-1 border-b border-l border-[#0A1628]/10">
                  {tenet.code}
                </span>

                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 border border-[#B8924A]/60 flex items-center justify-center text-[#B8924A] group-hover:bg-[#B8924A] group-hover:text-[#F3EEE4] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0A1628] font-medium leading-snug">
                      {tenet.title}
                    </h3>
                    <span className="font-mono text-[10px] tracking-widest text-[#B8924A] uppercase">
                      {tenet.subtitle}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#0A1628]/75 leading-relaxed font-light mt-3">
                  {tenet.description}
                </p>

                <div className="mt-6 pt-4 border-t border-[#0A1628]/10 flex items-center justify-between font-mono text-[10px] text-[#0A1628]/60">
                  <span>METRIC STANDARD</span>
                  <span className="text-[#B8924A] font-bold tracking-wider">
                    {tenet.metric}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Founder & Managing Director Statement from site.json */}
        <div className="mt-16 border border-[#0A1628]/20 bg-[#EDE7DC] p-6 sm:p-10 relative">
          <div className="absolute top-3 left-4 font-mono text-[9px] text-[#B8924A] tracking-widest uppercase">
            FOUNDER&apos;S ARCHITECTURAL MANIFESTO // {site.establishedYear}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-8 space-y-4">
              <Quote className="w-8 h-8 text-[#B8924A]/60" />
              <blockquote className="font-serif text-xl sm:text-2xl text-[#0A1628] italic font-light leading-relaxed">
                &ldquo;{site.founder.quote}&rdquo;
              </blockquote>
              <p className="text-xs sm:text-sm text-[#0A1628]/75 font-light leading-relaxed">
                {site.founder.story}
              </p>
              <div className="pt-2 font-mono text-xs">
                <span className="font-bold text-[#0A1628] block">{site.founder.name}</span>
                <span className="text-[#B8924A] text-[11px] block">{site.founder.title} • {site.founder.experienceYears}</span>
              </div>
            </div>

            <div className="lg:col-span-4 border-l border-[#0A1628]/15 pl-6 space-y-4 font-mono text-xs">
              <span className="text-[#B8924A] font-bold block tracking-wider uppercase">
                ESTABLISHED MILESTONES
              </span>
              <ul className="space-y-3">
                {site.timeline.slice(0, 4).map((t, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <span className="font-bold text-[#0A1628] shrink-0">{t.year}</span>
                    <span className="text-[#0A1628]/70 text-[11px] leading-tight">{t.milestone}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Metric Counters from site.json */}
        <div className="mt-10 border border-[#0A1628]/20 bg-[#FAF7F2] p-6 sm:p-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="border-r border-[#0A1628]/15 pr-4 last:border-none">
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] block">
                {site.counters.yearsExperience}
              </span>
              <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase mt-1 block">
                Engineering Legacy
              </span>
            </div>
            <div className="border-r border-[#0A1628]/15 pr-4 last:border-none">
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] block">
                {site.counters.happyFamilies}
              </span>
              <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase mt-1 block">
                Resident Families
              </span>
            </div>
            <div className="border-r border-[#0A1628]/15 pr-4 last:border-none">
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] block">
                {site.counters.sqFtConstructed}
              </span>
              <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase mt-1 block">
                Sq.Ft Constructed
              </span>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] block">
                {site.counters.onTimeCompliance}
              </span>
              <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase mt-1 block">
                MahaRERA On-Time
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
