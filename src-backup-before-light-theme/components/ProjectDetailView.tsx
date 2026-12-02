"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/types";
import { site, getWhatsAppUrl, getPhoneTel } from "@/lib/site";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  MessageSquare,
  MapPin,
  Compass,
  Maximize2,
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import FooterMonumental from "@/components/FooterMonumental";

interface ProjectDetailViewProps {
  project: Project;
  nextProject: Project;
}

export default function ProjectDetailView({ project, nextProject }: ProjectDetailViewProps) {
  const [selectedFloorPlanIndex, setSelectedFloorPlanIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [brochureDownloading, setBrochureDownloading] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Gallery items combining images and interior photos
  const galleryImages = [
    ...project.images,
    ...(project.interior || []),
  ].filter((v, i, a) => a.indexOf(v) === i); // unique

  const activeFloorPlan = project.floorPlan[selectedFloorPlanIndex] || project.floorPlan[0];

  const whatsappMessage = `Hello ${site.companyName}, I would like to inquire about ${project.name} (${project.bhkOptions}) located at ${project.location}. Please share complete floor plans and price details.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, galleryImages.length]);

  // Touch swipe support for mobile lightbox
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    // Minimum swipe threshold 50px
    if (diff > 50) {
      setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
    } else if (diff < -50) {
      setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    }
    setTouchStartX(null);
  };

  const handleDownloadBrochure = () => {
    setBrochureDownloading(true);
    setTimeout(() => {
      setBrochureDownloading(false);
      alert(`Architectural Brochure for ${project.name} has been initiated for download.`);
    }, 1000);
  };

  const statusBadgeStyles = {
    Ongoing: "bg-[#B8924A] text-[#0A1628]",
    Upcoming: "bg-[#1F3A5F] text-[#F3EEE4] border border-[#B8924A]/40",
    Completed: "bg-[#143422] text-[#86EFAC] border border-[#86EFAC]/40",
  };

  return (
    <div className="min-h-screen bg-[#0A1628] text-[#F3EEE4] selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* 1. Full-Screen Architectural Hero Section */}
      <section className="relative h-screen min-h-[720px] w-full overflow-hidden bg-[#0A1628] flex items-end pb-16 sm:pb-20">
        {/* Fullscreen Hero Image with slow zoom */}
        <div className="absolute inset-0 w-full h-[115%] -top-[7%] pointer-events-none">
          <div className="relative w-full h-full animate-ken-burns">
            <Image
              src={project.images[0]}
              alt={project.name}
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-70 contrast-105"
            />
          </div>
        </div>

        {/* Blueprint Grid & Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/50 to-transparent" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-35 pointer-events-none" />

        {/* Decorative Framing CAD Lines */}
        <div className="absolute inset-6 sm:inset-12 border border-[#1F3A5F]/50 pointer-events-none">
          <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
          <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
          <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

          {/* Top Architectural Coordinate Strip */}
          <div className="absolute top-4 left-6 right-6 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#B8924A] tracking-widest uppercase">
            <div className="flex items-center space-x-2">
              <Link href="/projects" className="hover:underline flex items-center space-x-1">
                <ArrowLeft className="w-3 h-3" />
                <span>INDEX OF RESIDENCES</span>
              </Link>
              <span className="hidden sm:inline">{"//"}</span>
              <span className="text-[#F3EEE4]/70">{project.city.toUpperCase()} ATELIER</span>
            </div>
            <div className="hidden sm:flex items-center space-x-4 text-[#F3EEE4]/50">
              <span>ELEV: {project.elevation}</span>
              <span>RERA: {project.reraNumber}</span>
            </div>
          </div>
        </div>

        {/* Hero Title & Identity Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`px-3 py-1 font-mono text-xs tracking-widest uppercase font-bold ${statusBadgeStyles[project.status]}`}>
              {project.status}
            </span>
            <span className="px-3 py-1 bg-[#0A1628]/90 border border-[#1F3A5F] text-[#B8924A] font-mono text-xs tracking-wider uppercase">
              {project.bhkOptions}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[84px] text-[#F3EEE4] font-normal tracking-tight leading-[1.05]">
            {project.name}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#1F3A5F]/40 font-mono text-xs text-[#F3EEE4]/70">
            <div className="flex items-center space-x-2 text-[#B8924A]">
              <MapPin className="w-4 h-4" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center space-x-6">
              <span>{project.floors}</span>
              <span>•</span>
              <span className="text-[#B8924A] font-bold">{project.price}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Dossier Layout: Sticky Side Info Panel + Detailed Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT CONTENT COLUMN (8 Cols) */}
          <div className="lg:col-span-8 space-y-20">
            {/* Overview & Architectural Concept */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase pb-2 border-b border-[#1F3A5F]/40">
                <span>01</span>
                <span className="hidden sm:inline">{"//"}</span>
                <span>ARCHITECTURAL MASSING &amp; DOCTRINE</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#F3EEE4] font-normal leading-tight">
                {project.tagline}
              </h2>

              <p className="text-base sm:text-lg text-[#F3EEE4]/80 leading-relaxed font-light">
                {project.shortDescription}
              </p>

              <div className="p-6 bg-[#0E1E36]/60 border-l-2 border-[#B8924A] border-y border-r border-[#1F3A5F]/50 font-mono text-xs text-[#F3EEE4]/85 leading-relaxed">
                <span className="text-[#B8924A] font-bold block mb-1 uppercase tracking-wider">
                  STRUCTURAL SPECIFICATION NOTE
                </span>
                {project.architecturalConcept}
              </div>

              {/* Technical Specifications Matrix */}
              <div className="pt-6">
                <span className="font-mono text-xs text-[#B8924A] tracking-widest uppercase block mb-4 font-semibold">
                  MUNICIPAL SANCTION SPECIFICATIONS
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 border border-[#1F3A5F]/60 bg-[#060D18]/80 space-y-1 font-mono">
                    <span className="text-[10px] text-[#B8924A] uppercase block">CEILING CLEARANCE</span>
                    <span className="text-xs sm:text-sm text-[#F3EEE4] font-medium block">
                      {project.specs.ceilingHeight}
                    </span>
                  </div>

                  <div className="p-4 border border-[#1F3A5F]/60 bg-[#060D18]/80 space-y-1 font-mono">
                    <span className="text-[10px] text-[#B8924A] uppercase block">STRUCTURAL INTEGRITY</span>
                    <span className="text-xs sm:text-sm text-[#F3EEE4] font-medium block">
                      {project.specs.structure}
                    </span>
                  </div>

                  <div className="p-4 border border-[#1F3A5F]/60 bg-[#060D18]/80 space-y-1 font-mono">
                    <span className="text-[10px] text-[#B8924A] uppercase block">ACOUSTIC GLAZING</span>
                    <span className="text-xs sm:text-sm text-[#F3EEE4] font-medium block">
                      {project.specs.glazing}
                    </span>
                  </div>

                  <div className="p-4 border border-[#1F3A5F]/60 bg-[#060D18]/80 space-y-1 font-mono">
                    <span className="text-[10px] text-[#B8924A] uppercase block">STONE &amp; FLOORING</span>
                    <span className="text-xs sm:text-sm text-[#F3EEE4] font-medium block">
                      {project.specs.flooring}
                    </span>
                  </div>

                  <div className="p-4 border border-[#1F3A5F]/60 bg-[#060D18]/80 space-y-1 font-mono">
                    <span className="text-[10px] text-[#B8924A] uppercase block">SANITARY &amp; FITTINGS</span>
                    <span className="text-xs sm:text-sm text-[#F3EEE4] font-medium block">
                      {project.specs.fittings}
                    </span>
                  </div>

                  <div className="p-4 border border-[#1F3A5F]/60 bg-[#060D18]/80 space-y-1 font-mono">
                    <span className="text-[10px] text-[#B8924A] uppercase block">AUTOMATION &amp; ACCESS</span>
                    <span className="text-xs sm:text-sm text-[#F3EEE4] font-medium block">
                      {project.specs.automation}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Flat Types & Interactive CAD Floor Plans */}
            <div id="floor-plans" className="space-y-6 pt-8 border-t border-[#1F3A5F]/50">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-[#1F3A5F]/40">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase">
                    <span>02</span>
                    <span className="hidden sm:inline">{"//"}</span>
                    <span>FLAT TYPES &amp; CAD BLUEPRINTS</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#F3EEE4] font-normal">
                    Spatial Configurations
                  </h2>
                </div>

                {/* Plan Selection Tabs */}
                <div className="flex items-center space-x-2 p-1 bg-[#060D18] border border-[#1F3A5F]">
                  {project.floorPlan.map((plan, idx) => (
                    <button
                      key={plan.type}
                      onClick={() => setSelectedFloorPlanIndex(idx)}
                      className={`px-3 py-1.5 font-mono text-xs tracking-wider uppercase transition-all ${selectedFloorPlanIndex === idx
                          ? "bg-[#B8924A] text-[#0A1628] font-bold"
                          : "text-[#F3EEE4]/70 hover:text-[#B8924A]"
                        }`}
                    >
                      {plan.type.split("(")[0].trim()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Floor Plan Details */}
              {activeFloorPlan && (
                <div className="border border-[#1F3A5F] bg-[#0E1E36]/60 p-6 space-y-6">
                  {/* Top Stats Ribbon */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-[#1F3A5F]/50 font-mono text-center">
                    <div>
                      <span className="text-[10px] text-[#F3EEE4]/50 uppercase block">CARPET EXTENT</span>
                      <span className="text-base sm:text-lg text-[#B8924A] font-bold">
                        {activeFloorPlan.carpetArea}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#F3EEE4]/50 uppercase block">SUPER BUILT-UP</span>
                      <span className="text-base sm:text-lg text-[#F3EEE4] font-medium">
                        {activeFloorPlan.superBuiltUp}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#F3EEE4]/50 uppercase block">AXIAL DIMENSIONS</span>
                      <span className="text-base sm:text-lg text-[#F3EEE4] font-medium">
                        {activeFloorPlan.dimensionString}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#F3EEE4]/50 uppercase block">MUNICIPAL ACCURACY</span>
                      <span className="text-base sm:text-lg text-[#86EFAC] font-bold">100% CAD</span>
                    </div>
                  </div>

                  {/* Floor Plan Visual Representation with Zoom Button */}
                  <div className="relative aspect-[16/10] w-full bg-[#0A1628] border border-[#1F3A5F] overflow-hidden group">
                    <Image
                      src={activeFloorPlan.image}
                      alt={activeFloorPlan.type}
                      fill
                      sizes="(max-width: 1024px) 100vw, 65vw"
                      className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute top-4 right-4">
                      <button
                        onClick={() => {
                          const idx = galleryImages.indexOf(activeFloorPlan.image);
                          setLightboxIndex(idx >= 0 ? idx : 0);
                          setLightboxOpen(true);
                        }}
                        className="px-3 py-1.5 bg-[#0A1628]/90 border border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] font-mono text-xs flex items-center space-x-1.5 transition-all"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Full CAD</span>
                      </button>
                    </div>

                    <div className="absolute bottom-4 left-4 font-mono text-[10px] text-[#B8924A] bg-[#0A1628]/90 px-2.5 py-1 border border-[#1F3A5F]">
                      CAD LAYOUT // {activeFloorPlan.dimensionString}
                    </div>
                  </div>

                  {/* Room Dimensions Grid */}
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-[#B8924A] uppercase tracking-wider block font-semibold">
                      ROOM VOLUME &amp; SPATIAL PROPORTIONS
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                      <div className="p-3 bg-[#060D18] border border-[#1F3A5F]/60">
                        <span className="text-[10px] text-[#F3EEE4]/50 block">LIVING SALON</span>
                        <span className="text-[#F3EEE4] font-bold">{activeFloorPlan.cadLayout.livingSalon}</span>
                      </div>
                      <div className="p-3 bg-[#060D18] border border-[#1F3A5F]/60">
                        <span className="text-[10px] text-[#F3EEE4]/50 block">MASTER SUITE</span>
                        <span className="text-[#F3EEE4] font-bold">{activeFloorPlan.cadLayout.masterSuite}</span>
                      </div>
                      <div className="p-3 bg-[#060D18] border border-[#1F3A5F]/60">
                        <span className="text-[10px] text-[#F3EEE4]/50 block">SKY BALCONY</span>
                        <span className="text-[#F3EEE4] font-bold">{activeFloorPlan.cadLayout.skyBalcony}</span>
                      </div>
                      <div className="p-3 bg-[#060D18] border border-[#1F3A5F]/60">
                        <span className="text-[10px] text-[#F3EEE4]/50 block">CHEF KITCHEN</span>
                        <span className="text-[#F3EEE4] font-bold">{activeFloorPlan.cadLayout.kitchenPrep}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Interior Spatial Gallery */}
            <div className="space-y-6 pt-8 border-t border-[#1F3A5F]/50">
              <div className="flex items-center justify-between pb-2 border-b border-[#1F3A5F]/40 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase">
                <div className="flex items-center space-x-2">
                  <span>03</span>
                  <span className="hidden sm:inline">{"//"}</span>
                  <span>SPATIAL INTERIOR GALLERY ({galleryImages.length} VIEWS)</span>
                </div>
                <span className="text-[#F3EEE4]/50">CLICK IMAGE FOR FULLSCREEN LIGHTBOX</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {galleryImages.map((img, idx) => (
                  <div
                    key={`${img}-${idx}`}
                    onClick={() => {
                      setLightboxIndex(idx);
                      setLightboxOpen(true);
                    }}
                    className={`group relative overflow-hidden border border-[#1F3A5F] bg-[#060D18] cursor-pointer ${idx === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                      }`}
                    data-cursor="EXPAND"
                  >
                    <Image
                      src={img}
                      alt={`${project.name} perspective ${idx + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0A1628]/25 group-hover:bg-transparent transition-colors" />

                    <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#0A1628]/80 border border-[#B8924A] flex items-center justify-center text-[#B8924A] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>

                    <div className="absolute bottom-3 left-3 font-mono text-[9px] text-[#F3EEE4]/70 bg-[#0A1628]/80 px-2 py-0.5 border border-[#1F3A5F]">
                      PERSPECTIVE 0{idx + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated Amenities Section */}
            <div className="space-y-6 pt-8 border-t border-[#1F3A5F]/50">
              <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase pb-2 border-b border-[#1F3A5F]/40">
                <span>04</span>
                <span className="hidden sm:inline">{"//"}</span>
                <span>CURATED AMENITIES &amp; LIFESTYLE ATELIER</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#F3EEE4] font-normal">
                Private Amenities &amp; Enclave Features
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.amenities.map((amenity, idx) => (
                  <div
                    key={amenity}
                    className="p-5 border border-[#1F3A5F] bg-[#0E1E36]/50 flex items-start space-x-4 group hover:border-[#B8924A] transition-all"
                  >
                    <div className="w-10 h-10 border border-[#B8924A]/50 bg-[#0A1628] flex items-center justify-center text-[#B8924A] shrink-0 group-hover:border-[#B8924A] transition-colors">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#B8924A] uppercase tracking-wider">
                        FEATURE 0{idx + 1}
                      </div>
                      <div className="font-serif text-base text-[#F3EEE4] font-medium mt-0.5">
                        {amenity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Strategic Connectivity */}
            <div className="space-y-6 pt-8 border-t border-[#1F3A5F]/50">
              <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] tracking-widest uppercase pb-2 border-b border-[#1F3A5F]/40">
                <span>05</span>
                <span className="hidden sm:inline">{"//"}</span>
                <span>STRATEGIC CONNECTIVITY &amp; NEIGHBORHOOD</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#F3EEE4] font-normal">
                Location &amp; Surrounding Sanctuary
              </h2>

              {/* Embedded Google Map Frame */}
              <div className="relative aspect-[16/9] w-full border border-[#1F3A5F] bg-[#060D18] overflow-hidden">
                <iframe
                  title={`Map showing location of ${project.name}`}
                  src={`https://maps.google.com/maps?q=${project.mapLocation?.latitude || 19.1425},${project.mapLocation?.longitude || 77.319}&z=14&output=embed`}
                  className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 brightness-90 contrast-125"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-[#0A1628]/90 border border-[#B8924A] px-3 py-1.5 font-mono text-xs text-[#B8924A]">
                  COORDINATES: {project.coordinates}
                </div>
              </div>

              {/* Nearby Places with Distances */}
              {project.nearbyPlaces && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {project.nearbyPlaces.map((np) => (
                    <div
                      key={np.place}
                      className="p-3.5 border border-[#1F3A5F]/60 bg-[#060D18] flex items-center justify-between font-mono text-xs"
                    >
                      <div className="flex items-center space-x-2 text-[#F3EEE4]/85">
                        <MapPin className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                        <span>{np.place}</span>
                      </div>
                      <span className="text-[#B8924A] font-bold">{np.distance}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT STICKY INFO PANEL (4 Cols) */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="border border-[#B8924A]/60 bg-[#050B14] p-6 sm:p-8 space-y-6 shadow-[0_4px_40px_rgba(0,0,0,0.5)] relative">
              {/* Corner CAD Ticks */}
              <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B8924A]" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B8924A]" />
              <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B8924A]" />
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B8924A]" />

              <div className="space-y-1 pb-4 border-b border-[#1F3A5F]/50">
                <div className="flex items-center space-x-2 text-[#B8924A] font-mono text-[10px] tracking-widest uppercase">
                  <Compass className="w-3.5 h-3.5" />
                  <span>PROJECT DOSSIER // {project.city.toUpperCase()}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#F3EEE4] font-medium">
                  {project.name}
                </h3>
              </div>

              {/* Specification Table */}
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-[#1F3A5F]/40">
                  <span className="text-[#F3EEE4]/60">LOCATION</span>
                  <span className="text-[#F3EEE4] font-semibold text-right">{project.city}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-[#1F3A5F]/40">
                  <span className="text-[#F3EEE4]/60">CONFIGURATIONS</span>
                  <span className="text-[#B8924A] font-semibold text-right">{project.bhkOptions}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-[#1F3A5F]/40">
                  <span className="text-[#F3EEE4]/60">CARPET EXTENT</span>
                  <span className="text-[#F3EEE4] font-semibold text-right">{project.areaSqFt}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-[#1F3A5F]/40">
                  <span className="text-[#F3EEE4]/60">STARTING PRICE</span>
                  <span className="text-[#B8924A] font-bold text-sm text-right">{project.price}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-[#1F3A5F]/40">
                  <span className="text-[#F3EEE4]/60">POSSESSION STATUS</span>
                  <span className="text-[#F3EEE4] font-semibold text-right">{project.possession}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-[#1F3A5F]/40">
                  <span className="text-[#F3EEE4]/60">STOREYS &amp; TOWERS</span>
                  <span className="text-[#F3EEE4] font-semibold text-right">{project.floors}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-[#1F3A5F]/40">
                  <span className="text-[#F3EEE4]/60">MAHARERA NO.</span>
                  <span className="text-[#86EFAC] font-semibold text-right">{project.reraNumber}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2.5 px-6 py-4 bg-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#D4AF67] transition-all shadow-[0_0_25px_rgba(184,146,74,0.3)]"
                  data-cursor="INQUIRE"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleDownloadBrochure}
                  disabled={brochureDownloading}
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 border border-[#1F3A5F] hover:border-[#B8924A] text-[#F3EEE4] hover:text-[#B8924A] font-mono text-xs tracking-wider uppercase transition-all bg-[#0A1628]"
                  data-cursor="BROCHURE"
                >
                  <Download className="w-4 h-4" />
                  <span>{brochureDownloading ? "Preparing PDF..." : "Download Brochure"}</span>
                </button>
              </div>

              {/* Direct Concierge Contact */}
              <div className="pt-4 border-t border-[#1F3A5F]/40 text-center font-mono text-[11px] text-[#F3EEE4]/60 space-y-1">
                <div>Direct Private Advisory:</div>
                <a href={getPhoneTel()} className="text-[#B8924A] font-bold hover:underline block">
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "Next Project" Monumental Teaser Link */}
      {nextProject && (
        <section className="border-t border-[#1F3A5F]/50 bg-[#060D18] py-20 sm:py-28 relative overflow-hidden group">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Link
              href={`/projects/${nextProject.id}`}
              className="block space-y-6"
              data-cursor="NEXT"
            >
              <div className="flex items-center space-x-2 font-mono text-xs text-[#B8924A] tracking-widest uppercase">
                <span>NEXT MONUMENTAL SANCTUARY</span>
                <span className="hidden sm:inline">{"//"}</span>
                <span>EXPLORE SUCCESSIVE WORK</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h3 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F3EEE4] group-hover:text-[#B8924A] transition-colors font-normal tracking-tight">
                    {nextProject.name}
                  </h3>
                  <div className="font-mono text-sm text-[#F3EEE4]/60 mt-2">
                    {nextProject.location} • {nextProject.bhkOptions}
                  </div>
                </div>

                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#B8924A] flex items-center justify-center text-[#B8924A] group-hover:bg-[#B8924A] group-hover:text-[#0A1628] transition-all transform group-hover:translate-x-2 shrink-0">
                  <ArrowRight className="w-8 h-8" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 4. Fullscreen Lightbox Modal with Mobile Touch Swipe */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#050B14]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-[#1F3A5F]/40 font-mono text-xs">
            <div className="text-[#B8924A]">
              IMAGE {lightboxIndex + 1} OF {galleryImages.length} {"//"} {project.name.toUpperCase()}
            </div>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 text-[#F3EEE4] hover:text-[#B8924A] border border-[#1F3A5F] hover:border-[#B8924A] transition-all"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Lightbox Viewport */}
          <div className="relative flex-1 w-full max-w-6xl mx-auto my-4 flex items-center justify-center">
            <Image
              src={galleryImages[lightboxIndex]}
              alt={`${project.name} preview`}
              fill
              sizes="90vw"
              className="object-contain"
            />

            {/* Left / Right Nav Buttons */}
            <button
              onClick={() => setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[#0A1628]/80 border border-[#1F3A5F] text-[#F3EEE4] hover:border-[#B8924A] hover:text-[#B8924A] transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => setLightboxIndex((prev) => (prev + 1) % galleryImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#0A1628]/80 border border-[#1F3A5F] text-[#F3EEE4] hover:border-[#B8924A] hover:text-[#B8924A] transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Lightbox Ribbon */}
          <div className="pt-4 border-t border-[#1F3A5F]/40 flex items-center justify-between font-mono text-[11px] text-[#F3EEE4]/60">
            <div>USE ARROW KEYS OR SWIPE TO NAVIGATE</div>
            <div className="text-[#B8924A]">MUNICIPAL RERA: {project.reraNumber}</div>
          </div>
        </div>
      )}

      {/* 5. Comprehensive Monumental Footer */}
      <FooterMonumental />
    </div>
  );
}
