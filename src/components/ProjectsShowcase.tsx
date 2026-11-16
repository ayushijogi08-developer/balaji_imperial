"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Project } from "@/lib/types";
import { ArrowUpRight, Maximize2, ShieldCheck } from "lucide-react";

interface ProjectsShowcaseProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export default function ProjectsShowcase({
  projects,
  onSelectProject,
}: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<"All" | "Ongoing" | "Upcoming" | "Completed">("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.status === filter);

  return (
    <section
      id="projects"
      className="relative bg-[#0A1628] text-[#F3EEE4] py-24 lg:py-32 overflow-hidden blueprint-grid-dark grain-overlay"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-[#1F3A5F]/40">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase">
              <span>SECTION 03</span>
              <span>{"//"}</span>
              <span>ARCHITECTURAL PORTFOLIO</span>
            </div>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight"
            >
              Curated Residences <br />
              <span className="italic font-light text-[#B8924A]">&amp; Sky Estates</span>
            </Reveal>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 border border-[#1F3A5F]/60 p-1.5 bg-[#0E1E36]/80 backdrop-blur-sm">
            {(["All", "Ongoing", "Upcoming", "Completed"] as const).map((tab) => {
              const count =
                tab === "All"
                  ? projects.length
                  : projects.filter((p) => p.status === tab).length;
              const isActive = filter === tab;

              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 sm:px-4 py-1.5 font-mono text-xs tracking-wider transition-all duration-200 ${
                    isActive
                      ? "bg-[#B8924A] text-[#0A1628] font-bold shadow-[0_0_12px_rgba(184,146,74,0.3)]"
                      : "text-[#F3EEE4]/70 hover:text-[#F3EEE4] hover:bg-[#1F3A5F]/30"
                  }`}
                  data-cursor="FILTER"
                >
                  {tab.toUpperCase()} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Layout: Alternating Architectural Formats */}
        <div className="space-y-20 sm:space-y-28 mt-16">
          {filteredProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className="group relative border border-[#1F3A5F]/60 bg-[#0E1E36]/40 p-4 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:border-[#B8924A]/70"
              >
                {/* Architectural Corner Notches */}
                <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
                <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
                <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
                <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

                {/* Top Specification Ribbon */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#1F3A5F]/40 font-mono text-[11px] text-[#F3EEE4]/60">
                  <div className="flex items-center space-x-3">
                    <span className="text-[#B8924A] font-bold">
                      ARCH-REF 0{index + 1}
                    </span>
                    <span>|</span>
                    <span className="tracking-wider">{project.location}</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-[#B8924A] font-semibold">{project.status}</span>
                    <span className="text-[#1F3A5F]">•</span>
                    <span>{project.coordinates}</span>
                  </div>
                </div>

                {/* Main Asymmetric Grid */}
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Image Column (7 cols) */}
                  <div
                    className={`relative overflow-hidden cursor-pointer ${
                      isEven ? "lg:col-span-7" : "lg:col-span-7 lg:order-2"
                    }`}
                    onClick={() => onSelectProject(project)}
                    data-cursor="VIEW"
                  >
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-[#1F3A5F]">
                      <Image
                        src={project.images[0]}
                        alt={project.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Film Vignette Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent pointer-events-none" />

                      {/* Dimension Stamp inside photo */}
                      <div className="absolute bottom-3 left-3 bg-[#0A1628]/85 border border-[#1F3A5F] px-3 py-1 font-mono text-[10px] text-[#B8924A]">
                        CEILING: {project.specs.ceilingHeight}
                      </div>

                      {/* Quick Inspect Button */}
                      <button
                        type="button"
                        className="absolute bottom-3 right-3 flex items-center space-x-2 bg-[#0A1628]/90 border border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-all"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect CAD</span>
                      </button>
                    </div>

                    {/* Secondary Thumbnail Strip */}
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {project.images.slice(1, 4).map((thumb, tIdx) => (
                        <div
                          key={tIdx}
                          className="relative aspect-[16/10] overflow-hidden border border-[#1F3A5F]/50 opacity-70 group-hover:opacity-100 transition-opacity"
                        >
                          <Image
                            src={thumb}
                            alt={`${project.name} preview ${tIdx + 1}`}
                            fill
                            sizes="20vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Details Column (5 cols) */}
                  <div
                    className={`space-y-6 ${
                      isEven ? "lg:col-span-5" : "lg:col-span-5 lg:order-1"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-xs tracking-[0.2em] text-[#B8924A] uppercase block">
                        {project.tagline}
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F3EEE4] font-medium tracking-tight mt-1 leading-tight">
                        {project.name}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-[#F3EEE4]/75 leading-relaxed font-light">
                      {project.shortDescription}
                    </p>

                    {/* Architectural Specifications Table */}
                    <div className="grid grid-cols-2 gap-y-3 gap-x-4 border-y border-[#1F3A5F]/40 py-4 font-mono text-xs">
                      <div>
                        <span className="text-[#F3EEE4]/50 block text-[10px]">
                          CONFIGURATION
                        </span>
                        <span className="text-[#F3EEE4] font-medium">
                          {project.bhkOptions}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#F3EEE4]/50 block text-[10px]">
                          CARPET EXTENT
                        </span>
                        <span className="text-[#F3EEE4] font-medium">
                          {project.areaSqFt}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#F3EEE4]/50 block text-[10px]">
                          VALUATION
                        </span>
                        <span className="text-[#B8924A] font-semibold">
                          {project.price}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#F3EEE4]/50 block text-[10px]">
                          POSSESSION TIMELINE
                        </span>
                        <span className="text-[#F3EEE4] font-medium">
                          {project.possession}
                        </span>
                      </div>
                    </div>

                    {/* Architectural Highlights / Amenities */}
                    <div className="space-y-2">
                      <span className="font-mono text-[10px] tracking-wider text-[#B8924A] uppercase block font-semibold">
                        KEY ARCHITECTURAL ELEMENTS
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#F3EEE4]/80 font-light">
                        {project.amenities.slice(0, 3).map((amenity, aIdx) => (
                          <li key={aIdx} className="flex items-start space-x-2">
                            <span className="w-1 h-1 rounded-full bg-[#B8924A] mt-1.5 shrink-0" />
                            <span>{amenity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group inline-flex items-center space-x-2 px-5 py-3 bg-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#D4AF67] transition-colors"
                        data-cursor="DETAILS"
                      >
                        <span>View Blueprints &amp; Specs</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      <div className="font-mono text-[10px] text-[#F3EEE4]/50 flex items-center space-x-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#B8924A]" />
                        <span>{project.reraNumber}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
