"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Project } from "@/lib/types";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, ShieldCheck } from "lucide-react";

interface FeaturedHorizontalProjectsProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export default function FeaturedHorizontalProjects({
  projects,
  onSelectProject,
}: FeaturedHorizontalProjectsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 20);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 20);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollBy = (offset: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      className="relative bg-[#060D18] text-[#F3EEE4] py-24 lg:py-32 overflow-hidden border-t border-[#1F3A5F]/40 blueprint-grid-dark grain-overlay"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12">
        {/* Top Header & Track Navigation */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-[#1F3A5F]/40">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase">
              <span>SECTION 05</span>
              <span>{"//"}</span>
              <span>HORIZONTAL RESIDENTIAL GALLERY</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight">
              Featured Residences <br />
              <span className="italic font-light text-[#B8924A]">&amp; Generational Estates</span>
            </h2>
          </div>

          {/* Gallery Controls */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => scrollBy(-420)}
              disabled={!canScrollLeft}
              className={`p-3 border transition-all ${
                canScrollLeft
                  ? "border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628]"
                  : "border-[#1F3A5F]/40 text-[#F3EEE4]/30 cursor-not-allowed"
              }`}
              aria-label="Scroll left in gallery"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => scrollBy(420)}
              disabled={!canScrollRight}
              className={`p-3 border transition-all ${
                canScrollRight
                  ? "border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628]"
                  : "border-[#1F3A5F]/40 text-[#F3EEE4]/30 cursor-not-allowed"
              }`}
              aria-label="Scroll right in gallery"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollRef}
        className="flex space-x-6 sm:space-x-8 overflow-x-auto px-4 sm:px-8 lg:px-16 pb-8 pt-4 no-scrollbar scroll-smooth cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: "none" }}
      >
        {projects.map((project, index) => {
          const statusColors = {
            Ongoing: "bg-[#B8924A] text-[#0A1628]",
            Upcoming: "bg-[#1F3A5F] text-[#F3EEE4] border border-[#B8924A]/40",
            Completed: "bg-[#163828] text-[#86EFAC] border border-[#86EFAC]/40",
          };

          return (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group relative flex-none w-[320px] sm:w-[400px] lg:w-[460px] border border-[#1F3A5F] bg-[#0E1E36]/60 backdrop-blur-sm p-4 sm:p-5 transition-all duration-500 hover:border-[#B8924A] cursor-pointer"
              data-cursor="VIEW"
            >
              {/* Corner CAD Ticks */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B8924A]" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B8924A]" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B8924A]" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B8924A]" />

              {/* Top Ribbon */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1F3A5F]/40 font-mono text-[10px] text-[#F3EEE4]/60">
                <span className="text-[#B8924A] font-bold">
                  PROJECT 0{index + 1} {"//"} {project.city.toUpperCase()}
                </span>
                <span>{project.coordinates}</span>
              </div>

              {/* Large Tall Image Frame */}
              <div className="relative aspect-[9/13] w-full overflow-hidden border border-[#1F3A5F] bg-[#0A1628]">
                <Image
                  src={project.images[0]}
                  alt={project.name}
                  fill
                  sizes="460px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060D18] via-transparent to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />

                {/* Status Tag */}
                <div
                  className={`absolute top-4 left-4 z-10 px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase font-semibold ${
                    statusColors[project.status]
                  }`}
                >
                  {project.status}
                </div>

                {/* Inspect Badge */}
                <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#0A1628]/80 border border-[#1F3A5F] flex items-center justify-center text-[#F3EEE4] group-hover:border-[#B8924A] group-hover:text-[#B8924A] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Overlay with Huge Outlined Text */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10 space-y-2">
                  <div className="font-mono text-[10px] tracking-widest text-[#B8924A] uppercase">
                    {project.location}
                  </div>

                  {/* Huge Outlined Text that fills with colour on hover */}
                  <h3
                    className="font-serif text-3xl sm:text-4xl text-transparent font-bold tracking-tight leading-tight transition-all duration-300"
                    style={{
                      WebkitTextStroke: "1px rgba(243, 238, 228, 0.75)",
                    }}
                  >
                    <span className="group-hover:text-[#F3EEE4] transition-colors duration-300">
                      {project.name}
                    </span>
                  </h3>

                  {/* Specs Summary */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#1F3A5F]/50 font-mono text-xs text-[#F3EEE4]/80">
                    <span>{project.bhkOptions}</span>
                    <span className="text-[#B8924A] font-semibold">
                      {project.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-4 pt-3 border-t border-[#1F3A5F]/40 flex items-center justify-between font-mono text-[11px]">
                <div className="flex items-center space-x-1.5 text-[#F3EEE4]/50">
                  <ShieldCheck className="w-3 h-3 text-[#B8924A]" />
                  <span>{project.reraNumber}</span>
                </div>

                <div className="flex items-center space-x-1 text-[#B8924A] group-hover:translate-x-1 transition-transform">
                  <span className="uppercase text-[10px] tracking-wider">Explore Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
