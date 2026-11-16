"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { ArrowUpRight, Compass, ShieldCheck, SlidersHorizontal, MapPin } from "lucide-react";
import FooterMonumental from "@/components/FooterMonumental";

type FilterStatus = "All" | "Ongoing" | "Upcoming" | "Completed";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("All");

  const filterCounts = useMemo(() => {
    return {
      All: projects.length,
      Ongoing: projects.filter((p) => p.status === "Ongoing").length,
      Upcoming: projects.filter((p) => p.status === "Upcoming").length,
      Completed: projects.filter((p) => p.status === "Completed").length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.status === activeFilter);
  }, [activeFilter]);

  const filterOptions: FilterStatus[] = ["All", "Ongoing", "Upcoming", "Completed"];

  // Layout span configuration for editorial masonry feel
  const getCardLayoutClasses = (index: number) => {
    const pattern = index % 6;
    switch (pattern) {
      case 0:
        return "lg:col-span-8 aspect-[16/10] sm:aspect-[16/9]"; // Featured wide landscape
      case 1:
        return "lg:col-span-4 aspect-[4/5] sm:aspect-[3/4]"; // Tall monolithic tower
      case 2:
        return "lg:col-span-5 aspect-[4/5]"; // Tall architectural frame
      case 3:
        return "lg:col-span-7 aspect-[16/10]"; // Wide panoramic estate
      case 4:
        return "lg:col-span-6 aspect-[16/11]"; // Balanced mid-wide card
      case 5:
        return "lg:col-span-6 aspect-[16/11]"; // Balanced mid-wide card
      default:
        return "lg:col-span-6 aspect-[16/10]";
    }
  };

  const statusBadgeStyles = {
    Ongoing: "bg-[#B8924A] text-[#0A1628] font-bold",
    Upcoming: "bg-[#1F3A5F] text-[#F3EEE4] border border-[#B8924A]/40",
    Completed: "bg-[#143422] text-[#86EFAC] border border-[#86EFAC]/40",
  };

  return (
    <div className="min-h-screen bg-[#0A1628] text-[#F3EEE4] selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* 1. Header / Architectural Hero Bar */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 border-b border-[#1F3A5F]/40 blueprint-grid-dark grain-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb & Datum */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1F3A5F]/40 font-mono text-xs text-[#B8924A] tracking-widest uppercase">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-[#B8924A]" />
              <span>INDEX OF ARCHITECTURAL WORKS</span>
              <span className="text-[#1F3A5F]">|</span>
              <span className="text-[#F3EEE4]/60">{site.state.toUpperCase()} RESIDENCES</span>
            </div>
            <div className="hidden sm:flex items-center space-x-4 text-[#F3EEE4]/50 text-[11px]">
              <span>DATUM: WGS84 • ZONE 43N</span>
              <span>TOTAL PORTFOLIO: {projects.length} LANDMARKS</span>
            </div>
          </div>

          {/* Big Page Title with Mask Reveal */}
          <div className="pt-10 max-w-4xl space-y-4">
            <div className="overflow-hidden">
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[84px] text-[#F3EEE4] font-normal tracking-tight leading-[1.05]">
                Curated Residences <br />
                <span className="italic font-light text-[#B8924A]">&amp; Monolithic Sanctuaries</span>
              </h1>
            </div>

            <p className="text-base sm:text-xl text-[#F3EEE4]/75 font-light leading-relaxed max-w-2xl pt-2">
              Explore our master-planned living enclaves across {site.state}. Every project represents 100% fidelity between municipal CAD blueprints and finished structural stone.
            </p>
          </div>

          {/* Filter Bar with Animated Tabs */}
          <div className="mt-14 pt-6 border-t border-[#1F3A5F]/40 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center space-x-1 sm:space-x-2 p-1 bg-[#050B14] border border-[#1F3A5F]/60 overflow-x-auto max-w-full">
              <div className="px-3 py-1.5 flex items-center space-x-2 font-mono text-[10px] text-[#B8924A] uppercase tracking-wider hidden md:flex shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>FILTER</span>
              </div>

              {filterOptions.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative px-3 sm:px-4 py-1.5 sm:py-2 font-mono text-xs tracking-wider uppercase transition-all duration-300 flex items-center space-x-1.5 sm:space-x-2 shrink-0 ${
                      isActive
                        ? "text-[#0A1628] font-bold"
                        : "text-[#F3EEE4]/70 hover:text-[#B8924A]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeFilterPill"
                        className="absolute inset-0 bg-[#B8924A] z-0"
                        transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                    <span
                      className={`relative z-10 text-[10px] px-1.5 py-0.2 rounded-none ${
                        isActive
                          ? "bg-[#0A1628] text-[#B8924A]"
                          : "bg-[#1F3A5F]/60 text-[#F3EEE4]/60"
                      }`}
                    >
                      {filterCounts[filter]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-xs text-[#F3EEE4]/50">
              SHOWING {filteredProjects.length} OF {projects.length} DEVELOPMENTS
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Masonry Grid of Residences */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const layoutClass = getCardLayoutClasses(index);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative border border-[#1F3A5F] bg-[#0E1E36]/70 backdrop-blur-sm p-4 sm:p-6 flex flex-col justify-between transition-all duration-500 hover:border-[#B8924A] ${layoutClass}`}
                  data-cursor="VIEW"
                >
                  {/* Corner CAD Ticks */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#B8924A] z-20" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#B8924A] z-20" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#B8924A] z-20" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#B8924A] z-20" />

                  {/* Top Card Header Ribbon */}
                  <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1F3A5F]/50 font-mono text-[10px] text-[#F3EEE4]/70 z-20">
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B8924A]" />
                      <span className="text-[#B8924A] font-bold uppercase tracking-wider">
                        ENCLAVE 0{index + 1}
                      </span>
                      <span>{"//"}</span>
                      <span>{project.city.toUpperCase()}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-[#F3EEE4]/50 hidden sm:inline">{project.elevation}</span>
                      <span className={`px-2 py-0.5 uppercase tracking-widest text-[9px] ${statusBadgeStyles[project.status]}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Main Visual Image Area */}
                  <Link
                    href={`/projects/${project.id}`}
                    className="relative flex-1 w-full overflow-hidden border border-[#1F3A5F]/70 bg-[#060D18] block"
                  >
                    <Image
                      src={project.images[0]}
                      alt={project.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Architectural Grid & Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060D18] via-transparent to-transparent opacity-85 group-hover:opacity-65 transition-opacity" />

                    {/* Monogram Stamp in corner */}
                    <div className="absolute top-4 left-4 z-10 w-7 h-7 border border-[#B8924A]/60 bg-[#0A1628]/80 flex items-center justify-center font-serif text-xs text-[#F3EEE4]">
                      {site.brandMonogram}
                    </div>

                    {/* Hover Inspect Pill */}
                    <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex items-center space-x-1.5 px-3 py-1 bg-[#B8924A] text-[#0A1628] font-mono text-[10px] uppercase font-bold tracking-wider">
                      <span>Inspect Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>

                    {/* Floating Info Overlay on Image */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <div className="flex items-center space-x-1.5 text-[#B8924A] font-mono text-[11px] mb-1">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span>{project.location}</span>
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F3EEE4] font-medium tracking-tight">
                          {project.name}
                        </h2>
                      </div>

                      <div className="text-right font-mono">
                        <div className="text-[10px] text-[#F3EEE4]/60 uppercase">STARTING FROM</div>
                        <div className="text-sm sm:text-base text-[#B8924A] font-bold">
                          {project.price}
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Card Bottom Meta Bar */}
                  <div className="mt-4 pt-3.5 border-t border-[#1F3A5F]/50 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#F3EEE4]/80">
                    <div className="flex items-center space-x-4">
                      <span className="text-[#B8924A] font-medium">{project.bhkOptions}</span>
                      <span className="text-[#1F3A5F]">|</span>
                      <span>{project.areaSqFt}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1.5 text-[10px] text-[#F3EEE4]/50">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#B8924A]" />
                        <span>{project.reraNumber}</span>
                      </div>

                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center space-x-1 text-[#B8924A] hover:text-[#D4AF67] text-[11px] tracking-wider uppercase font-semibold group-hover:translate-x-1 transition-transform"
                      >
                        <span>VIEW</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Gold Line Draw on Hover */}
                  <div className="w-full h-[1px] bg-[#1F3A5F]/40 mt-3 relative overflow-hidden">
                    <div className="w-0 group-hover:w-full h-full bg-[#B8924A] transition-all duration-700 ease-out" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 3. Comprehensive Footer */}
      <FooterMonumental />
    </div>
  );
}
