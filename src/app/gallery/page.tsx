"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Film,
  Building,
  Home,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";
import { site } from "@/lib/site";
import FooterMonumental from "@/components/FooterMonumental";

type CategoryType = "All" | "Exterior" | "Interior" | "Completed" | "Videos";

interface GalleryItem {
  id: string;
  title: string;
  category: "Exterior" | "Interior" | "Completed" | "Videos";
  type: "image" | "video";
  src: string;
  thumbnail: string;
  videoUrl?: string;
  duration?: string;
  resolution?: string;
  projectName: string;
  projectSlug: string;
  location: string;
  dimensions: string;
  spec: string;
  description: string;
}

const GALLERY_DATA: GalleryItem[] = [
  // Videos
  {
    id: "vid-1",
    title: "Imperial Heights — Sky Residence & Horizon Deck Walkthrough",
    category: "Videos",
    type: "video",
    src: "/images/gallery/walkthrough-heights.jpg",
    thumbnail: "/images/gallery/walkthrough-heights.jpg",
    videoUrl: "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=1&rel=0",
    duration: "04:18",
    resolution: "4K UHD 60FPS",
    projectName: "Imperial Heights",
    projectSlug: "imperial-heights",
    location: "VIP Road, Nanded",
    dimensions: "3840 × 2160 PX • 16:9 CINEMATIC",
    spec: "Post-Tensioned Slabs • Double Height Glazing",
    description: "An immersive 3D architectural walkthrough of the 22-storey twin towers, showcasing private elevator foyers, cantilevered sky balconies, and horizon pool deck.",
  },
  {
    id: "vid-2",
    title: "Imperial Residency — Waterfront Grand Salon & River Balcony Tour",
    category: "Videos",
    type: "video",
    src: "/images/gallery/walkthrough-residency.jpg",
    thumbnail: "/images/gallery/walkthrough-residency.jpg",
    videoUrl: "https://www.youtube-nocookie.com/embed/jfKfPfyJRdk?autoplay=1&rel=0",
    duration: "05:42",
    resolution: "4K UHD 60FPS",
    projectName: "Imperial Residency",
    projectSlug: "imperial-residency",
    location: "Station Road Corridor, Nanded",
    dimensions: "3840 × 2160 PX • 16:9 CINEMATIC",
    spec: "Cantilevered Decks • Italian Marble Flooring",
    description: "Experience the spatial flow of our 4 BHK riverview mansions, engineered for prevailing wind cross-ventilation and uninterrupted Godavari river views.",
  },
  {
    id: "vid-3",
    title: "Imperial Signature Villas — Courtyard Living & Private Pool Sanctuary",
    category: "Videos",
    type: "video",
    src: "/images/gallery/walkthrough-villas.jpg",
    thumbnail: "/images/gallery/walkthrough-villas.jpg",
    videoUrl: "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=1&rel=0",
    duration: "03:55",
    resolution: "4K UHD 60FPS",
    projectName: "Imperial Signature Villas",
    projectSlug: "imperial-villas",
    location: "Kavha Road Estates, Nanded",
    dimensions: "3840 × 2160 PX • 16:9 CINEMATIC",
    spec: "Private Plunge Pool • Basalt Stone Enclave",
    description: "Architectural study of private gated villas featuring central shaded courtyards, natural basalt cladding, and zero-compromise acoustic boundary walls.",
  },
  {
    id: "vid-4",
    title: "Structural Fidelity — From CAD Blueprint to Finished Reality",
    category: "Videos",
    type: "video",
    src: "/images/gallery/walkthrough-blueprint.jpg",
    thumbnail: "/images/gallery/walkthrough-blueprint.jpg",
    videoUrl: "https://www.youtube-nocookie.com/embed/jfKfPfyJRdk?autoplay=1&rel=0",
    duration: "06:12",
    resolution: "4K UHD 60FPS",
    projectName: "Balaji Engineering Dossier",
    projectSlug: "imperial-heights",
    location: "Statewide Sites, Maharashtra",
    dimensions: "3840 × 2160 PX • 16:9 CINEMATIC",
    spec: "M50 Grade Concrete • Zero Altered Carpet Area",
    description: "Documentary detailing our engineering protocol: laser precision rebar placement, ultrasonic concrete testing, and 100% CAD sanction conformity.",
  },

  // Exterior
  {
    id: "ext-1",
    title: "Imperial Heights — Twin Monolithic Tower Elevation",
    category: "Exterior",
    type: "image",
    src: "/images/projects/imperial-heights/hero.jpg",
    thumbnail: "/images/projects/imperial-heights/hero.jpg",
    projectName: "Imperial Heights",
    projectSlug: "imperial-heights",
    location: "VIP Road, Nanded",
    dimensions: "1920 × 1080 PX • ARCHITECTURAL CAD",
    spec: "22 Storeys • RCC Shear Wall System",
    description: "Monolithic shear wall design with sculpted shadow fins providing natural thermal insulation against western afternoon solar radiation.",
  },
  {
    id: "ext-2",
    title: "Imperial Heights — Deep Cantilevered Shaded Facade",
    category: "Exterior",
    type: "image",
    src: "/images/projects/imperial-heights/exterior-1.jpg",
    thumbnail: "/images/projects/imperial-heights/exterior-1.jpg",
    projectName: "Imperial Heights",
    projectSlug: "imperial-heights",
    location: "VIP Road, Nanded",
    dimensions: "1600 × 1000 PX • 16:10 RATIO",
    spec: "STC 48 Acoustic Glazing • 8' Deep Balconies",
    description: "Cantilevered sky decks extend beyond building perimeter, creating an interplay of light and shade that naturally drops indoor temperatures by up to 4°C.",
  },
  {
    id: "ext-3",
    title: "Imperial Residency — Waterfront Monolithic Corner",
    category: "Exterior",
    type: "image",
    src: "/images/projects/imperial-residency/hero.jpg",
    thumbnail: "/images/projects/imperial-residency/hero.jpg",
    projectName: "Imperial Residency",
    projectSlug: "imperial-residency",
    location: "Station Road Corridor, Nanded",
    dimensions: "1920 × 1080 PX • 16:9 RATIO",
    spec: "18 Storeys • Double-Layer Exterior Thermal Coat",
    description: "Refined verticality positioned along the natural wind channel, drawing river breezes through every residential tier.",
  },
  {
    id: "ext-4",
    title: "Imperial Crown — Sky Deck Horizon Facade",
    category: "Exterior",
    type: "image",
    src: "/images/projects/imperial-crown/hero.jpg",
    thumbnail: "/images/projects/imperial-crown/hero.jpg",
    projectName: "Imperial Crown",
    projectSlug: "imperial-crown",
    location: "Vazirabad High Street, Nanded",
    dimensions: "1920 × 1080 PX • 16:9 RATIO",
    spec: "16 Storeys • Triple-Height Grand Portico",
    description: "Urban landmark featuring brass-accented structural framing, high-speed panoramic elevators, and rooftop observation pavilion.",
  },
  {
    id: "ext-5",
    title: "Imperial Signature Villas — Private Courtyard & Stone Perimeter",
    category: "Exterior",
    type: "image",
    src: "/images/projects/imperial-villas/exterior-1.jpg",
    thumbnail: "/images/projects/imperial-villas/exterior-1.jpg",
    projectName: "Imperial Signature Villas",
    projectSlug: "imperial-villas",
    location: "Kavha Road Estates, Nanded",
    dimensions: "1600 × 1000 PX • 16:10 RATIO",
    spec: "Ground + 2 Levels • Basalt Masonry",
    description: "Independent luxury villas set in private manicured grounds with traditional Maharashtrian wada-inspired central courtyards.",
  },

  // Interior
  {
    id: "int-1",
    title: "Imperial Heights — Double-Height Living Salon & Sky Balcony",
    category: "Interior",
    type: "image",
    src: "/images/projects/imperial-heights/interior-living.jpg",
    thumbnail: "/images/projects/imperial-heights/interior-living.jpg",
    projectName: "Imperial Heights",
    projectSlug: "imperial-heights",
    location: "VIP Road, Nanded",
    dimensions: "1600 × 1000 PX • INTERIOR CAD",
    spec: "11'-0\" Clear Ceilings • Italian Marble Slabs",
    description: "Expansive living salon with seamless floor-to-ceiling glass sliding doors opening directly into an unbroken 28-foot continuous balcony.",
  },
  {
    id: "int-2",
    title: "Imperial Residency — Waterfront Master Salon & Dining Suite",
    category: "Interior",
    type: "image",
    src: "/images/projects/imperial-residency/interior-living.jpg",
    thumbnail: "/images/projects/imperial-residency/interior-living.jpg",
    projectName: "Imperial Residency",
    projectSlug: "imperial-residency",
    location: "Station Road Corridor, Nanded",
    dimensions: "1600 × 1000 PX • INTERIOR CAD",
    spec: "Acoustic Glazing • Concealed VRV Air Conditioning",
    description: "Engineered for acoustic tranquility. External decibel levels of 78 dB are attenuated down to 32 dB of whispering library silence inside.",
  },
  {
    id: "int-3",
    title: "Imperial Crown — Penthouse Master Suite & Walk-in Dressing",
    category: "Interior",
    type: "image",
    src: "/images/projects/imperial-crown/interior-living.jpg",
    thumbnail: "/images/projects/imperial-crown/interior-living.jpg",
    projectName: "Imperial Crown",
    projectSlug: "imperial-crown",
    location: "Vazirabad High Street, Nanded",
    dimensions: "1600 × 1000 PX • INTERIOR CAD",
    spec: "Bespoke Hardwood Flooring • Smart Home Automation",
    description: "Private residential sanctuary with integrated ambient scenes, motorized curtains, and floor-to-ceiling acoustic glass framing city lights.",
  },
  {
    id: "int-4",
    title: "Imperial Signature Villas — Monolithic Basalt Living Salon",
    category: "Interior",
    type: "image",
    src: "/images/projects/imperial-villas/interior-living.jpg",
    thumbnail: "/images/projects/imperial-villas/interior-living.jpg",
    projectName: "Imperial Signature Villas",
    projectSlug: "imperial-villas",
    location: "Kavha Road Estates, Nanded",
    dimensions: "1600 × 1000 PX • INTERIOR CAD",
    spec: "13'-0\" Ceiling Heights • Teak Wood Louvres",
    description: "Natural materials coalesce with modern geometry. Internal courtyard brings filtered sunlight and monsoon rainwater views into the heart of the home.",
  },

  // Completed
  {
    id: "cmp-1",
    title: "Imperial Heritage — Delivered Landmark Residence (Handover 2024)",
    category: "Completed",
    type: "image",
    src: "/images/projects/imperial-heritage/hero.jpg",
    thumbnail: "/images/projects/imperial-heritage/hero.jpg",
    projectName: "Imperial Heritage",
    projectSlug: "imperial-heritage",
    location: "Maltekdi Hill Road, Nanded",
    dimensions: "1920 × 1080 PX • DELIVERED LANDMARK",
    spec: "100% Possession Delivered • MahaRERA Certified",
    description: "Fully delivered landmark now home to 84 families. Constructed with 0% structural deviation from municipal blueprint plans.",
  },
  {
    id: "cmp-2",
    title: "Imperial Heritage — Completed Handover Facade & Grand Portico",
    category: "Completed",
    type: "image",
    src: "/images/projects/imperial-heritage/exterior-1.jpg",
    thumbnail: "/images/projects/imperial-heritage/exterior-1.jpg",
    projectName: "Imperial Heritage",
    projectSlug: "imperial-heritage",
    location: "Maltekdi Hill Road, Nanded",
    dimensions: "1600 × 1000 PX • DELIVERED LANDMARK",
    spec: "Granite Paved Plaza • Native Botanical Landscape",
    description: "The completed grand entrance portico, featuring polished Sadarahalli granite pillars and manicured native Maharashtrian botanical gardens.",
  },
  {
    id: "cmp-3",
    title: "Imperial Parkview — Completed Botanical Residences (Handover 2023)",
    category: "Completed",
    type: "image",
    src: "/images/projects/imperial-parkview/hero.jpg",
    thumbnail: "/images/projects/imperial-parkview/hero.jpg",
    projectName: "Imperial Parkview",
    projectSlug: "imperial-parkview",
    location: "Airport Road, Nanded",
    dimensions: "1920 × 1080 PX • DELIVERED LANDMARK",
    spec: "Delivered 3 Months Ahead of Schedule • OC Received",
    description: "Delivered on-time to 60 resident patrons with 100% municipal completion sanctions and clear land title deed registrations.",
  },
  {
    id: "cmp-4",
    title: "Imperial Parkview — Completed Resident Courtyard & Clubhouse",
    category: "Completed",
    type: "image",
    src: "/images/projects/imperial-parkview/exterior-1.jpg",
    thumbnail: "/images/projects/imperial-parkview/exterior-1.jpg",
    projectName: "Imperial Parkview",
    projectSlug: "imperial-parkview",
    location: "Airport Road, Nanded",
    dimensions: "1600 × 1000 PX • DELIVERED LANDMARK",
    spec: "Zero Deviation Handover • Active Residents Association",
    description: "Operational clubhouse, heated children's pool, and landscaped perimeter jogging track enjoyed by active resident community.",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: Array<{ id: CategoryType; label: string; icon: React.ReactNode }> = [
    { id: "All", label: "All Works", icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
    { id: "Exterior", label: "Exterior", icon: <Building className="w-3.5 h-3.5" /> },
    { id: "Interior", label: "Interior", icon: <Home className="w-3.5 h-3.5" /> },
    { id: "Completed", label: "Completed", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { id: "Videos", label: "Videos", icon: <Film className="w-3.5 h-3.5" /> },
  ];

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  const prevLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") nextLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, nextLightbox, prevLightbox]);

  // Framer Motion Staggered Clip-Path animation container
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      y: 40,
    },
    show: {
      opacity: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.25, 1, 0.5, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      transition: { duration: 0.3 },
    },
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="relative min-h-screen bg-[#0A1628] text-[#F3EEE4] pt-24 sm:pt-28 pb-16 blueprint-grid-dark grain-overlay selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* Top Architectural Datum Ruler */}
      <div className="w-full border-b border-[#1F3A5F]/40 py-2 px-4 sm:px-8 flex items-center justify-between font-mono text-[9px] text-[#B8924A]/70 uppercase tracking-widest">
        <span>ARCHITECTURAL ARCHIVE // VOLUME IV</span>
        <span className="hidden md:inline">MONOLITHIC STONE &amp; SPATIAL ARTICULATION</span>
        <span>{site.state.toUpperCase()} • DATUM WGS84</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Page Title & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1F3A5F]/40">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 font-mono text-xs text-[#B8924A] tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SPATIAL REPERTORY &amp; CINEMATIC TOURS</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#F3EEE4] font-normal tracking-tight">
              Visual Archive &amp; <br />
              <span className="italic font-light text-[#B8924A]">Living Sanctuaries</span>
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-[#F3EEE4]/70 font-light max-w-md leading-relaxed">
            Explore exterior facades, light-sculpted interiors, delivered landmarks, and 4K UHD video walkthroughs. Every frame demonstrates our non-negotiable blueprint fidelity.
          </p>
        </div>

        {/* Filter Bar with Category Counts */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-[#1F3A5F]/60 bg-[#0E1E36]/80 backdrop-blur-md p-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {categories.map((cat) => {
              const count =
                cat.id === "All"
                  ? GALLERY_DATA.length
                  : GALLERY_DATA.filter((i) => i.category === cat.id).length;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`flex items-center space-x-2 px-3 sm:px-4 py-2 font-mono text-xs tracking-wider transition-all duration-200 ${
                    isActive
                      ? "bg-[#B8924A] text-[#0A1628] font-bold shadow-md"
                      : "text-[#F3EEE4]/70 hover:text-[#F3EEE4] hover:bg-[#1F3A5F]/40"
                  }`}
                  data-cursor="FILTER"
                >
                  {cat.icon}
                  <span className="uppercase">{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-none font-bold ${
                      isActive ? "bg-[#0A1628] text-[#B8924A]" : "bg-[#1F3A5F]/60 text-[#F3EEE4]/60"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center space-x-3 text-xs font-mono text-[#F3EEE4]/50 pr-3">
            <span>INDEX: {filteredItems.length} ARTIFACTS</span>
            <span>•</span>
            <span className="text-[#B8924A]">CLICK TO EXPAND</span>
          </div>
        </div>

        {/* Gallery Grid with Staggered Clip-Path Reveal Animation */}
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10"
        >
          {filteredItems.map((item, index) => {
            const isVideo = item.type === "video";

            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                onClick={() => openLightbox(index)}
                className="group relative border border-[#1F3A5F]/60 bg-[#0E1E36]/40 p-3 sm:p-4 backdrop-blur-sm cursor-pointer hover:border-[#B8924A] transition-all duration-300"
                data-cursor={isVideo ? "PLAY" : "INSPECT"}
              >
                {/* CAD Blueprint Corner Marks */}
                <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B8924A]" />
                <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B8924A]" />
                <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B8924A]" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B8924A]" />

                {/* Media Container with Staggered Clip-Path Reveal */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1F3A5F]/50 bg-[#070E18]">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Shading gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/95 via-[#0A1628]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="bg-[#0A1628]/90 border border-[#B8924A]/60 px-2 py-0.5 font-mono text-[9px] text-[#B8924A] tracking-wider uppercase">
                      {item.category}
                    </span>
                    {isVideo && (
                      <span className="bg-[#B8924A] text-[#0A1628] font-mono text-[9px] font-bold px-2 py-0.5 tracking-wider uppercase">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  {/* Video Play Button Overlay / Lightbox Trigger */}
                  {isVideo ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full border-2 border-[#B8924A] bg-[#0A1628]/85 text-[#B8924A] flex items-center justify-center shadow-[0_0_30px_rgba(184,146,74,0.4)] group-hover:scale-115 group-hover:bg-[#B8924A] group-hover:text-[#0A1628] transition-all duration-300">
                        <Play className="w-6 h-6 ml-1 fill-current" />
                      </div>
                    </div>
                  ) : (
                    <div className="absolute top-3 right-3 w-8 h-8 bg-[#0A1628]/80 border border-[#1F3A5F] flex items-center justify-center text-[#F3EEE4] group-hover:border-[#B8924A] group-hover:text-[#B8924A] transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {/* Bottom Image Dimensions */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[9px] text-[#F3EEE4]/70">
                    <span>{item.dimensions}</span>
                    <span className="text-[#B8924A]">{item.spec.split("•")[0]}</span>
                  </div>
                </div>

                {/* Card Text Content */}
                <div className="pt-3.5 pb-1 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#B8924A]">
                    <span className="uppercase font-semibold tracking-wider">
                      {item.projectName}
                    </span>
                    <span className="text-[#F3EEE4]/50">{item.location}</span>
                  </div>

                  <h3 className="font-serif text-lg text-[#F3EEE4] font-medium leading-snug group-hover:text-[#B8924A] transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#F3EEE4]/60 font-light line-clamp-2 leading-relaxed pt-0.5">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Empty State Fallback */}
        {filteredItems.length === 0 && (
          <div className="py-24 text-center space-y-4 border border-[#1F3A5F]/40 bg-[#0E1E36]/30 my-10">
            <Film className="w-10 h-10 text-[#B8924A] mx-auto opacity-70" />
            <h3 className="font-serif text-2xl text-[#F3EEE4]">No Items in Category</h3>
            <p className="text-xs font-mono text-[#F3EEE4]/60">Select another filter tab above.</p>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050B14]/98 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between border-b border-[#1F3A5F]/60 pb-3 font-mono text-xs text-[#F3EEE4]">
              <div className="flex items-center space-x-3">
                <span className="text-[#B8924A] font-bold">
                  STUDY {String(lightboxIndex + 1).padStart(2, "0")} / {String(filteredItems.length).padStart(2, "0")}
                </span>
                <span className="text-[#1F3A5F]">|</span>
                <span className="uppercase tracking-wider">{activeItem.projectName}</span>
                <span className="hidden sm:inline bg-[#1F3A5F]/40 text-[#B8924A] px-2 py-0.5 text-[10px]">
                  {activeItem.category}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <Link
                  href={`/projects/${activeItem.projectSlug}`}
                  className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 border border-[#B8924A]/60 bg-[#B8924A]/10 text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] text-xs font-mono tracking-wider transition-colors mr-2"
                >
                  <span>Explore Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  onClick={closeLightbox}
                  className="p-2 border border-[#1F3A5F] hover:border-[#B8924A] text-[#F3EEE4] hover:text-[#B8924A] transition-colors"
                  aria-label="Close Lightbox (Esc)"
                  title="Close (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Main Stage */}
            <div className="relative flex-1 my-4 flex items-center justify-center overflow-hidden">
              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevLightbox();
                }}
                className="absolute left-2 sm:left-6 z-20 p-3 sm:p-4 bg-[#0A1628]/80 border border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] transition-all shadow-xl"
                aria-label="Previous Artifact (Left Arrow)"
                title="Previous (Left Arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextLightbox();
                }}
                className="absolute right-2 sm:right-6 z-20 p-3 sm:p-4 bg-[#0A1628]/80 border border-[#B8924A] text-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] transition-all shadow-xl"
                aria-label="Next Artifact (Right Arrow)"
                title="Next (Right Arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Active Item Content: Video or High-Res Image */}
              <div className="relative w-full max-w-6xl h-full max-h-[76vh] flex items-center justify-center p-2">
                {activeItem.type === "video" && activeItem.videoUrl ? (
                  <div className="relative w-full aspect-video max-h-[72vh] border border-[#1F3A5F] bg-black shadow-2xl overflow-hidden">
                    <iframe
                      src={activeItem.videoUrl}
                      title={activeItem.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full border border-[#1F3A5F] shadow-2xl">
                    <Image
                      src={activeItem.src}
                      alt={activeItem.title}
                      fill
                      priority
                      sizes="100vw"
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Lightbox Bottom Info Bar */}
            <div className="border-t border-[#1F3A5F]/60 pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono text-xs">
              <div className="space-y-1">
                <h2 className="font-serif text-xl sm:text-2xl text-[#F3EEE4] font-normal">
                  {activeItem.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-[#B8924A] text-[11px]">
                  <span>{activeItem.location}</span>
                  <span>•</span>
                  <span>{activeItem.dimensions}</span>
                  <span>•</span>
                  <span className="text-[#F3EEE4]/60">{activeItem.spec}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-[11px] text-[#F3EEE4]/60">
                <span className="hidden lg:inline">KEYBOARD: [←] PREVIOUS • [→] NEXT • [ESC] CLOSE</span>
                <span className="hidden lg:inline">•</span>
                <span className="text-[#B8924A]">MAHARERA: {site.reraNumber}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Monumental Footer */}
      <div className="mt-20">
        <FooterMonumental />
      </div>
    </div>
  );
}
