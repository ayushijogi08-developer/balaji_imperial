"use client";

import React, { useState, useMemo, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { ArrowUpRight, Compass, MapPin } from "lucide-react";
import FooterMonumental from "@/components/FooterMonumental";
import ImageReveal from "@/components/ImageReveal";
import { isRestoringNavigation } from "@/components/ScrollToTop";

type FilterStatus = "All" | "Ongoing" | "Upcoming" | "Completed";
const FILTER_KEY = "projects:filter";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("All");

  useLayoutEffect(() => {
    if (!isRestoringNavigation()) return;
    try {
      const saved = sessionStorage.getItem(FILTER_KEY) as FilterStatus | null;
      if (saved && ["All", "Ongoing", "Upcoming", "Completed"].includes(saved)) {
        setActiveFilter(saved);
      }
    } catch { }
  }, []);

  const handleFilterChange = (filter: FilterStatus) => {
    setActiveFilter(filter);
    try {
      sessionStorage.setItem(FILTER_KEY, filter);
    } catch { }
  };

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
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#1F3A5F]/20 font-mono text-[11px] sm:text-xs text-[#7A5A22] tracking-[0.14em] uppercase whitespace-nowrap">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-[#7A5A22]" />
              <span>PORTFOLIO</span>
              <span className="text-[#1F3A5F]">|</span>
              <span className="text-[#0A1628]/60">{site.state.toUpperCase()}</span>
            </div>
          </div>

          {/* Big Page Title with Mask Reveal */}
          <div className="pt-4 max-w-4xl space-y-3">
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
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="grid grid-cols-4 gap-0.5 p-1 bg-[#FBF8F2] border border-[#1F3A5F]/20 rounded-full w-full sm:w-auto sm:inline-grid">
              {filterOptions.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => handleFilterChange(filter)}
                    className={`relative px-1.5 sm:px-4 py-2 rounded-full font-sans text-[11px] sm:text-xs tracking-[0.02em] normal-case transition-all duration-300 flex items-center justify-center gap-1 sm:gap-1.5 shrink-0 ${isActive
                        ? "text-[#0A1628] font-bold"
                        : "text-[#0A1628]/70 hover:text-[#B8924A]"
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeFilterPill"
                        className="absolute inset-0 bg-[#B8924A] rounded-full z-0"
                        transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                    <span
                      className={`relative z-10 text-[10px] sm:text-xs px-1.5 py-0.2 rounded-full ${isActive
                          ? "bg-[#F3EEE4] text-[#7A5A22]"
                          : "bg-[#0A1628]/10 text-[#0A1628]/70"
                        }`}
                    >
                      {filterCounts[filter]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-[10.5px] sm:text-xs tracking-[0.16em] text-[#0A1628]/45">
              SHOWING {filteredProjects.length} OF {projects.length} DEVELOPMENTS
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Masonry Grid of Residences */}
      <section className="py-5 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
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
                  className={`group relative border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] hover:shadow-[0_32px_70px_-28px_rgba(10,22,40,0.35)] bg-[#FAF7F2] p-0 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:border-[#B8924A] ${layoutClass}`}
                >
                  {/* Main Visual Image Area */}
                  <Link
                    href={`/projects/${project.id}`}
                    className="relative w-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden bg-[#FBF8F2] block"
                  >
                    <ImageReveal>
                      <Image
                        src={project.images[0]}
                        alt={project.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </ImageReveal>

                    {/* Architectural Grid & Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060D18] via-[#060D18]/60 to-[#060D18]/10 lg:via-[#060D18]/55 lg:to-[#060D18]/10 opacity-95 group-hover:opacity-65 transition-opacity" />

                    {/* Status pill */}
                    <span className={`absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-2.5 py-1 rounded-full font-sans text-[10px] font-semibold uppercase tracking-[0.14em] ${statusBadgeStyles[project.status]}`}>
                      {project.status} · {project.city}
                    </span>

                    {/* Hover Inspect Pill */}
                    <div className="hidden lg:flex absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 items-center space-x-1.5 px-3 py-1 rounded-full bg-[#B8924A] text-[#0A1628] font-sans text-xs uppercase font-bold tracking-wider">
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>

                    {/* Floating Info Overlay on Image */}
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-10 flex flex-col items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start space-x-1.5 text-[#F3EEE4] font-sans text-[12px] sm:text-[13px] mb-1.5 leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,0.75)]">
                          <MapPin className="w-3 h-3 shrink-0 mt-1" />
                          <span className="line-clamp-1">{project.location}</span>
                        </div>
                        <h2 className="font-serif text-[26px] lg:text-[28px] text-[#F3EEE4] font-medium tracking-tight leading-tight">
                          {project.name}
                        </h2>
                      </div>
                    </div>
                  </Link>

                  {/* Card Bottom Meta Bar */}
                  <div className="px-4 py-4 sm:px-5 sm:py-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 font-sans text-[13px] text-[#0A1628]/80">
                    <div className="w-full">
                      <span className="block font-sans text-[10px] tracking-[0.18em] uppercase text-[#0A1628]/50">Starting from</span>
                      <span className="block mt-0.5 font-serif text-2xl text-[#7A5A22]">{project.price}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-[#7A5A22] font-medium">{project.bhkOptions}</span>
                      <span className="text-[#1F3A5F]">|</span>
                      <span>{project.areaSqFt}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center space-x-1 rounded-full border border-[#B8924A] px-4 py-2 text-[#7A5A22] hover:bg-[#B8924A] hover:text-[#0A1628] text-[13px] tracking-wider uppercase font-semibold transition-colors"
                      >
                        <span>VIEW</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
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
