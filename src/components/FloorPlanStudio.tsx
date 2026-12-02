"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Project, FloorPlanItem } from "@/lib/types";
import { Compass, MessageSquare, Download, Calendar, Phone } from "lucide-react";
import { site, getWhatsAppUrl, getPhoneTel } from "@/lib/site";
import { useEnquiry } from "@/components/EnquiryContext";

interface FloorPlanStudioProps {
  projects: Project[];
}

export default function FloorPlanStudio({ projects }: FloorPlanStudioProps) {
  const { openEnquiryModal } = useEnquiry();
  // Select first project with floor plans
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const currentProject = projects[selectedProjectIndex] || projects[0];

  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
  const currentPlan: FloorPlanItem =
    currentProject.floorPlan[selectedPlanIndex] || currentProject.floorPlan[0];

  const whatsappMessage = `Hello ${site.companyName}, I am reviewing the architectural floor plans for ${currentProject.name} (${currentPlan.type}). Please share the full high-resolution CAD drawing set and technical brochure.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);
  const phoneTel = getPhoneTel();

  return (
    <section
      id="floor-plans"
      className="relative bg-[#F3EEE4] text-[#0A1628] py-28 lg:py-36 overflow-hidden blueprint-grid-ivory border-y border-[#0A1628]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Technical Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A1628]/15 pb-4 font-mono text-[13px] text-[#0A1628]/60">
          <div className="flex items-center space-x-3">
            <span className="text-[#7A5A22] font-bold">SECTION 04</span>
            <span className="hidden sm:inline">{"//"}</span>
            <span className="tracking-widest uppercase">
              INTERACTIVE CAD BLUEPRINT STUDIO
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-[#7A5A22] font-semibold">SCALE: 1:100 METRIC</span>
            <span>NORTH ORIENTED</span>
          </div>
        </div>

        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-12 mb-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#7A5A22] uppercase block font-semibold">
              STRUCTURAL PLANS &amp; DIMENSIONS
            </span>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight leading-[1.08]"
            >
              Precision layout plans <br />
              <span className="italic font-light text-[#7A5A22]">crafted without wasted space</span>.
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
          <span className="font-mono text-[13px] text-[#0A1628]/50 uppercase tracking-widest mr-2">
            SELECT RESIDENCE:
          </span>
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => {
                setSelectedProjectIndex(idx);
                setSelectedPlanIndex(0);
              }}
              className={`px-3.5 py-1.5 font-mono text-xs tracking-wider transition-all border ${selectedProjectIndex === idx
                  ? "bg-[#F3EEE4] text-[#0A1628] border-[#0A1628] font-bold shadow-sm"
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
            <span className="text-[#0A1628]/50 text-[13px] uppercase tracking-wider">
              LAYOUT OPTION:
            </span>
            {currentProject.floorPlan.map((fp, fpIdx) => (
              <button
                key={fpIdx}
                onClick={() => setSelectedPlanIndex(fpIdx)}
                className={`px-3 py-1 text-[13px] tracking-wider transition-all ${selectedPlanIndex === fpIdx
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
        <div className="mt-6 border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-4 sm:p-8 relative">
          {/* Top CAD Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#0A1628]/15 font-mono text-xs">
            <div>
              <span className="text-[#7A5A22] font-bold mr-2">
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
              <div className="relative aspect-[4/3] bg-[#F3EEE4] border-2 border-[#0A1628] p-4 overflow-hidden group blueprint-grid-ivory">
                {/* Compass Marker */}
                <div className="absolute top-4 right-4 z-20 flex flex-col items-center bg-[#F3EEE4]/80 border border-[#B8924A] p-2">
                  <Compass className="w-5 h-5 text-[#7A5A22]" />
                  <span className="font-mono text-[9px] text-[#7A5A22] font-bold mt-0.5">
                    N 0°
                  </span>
                </div>

                {/* Dimension Arrow Motif top */}
                <div className="absolute top-3 left-4 right-20 h-[1px] bg-[#B8924A]/60 flex items-center justify-center">
                  <span className="bg-[#F3EEE4] px-2 font-mono text-[9px] text-[#7A5A22]">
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
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Dimension Arrow Motif Bottom */}
                <div className="absolute bottom-3 left-4 right-4 h-[1px] bg-[#B8924A]/60 flex items-center justify-center">
                  <span className="bg-[#F3EEE4] px-2 font-mono text-[9px] text-[#7A5A22]">
                    {"CEILING CLEARANCE // 11'-6\" MINIMUM"}
                  </span>
                </div>
              </div>

              {/* RERA Verification Note */}
              <div className="mt-3 flex items-center justify-between font-mono text-[13px] text-[#0A1628]/60">
                <span>{currentProject.reraNumber}</span>
                <span>ARCHITECTURAL SCALE 1:100</span>
              </div>
            </div>

            {/* Right: Dimension Schedule & Direct Download (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-[13px] tracking-widest text-[#7A5A22] uppercase block">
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
              <div className="border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#EDE7DC] divide-y divide-[#0A1628]/10 font-mono text-xs">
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
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ project: currentProject.name, mode: "visit" })}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-md"
                  data-cursor="VISIT"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF67]" />
                  <span>Schedule Site Visit for this Plan</span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={`/brochures/${currentProject.id}-brochure.pdf`}
                    download
                    className="flex items-center justify-center space-x-1.5 py-2.5 px-3 border border-[#1F3A5F]/30 hover:border-[#B8924A] bg-[#FAF7F2] text-[#0A1628] hover:text-[#7A5A22] font-mono text-xs tracking-wider uppercase font-semibold transition-colors"
                    data-cursor="BROCHURE"
                  >
                    <Download className="w-3.5 h-3.5 text-[#7A5A22]" />
                    <span>Download Brochure</span>
                  </a>

                  <a
                    href={phoneTel}
                    className="flex items-center justify-center space-x-1.5 py-2.5 px-3 border border-[#B8924A] bg-[#FAF7F2] text-[#7A5A22] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#B8924A] hover:text-[#0A1628] transition-colors"
                    data-cursor="CALL"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Sales Desk</span>
                  </a>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-sm"
                  data-cursor="REQUEST"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
                  <span>Request Full CAD Drawing Set on WhatsApp</span>
                </a>

                <div className="font-mono text-[13px] text-center text-[#0A1628]/50">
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
