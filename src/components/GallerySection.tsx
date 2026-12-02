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
        title: p.name,
        category: categories[idx % categories.length],
        projectName: p.name,
        location: p.location,
        dimension: "1920 × 1080 PX",
      }))
      : [
        {
          src: "/images/projects/imperial-heights/hero.jpg",
          title: "Hero Elevation & Facade Study",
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
      className="relative bg-[#F3EEE4] text-[#0A1628] py-28 lg:py-36 overflow-hidden blueprint-grid-ivory"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-[#1F3A5F]/20">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 font-mono text-[13px] text-[#7A5A22] tracking-widest uppercase">
              <span>SECTION 05</span>
              <span className="hidden sm:inline">{"//"}</span>
              <span>SPATIAL &amp; TACTILE ARCHIVE</span>
            </div>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight"
            >
              Architectural <br />
              <span className="italic font-light text-[#7A5A22]">Materiality &amp; Scale</span>
            </Reveal>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 border border-[#1F3A5F]/25 p-1.5 bg-[#FBF8F2]/80 backdrop-blur-sm">
            {["All", "Facade", "Living Salon", "Sky Deck", "Lobby"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 font-mono text-xs tracking-wider transition-all ${activeCategory === cat
                    ? "bg-[#B8924A] text-[#0A1628] font-bold"
                    : "text-[#0A1628]/70 hover:text-[#0A1628] hover:bg-[#1F3A5F]/30"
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
              className="group relative border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] hover:shadow-[0_32px_70px_-28px_rgba(10,22,40,0.35)] bg-[#FAF7F2] p-3 sm:p-4 backdrop-blur-sm cursor-pointer hover:border-[#B8924A] transition-all duration-300"
              data-cursor="INSPECT"
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#B8924A]" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#B8924A]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#B8924A]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#B8924A]" />

              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#1F3A5F]/20 bg-[#F3EEE4]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                <div className="absolute top-3 left-3 bg-[#F3EEE4]/85 border border-[#1F3A5F]/30 px-2 py-0.5 font-mono text-[9px] text-[#7A5A22]">
                  {item.dimension}
                </div>

                <div className="absolute top-3 right-3 w-7 h-7 bg-[#F3EEE4]/80 border border-[#1F3A5F]/30 flex items-center justify-center text-[#0A1628] group-hover:border-[#B8924A] group-hover:text-[#B8924A] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="pt-3 pb-1 space-y-1">
                <div className="flex items-center justify-between font-mono text-[13px] text-[#7A5A22]">
                  <span>{item.projectName.toUpperCase()}</span>
                  <span className="text-[#0A1628]/50">{item.location}</span>
                </div>
                <h3 className="font-serif text-lg text-[#0A1628] font-medium leading-snug group-hover:text-[#B8924A] transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Homeowner & Resident Testimonials from site.json */}
        <div className="mt-20 pt-16 border-t border-[#1F3A5F]/20">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="font-mono text-[13px] tracking-[0.25em] text-[#7A5A22] uppercase block font-semibold">
              RESIDENT VOICES &amp; EXPERIENCES
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-normal">
              Endorsements of Architectural Quality
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {site.testimonials.map((t, idx) => (
              <div
                key={idx}
                className="border border-[#1F3A5F]/25 bg-[#FBF8F2]/40 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-[#7A5A22]/60" />
                  <p className="text-xs sm:text-sm text-[#0A1628]/80 font-light leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1F3A5F]/30 font-mono text-xs">
                  <span className="font-semibold text-[#0A1628] block">{t.name}</span>
                  <span className="text-[#7A5A22] text-[13px] block">{t.residence}</span>
                  <span className="text-[#0A1628]/50 text-[13px] block">{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-[#F3EEE4]/96 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-[#1F3A5F]/20 pb-4 font-mono text-xs text-[#0A1628]">
            <div className="flex items-center space-x-3">
              <span className="text-[#7A5A22] font-bold">
                STUDY 0{lightboxIndex + 1} OF 0{filteredItems.length}
              </span>
              <span className="hidden sm:inline">{"//"}</span>
              <span>{filteredItems[lightboxIndex].projectName}</span>
            </div>

            <button
              onClick={closeLightbox}
              className="p-2 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] hover:text-[#B8924A] transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 my-6 flex items-center justify-center">
            <div className="relative w-full max-w-5xl h-full max-h-[75vh] border border-[#1F3A5F]/30">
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
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[#F3EEE4]/80 border border-[#B8924A] text-[#7A5A22] hover:bg-[#B8924A] hover:text-[#0A1628] transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextLightbox();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#F3EEE4]/80 border border-[#B8924A] text-[#7A5A22] hover:bg-[#B8924A] hover:text-[#0A1628] transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F3A5F]/20 pt-4 font-mono text-xs">
            <div>
              <span className="font-serif text-xl text-[#0A1628] block font-normal">
                {filteredItems[lightboxIndex].title}
              </span>
              <span className="text-[#7A5A22] text-[13px]">
                {filteredItems[lightboxIndex].location} • {filteredItems[lightboxIndex].dimension}
              </span>
            </div>

            <div className="text-[#0A1628]/60 text-[13px]">
              {site.companyName.toUpperCase()} ARCHITECTURAL ARCHIVE • {site.state.toUpperCase()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
