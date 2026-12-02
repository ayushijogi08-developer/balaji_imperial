"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { ArrowUpRight, Compass, ShieldCheck, SlidersHorizontal, MapPin } from "lucide-react";
import FooterMonumental from "@/components/FooterMonumental";
import ImageReveal from "@/components/ImageReveal";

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
  const getCardLayoutClasses = (_index: number) => "lg:col-span-6";

  const statusBadgeStyles = {
    Ongoing: "bg-[#B8924A] text-[#0A1628] font-bold",
    Upcoming: "bg-[#1F3A5F] text-[#F3EEE4] border border-[#B8924A]/50 font-bold",
    Completed: "bg-[#143422] text-[#86EFAC] border border-[#86EFAC]/40",
  };

  return (
    <div className="min-h-screen bg-[#F3EEE4] text-[#0A1628] selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* 1. Header / Architectural Hero Bar */}
      <section className="relative pt-[7.5rem] pb-4 sm:pt-32 sm:pb-5 border-b border-[#1F3A5F]/20 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb & Datum */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1F3A5F]/20 font-mono text-xs text-[#7A5A22] tracking-[0.14em] uppercase">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-[#7A5A22]" />
              <span>INDEX OF ARCHITECTURAL WORKS</span>
              <span className="text-[#1F3A5F]">|</span>
              <span className="text-[#0A1628]/60">{site.state.toUpperCase()} RESIDENCES</span>
            </div>
            <div className="hidden sm:flex items-center space-x-4 text-[#0A1628]/50 text-[13px]">
              <span>DATUM: WGS84 • ZONE 43N</span>
              <span>TOTAL PORTFOLIO: {projects.length} LANDMARKS</span>
            </div>
          </div>

          {/* Big Page Title with Mask Reveal */}
          <div className="pt-6 max-w-4xl space-y-3">
            <div className="overflow-hidden">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#0A1628] font-normal tracking-tight leading-[1.05]">
                Curated Residences <br />
                <span className="italic font-light text-[#7A5A22]">&amp; Monolithic Sanctuaries</span>
              </h1>
            </div>

            <p className="hidden">
              Explore our master-planned living enclaves across {site.state}. Every project represents 100% fidelity between municipal CAD blueprints and finished structural stone.
            </p>
          </div>

          {/* Filter Bar with Animated Tabs */}
          <div className="mt-8 pt-4 border-t border-[#1F3A5F]/20 flex flex-wrap items-center justify-between gap-6">
            <div className="grid grid-cols-2 gap-1 sm:flex sm:items-center sm:space-x-2 p-1 bg-[#FBF8F2] border border-[#1F3A5F]/25 w-full sm:w-auto sm:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="px-3 py-1.5 flex items-center space-x-2 font-mono text-xs text-[#7A5A22] uppercase tracking-wider hidden md:flex shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>FILTER</span>
              </div>

              {filterOptions.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative px-3 sm:px-4 py-1.5 sm:py-2 font-mono text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-1.5 sm:space-x-2 shrink-0 ${isActive
                        ? "text-[#0A1628] font-bold"
                        : "text-[#0A1628]/70 hover:text-[#B8924A]"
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
                      className={`relative z-10 text-xs px-1.5 py-0.2 rounded-none ${isActive
                          ? "bg-[#F3EEE4] text-[#7A5A22]"
                          : "bg-[#1F3A5F]/60 text-[#0A1628]/60"
                        }`}
                    >
                      {filterCounts[filter]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-xs text-[#0A1628]/50">
              SHOWING {filteredProjects.length} OF {projects.length} DEVELOPMENTS
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Masonry Grid of Residences */}
      <section className="py-5 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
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
                  className={`group relative border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] hover:shadow-[0_32px_70px_-28px_rgba(10,22,40,0.35)] bg-[#FAF7F2] p-4 sm:p-5 flex flex-col justify-between transition-all duration-500 hover:border-[#B8924A] ${layoutClass}`}
                >
                  {/* Corner CAD Ticks */}
                  <div className="hidden absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#B8924A] z-20" />
                  <div className="hidden absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#B8924A] z-20" />
                  <div className="hidden absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#B8924A] z-20" />
                  <div className="hidden absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#B8924A] z-20" />

                  {/* Top Card Header Ribbon */}
                  <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1F3A5F]/25 font-mono text-xs text-[#0A1628]/70 z-20">
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B8924A]" />
                      <span>{project.city.toUpperCase()}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-[#0A1628]/50 hidden sm:inline">{project.elevation}</span>
                      <span className={`px-2 py-0.5 uppercase tracking-[0.14em] text-xs ${statusBadgeStyles[project.status]}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Main Visual Image Area */}
                  <Link
                    href={`/projects/${project.id}`}
                    className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-[350px] overflow-hidden border border-[#1F3A5F]/30 bg-[#FBF8F2] block"
                  >
                    <ImageReveal>
                      <Image
                        src={project.images[0]}
                        alt={project.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </ImageReveal>

                    {/* Architectural Grid & Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060D18] via-[#060D18]/60 to-[#060D18]/10 lg:via-[#060D18]/55 lg:to-[#060D18]/10 opacity-95 group-hover:opacity-65 transition-opacity" />

                    {/* Monogram Stamp in corner */}
                    <div className="absolute top-4 left-4 z-10 w-7 h-7 border border-[#B8924A]/60 bg-[#F3EEE4]/80 flex items-center justify-center font-serif text-xs text-[#0A1628]">
                      {site.brandMonogram}
                    </div>

                    {/* Hover Inspect Pill */}
                    <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex items-center space-x-1.5 px-3 py-1 bg-[#B8924A] text-[#0A1628] font-mono text-xs uppercase font-bold tracking-wider">
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>

                    {/* Floating Info Overlay on Image */}
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-10 flex flex-col items-start gap-2 sm:flex-row sm:flex-nowrap sm:items-end sm:justify-between sm:gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start space-x-1.5 text-[#F3EEE4] lg:text-[#D4AF67] font-mono text-xs sm:text-[13px] mb-2 leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,0.75)]">
                          <MapPin className="w-3 h-3 shrink-0 mt-1" />
                          <span>{project.location}</span>
                        </div>
                        <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#F3EEE4] font-medium tracking-tight leading-tight">
                          {project.name}
                        </h2>
                      </div>

                      <div className="text-left sm:text-right font-mono shrink-0 whitespace-nowrap sm:ml-auto">
                        <div className="text-xs text-[#F3EEE4]/90 uppercase">STARTING FROM</div>
                        <div className="text-sm sm:text-base text-[#D4AF67] font-bold">
                          {project.price}
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Card Bottom Meta Bar */}
                  <div className="mt-4 pt-3.5 border-t border-[#1F3A5F]/25 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#0A1628]/80">
                    <div className="flex items-center space-x-4">
                      <span className="text-[#7A5A22] font-medium">{project.bhkOptions}</span>
                      <span className="text-[#1F3A5F]">|</span>
                      <span>{project.areaSqFt}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1.5 text-xs text-[#0A1628]/50">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#7A5A22]" />
                        <span>{project.reraNumber}</span>
                      </div>

                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center space-x-1 text-[#7A5A22] hover:text-[#D4AF67] text-[13px] tracking-wider uppercase font-semibold group-hover:translate-x-1 transition-transform"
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
