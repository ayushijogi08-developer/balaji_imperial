"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Project, FloorPlanItem } from "@/lib/types";
import { Compass, MessageSquare } from "lucide-react";
import { site, getWhatsAppUrl } from "@/lib/site";

interface FloorPlanStudioProps {
  projects: Project[];
}

export default function FloorPlanStudio({ projects }: FloorPlanStudioProps) {
  // Select first project with floor plans
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const currentProject = projects[selectedProjectIndex] || projects[0];

  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
  const currentPlan: FloorPlanItem =
    currentProject.floorPlan[selectedPlanIndex] || currentProject.floorPlan[0];

  const whatsappMessage = `Hello ${site.companyName}, I am reviewing the architectural floor plans for ${currentProject.name} (${currentPlan.type}). Please share the full high-resolution CAD drawing set and technical brochure.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);

  return (
    <section
      id="floor-plans"
      className="relative bg-[#F3EEE4] text-[#0A1628] py-24 lg:py-32 overflow-hidden blueprint-grid-ivory border-y border-[#0A1628]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Technical Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A1628]/15 pb-4 font-mono text-[11px] text-[#0A1628]/60">
          <div className="flex items-center space-x-3">
            <span className="text-[#B8924A] font-bold">SECTION 04</span>
            <span>{"//"}</span>
            <span className="tracking-widest uppercase">
              INTERACTIVE CAD BLUEPRINT STUDIO
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-[#B8924A] font-semibold">SCALE: 1:100 METRIC</span>
            <span>NORTH ORIENTED</span>
          </div>
        </div>

        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-12 mb-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#B8924A] uppercase block font-semibold">
              STRUCTURAL PLANS &amp; DIMENSIONS
            </span>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight leading-[1.08]"
            >
              Precision layout plans <br />
              <span className="italic font-light text-[#B8924A]">crafted without wasted space</span>.
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#0A1628]/70 leading-relaxed font-light">
              Every room is dimensioned for true cross-ventilation, natural sunlight paths, and furniture circulation. Explore real unit footprints below.
            </p>
          </div>
        </div>

        {/* Studio Controls: Project Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#0A1628]/10">
          <span className="font-mono text-[11px] text-[#0A1628]/50 uppercase tracking-widest mr-2">
            SELECT RESIDENCE:
          </span>
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => {
                setSelectedProjectIndex(idx);
                setSelectedPlanIndex(0);
              }}
              className={`px-3.5 py-1.5 font-mono text-xs tracking-wider transition-all border ${
                selectedProjectIndex === idx
                  ? "bg-[#0A1628] text-[#F3EEE4] border-[#0A1628] font-bold shadow-sm"
                  : "bg-[#FAF7F2] text-[#0A1628]/70 border-[#0A1628]/20 hover:border-[#B8924A]"
              }`}
              data-cursor="SELECT"
            >
              {proj.name}
            </button>
          ))}
        </div>

        {/* Plan Configuration Sub-tabs */}
        {currentProject.floorPlan && currentProject.floorPlan.length > 1 && (
          <div className="flex flex-wrap items-center gap-3 py-4 font-mono text-xs">
            <span className="text-[#0A1628]/50 text-[11px] uppercase tracking-wider">
              LAYOUT OPTION:
            </span>
            {currentProject.floorPlan.map((fp, fpIdx) => (
              <button
                key={fpIdx}
                onClick={() => setSelectedPlanIndex(fpIdx)}
                className={`px-3 py-1 text-[11px] tracking-wider transition-all ${
                  selectedPlanIndex === fpIdx
                    ? "bg-[#B8924A] text-[#0A1628] font-bold"
                    : "bg-[#EDE7DC] text-[#0A1628]/70 hover:bg-[#E5DDCF]"
                }`}
              >
                {fp.type}
              </button>
            ))}
          </div>
        )}

        {/* Blueprint Display Station */}
        <div className="mt-6 border border-[#0A1628]/20 bg-[#FAF7F2] p-4 sm:p-8 relative">
          {/* Top CAD Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#0A1628]/15 font-mono text-xs">
            <div>
              <span className="text-[#B8924A] font-bold mr-2">
                PLAN: {currentPlan.type}
              </span>
              <span className="text-[#0A1628]/50">
                OVERALL EXTENT: {currentPlan.dimensionString}
              </span>
            </div>

            <div className="flex items-center space-x-6 text-[#0A1628]/70">
              <span>CARPET: {currentPlan.carpetArea}</span>
              <span>BUILT-UP: {currentPlan.superBuiltUp}</span>
            </div>
          </div>

          {/* Interactive Workspace Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-8">
            {/* Left: Dimensioned CAD Preview Frame (7 cols) */}
            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[4/3] bg-[#0A1628] border-2 border-[#0A1628] p-4 overflow-hidden group blueprint-grid-dark">
                {/* Compass Marker */}
                <div className="absolute top-4 right-4 z-20 flex flex-col items-center bg-[#0A1628]/80 border border-[#B8924A] p-2">
                  <Compass className="w-5 h-5 text-[#B8924A]" />
                  <span className="font-mono text-[9px] text-[#B8924A] font-bold mt-0.5">
                    N 0°
                  </span>
                </div>

                {/* Dimension Arrow Motif top */}
                <div className="absolute top-3 left-4 right-20 h-[1px] bg-[#B8924A]/60 flex items-center justify-center">
                  <span className="bg-[#0A1628] px-2 font-mono text-[9px] text-[#B8924A]">
                    &lt;--- {currentPlan.dimensionString} ---&gt;
                  </span>
                </div>

                {/* Floor Plan Imagery */}
                <div className="relative w-full h-full">
                  <Image
                    src={currentPlan.image}
                    alt={currentPlan.type}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0A1628]/40" />

                  {/* Interactive Dimension Pins */}
                  <div className="absolute top-1/4 left-1/4 bg-[#0A1628]/90 border border-[#B8924A] px-2.5 py-1 backdrop-blur-sm">
                    <span className="font-mono text-[9px] text-[#F3EEE4] block">
                      LIVING SALON
                    </span>
                    <span className="font-mono text-[10px] text-[#B8924A] font-bold">
                      {currentPlan.cadLayout.livingSalon}
                    </span>
                  </div>

                  <div className="absolute bottom-1/4 right-1/4 bg-[#0A1628]/90 border border-[#B8924A] px-2.5 py-1 backdrop-blur-sm">
                    <span className="font-mono text-[9px] text-[#F3EEE4] block">
                      MASTER SUITE
                    </span>
                    <span className="font-mono text-[10px] text-[#B8924A] font-bold">
                      {currentPlan.cadLayout.masterSuite}
                    </span>
                  </div>
                </div>

                {/* Dimension Arrow Motif Bottom */}
                <div className="absolute bottom-3 left-4 right-4 h-[1px] bg-[#B8924A]/60 flex items-center justify-center">
                  <span className="bg-[#0A1628] px-2 font-mono text-[9px] text-[#B8924A]">
                    {"CEILING CLEARANCE // 11'-6\" MINIMUM"}
                  </span>
                </div>
              </div>

              {/* RERA Verification Note */}
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#0A1628]/60">
                <span>{currentProject.reraNumber}</span>
                <span>ARCHITECTURAL SCALE 1:100</span>
              </div>
            </div>

            {/* Right: Dimension Schedule & Direct Download (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-[11px] tracking-widest text-[#B8924A] uppercase block">
                  ROOM DIMENSION SCHEDULE
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-medium mt-1">
                  {currentPlan.type}
                </h3>
                <p className="text-xs sm:text-sm text-[#0A1628]/70 font-light mt-2 leading-relaxed">
                  {currentPlan.description}
                </p>
              </div>

              {/* Cad Layout Dimensions Table */}
              <div className="border border-[#0A1628]/15 bg-[#EDE7DC] divide-y divide-[#0A1628]/10 font-mono text-xs">
                <div className="p-3 flex justify-between items-center">
                  <span className="text-[#0A1628]/70">Grand Living &amp; Dining Salon</span>
                  <span className="text-[#0A1628] font-bold">
                    {currentPlan.cadLayout.livingSalon}
                  </span>
                </div>
                <div className="p-3 flex justify-between items-center">
                  <span className="text-[#0A1628]/70">Master Bedroom En-Suite</span>
                  <span className="text-[#0A1628] font-bold">
                    {currentPlan.cadLayout.masterSuite}
                  </span>
                </div>
                <div className="p-3 flex justify-between items-center">
                  <span className="text-[#0A1628]/70">Cantilevered Sky Balcony</span>
                  <span className="text-[#0A1628] font-bold">
                    {currentPlan.cadLayout.skyBalcony}
                  </span>
                </div>
                <div className="p-3 flex justify-between items-center">
                  <span className="text-[#0A1628]/70">Chef&apos;s Prep Kitchen &amp; Utility</span>
                  <span className="text-[#0A1628] font-bold">
                    {currentPlan.cadLayout.kitchenPrep}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 py-3.5 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-md"
                  data-cursor="REQUEST"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request Full CAD Drawing Set</span>
                </a>

                <div className="font-mono text-[10px] text-center text-[#0A1628]/50">
                  Includes electrical points, plumbing risers, and structural column grid.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
