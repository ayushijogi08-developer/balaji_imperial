"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { Project } from "@/lib/types";
import { Maximize2, X, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface GallerySectionProps {
  projects?: Project[];
  customItems?: Array<{
    src: string;
    title: string;
    category: "Facade" | "Living Salon" | "Sky Deck" | "Lobby" | "Details";
    projectName: string;
    location: string;
    dimension: string;
  }>;
}

export default function GallerySection({ projects }: GallerySectionProps) {
  const categories: Array<"Facade" | "Living Salon" | "Sky Deck" | "Lobby"> = [
    "Facade",
    "Living Salon",
    "Facade",
    "Sky Deck",
    "Lobby",
    "Facade",
  ];

  const galleryItems =
    projects && projects.length > 0
      ? projects.slice(0, 6).map((p, idx) => ({
        src: p.images[0] || `/images/projects/${p.id}/hero.jpg`,
        title: `${p.name} (Sample)`,
        category: categories[idx % categories.length],
        projectName: p.name,
        location: p.location,
        dimension: "1920 × 1080 PX",
      }))
      : [
        {
          src: "/images/projects/imperial-heights/hero.jpg",
          title: "Hero Elevation & Facade Study (Sample)",
          category: "Facade" as const,
          projectName: "Imperial Heights",
          location: `${site.officeAddress.city}, ${site.state}`,
          dimension: "1920 × 1080 PX",
        },
      ];

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const prevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#0A1628] text-[#F3EEE4] py-24 lg:py-32 overflow-hidden blueprint-grid-dark grain-overlay"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-[#1F3A5F]/40">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase">
              <span>SECTION 05</span>
              <span className="hidden sm:inline">{"//"}</span>
              <span>SPATIAL &amp; TACTILE ARCHIVE</span>
            </div>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight"
            >
              Architectural <br />
              <span className="italic font-light text-[#B8924A]">Materiality &amp; Scale</span>
            </Reveal>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 border border-[#1F3A5F]/60 p-1.5 bg-[#0E1E36]/80 backdrop-blur-sm">
            {["All", "Facade", "Living Salon", "Sky Deck", "Lobby"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 font-mono text-xs tracking-wider transition-all ${activeCategory === cat
                    ? "bg-[#B8924A] text-[#0A1628] font-bold"
                    : "text-[#F3EEE4]/70 hover:text-[#F3EEE4] hover:bg-[#1F3A5F]/30"
                  }`}
                data-cursor="FILTER"
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid with Local Image Assets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-16">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative border border-[#1F3A5F]/60 bg-[#0E1E36]/50 p-3 sm:p-4 backdrop-blur-sm cursor-pointer hover:border-[#B8924A] transition-all duration-300"
              data-cursor="INSPECT"
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#B8924A]" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#B8924A]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#B8924A]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#B8924A]" />

              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#1F3A5F]/40 bg-[#0A1628]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                <div className="absolute top-3 left-3 bg-[#0A1628]/85 border border-[#1F3A5F] px-2 py-0.5 font-mono text-[9px] text-[#B8924A]">
                  {item.dimension}
                </div>

                <div className="absolute top-3 right-3 w-7 h-7 bg-[#0A1628]/80 border border-[#1F3A5F] flex items-center justify-center text-[#F3EEE4] group-hover:border-[#B8924A] group-hover:text-[#B8924A] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="pt-3 pb-1 space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#B8924A]">
                  <span>{item.projectName.toUpperCase()}</span>
                  <span className="text-[#F3EEE4]/50">{item.location}</span>
                </div>
                <h3 className="font-serif text-lg text-[#F3EEE4] font-medium leading-snug group-hover:text-[#B8924A] transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Homeowner & Resident Testimonials from site.json */}
        <div className="mt-20 pt-16 border-t border-[#1F3A5F]/40">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#B8924A] uppercase block font-semibold">
              RESIDENT VOICES &amp; EXPERIENCES
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#F3EEE4] font-normal">
              Endorsements of Architectural Quality
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {site.testimonials.map((t, idx) => (
              <div
                key={idx}
                className="border border-[#1F3A5F]/50 bg-[#0E1E36]/40 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-[#B8924A]/60" />
                  <p className="text-xs sm:text-sm text-[#F3EEE4]/80 font-light leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1F3A5F]/30 font-mono text-xs">
                  <span className="font-semibold text-[#F3EEE4] block">{t.name}</span>
                  <span className="text-[#B8924A] text-[11px] block">{t.residence}</span>
                  <span className="text-[#F3EEE4]/50 text-[10px] block">{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-[#0A1628]/96 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-[#1F3A5F]/40 pb-4 font-mono text-xs text-[#F3EEE4]">
            <div className="flex items-center space-x-3">
              <span className="text-[#B8924A] font-bold">
                STUDY 0{lightboxIndex + 1} OF 0{filteredItems.length}
              </span>
              <span className="hidden sm:inline">{"//"}</span>
              <span>{filteredItems[lightboxIndex].projectName}</span>
            </div>

            <button
              onClick={closeLightbox}
              className="p-2 border border-[#1F3A5F] hover:border-[#B8924A] text-[#F3EEE4] hover:text-[#B8924A] transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 my-6 flex items-center justify-center">
            <div className="relative w-full max-w-5xl h-full max-h-[75vh] border border-[#1F3A5F]">
              <Image
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].title}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevLightbox();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[#0A1628]/80 border border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextLightbox();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#0A1628]/80 border border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F3A5F]/40 pt-4 font-mono text-xs">
            <div>
              <span className="font-serif text-xl text-[#F3EEE4] block font-normal">
                {filteredItems[lightboxIndex].title}
              </span>
              <span className="text-[#B8924A] text-[11px]">
                {filteredItems[lightboxIndex].location} • {filteredItems[lightboxIndex].dimension}
              </span>
            </div>

            <div className="text-[#F3EEE4]/60 text-[11px]">
              {site.companyName.toUpperCase()} ARCHITECTURAL ARCHIVE • {site.state.toUpperCase()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
