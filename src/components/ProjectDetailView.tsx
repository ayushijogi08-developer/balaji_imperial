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
  Calendar,
  Car, Sun, Fingerprint, ArrowUpDown, Video, Droplets, Lightbulb,
  Waves, Dumbbell, Zap, Trees, Users, Building2,
  type LucideIcon,
} from "lucide-react";
import FooterMonumental from "@/components/FooterMonumental";
import BackToProjectsLink from "@/components/BackToProjectsLink";
import { useEnquiry } from "@/components/EnquiryContext";
import ImageLightbox from "@/components/ImageLightbox";
import FlatExplorer from "@/components/FlatExplorer";
import ProjectJumpBar from "@/components/ProjectJumpBar";
import AkolaFlatPlans from "@/components/AkolaFlatPlans";
import { getUnitsByProject } from "@/lib/units";

const AMENITY_ICONS: [RegExp, LucideIcon][] = [
  [/vastu/i, Compass],
  [/biometric|keyless|door lock/i, Fingerprint],
  [/parking|car bay|ev charging/i, Car],
  [/solar/i, Sun],
  [/elevator|lift/i, ArrowUpDown],
  [/cctv|security|surveillance/i, Video],
  [/water supply|rainwater/i, Droplets],
  [/panel light|lighting|light/i, Lightbulb],
  [/pool|spa/i, Waves],
  [/gym|yoga|sport|tennis/i, Dumbbell],
  [/power|redundancy/i, Zap],
  [/garden|park|lawn|grove|promenade/i, Trees],
  [/club|hall|community|library|banquet|deck/i, Users],
  [/lobby|floor plate|residences/i, Building2],
];
const amenityIcon = (name: string): LucideIcon =>
  AMENITY_ICONS.find(([re]) => re.test(name))?.[1] ?? Sparkles;

interface ProjectDetailViewProps {
  project: Project;
  nextProject: Project;
}

export default function ProjectDetailView({ project, nextProject }: ProjectDetailViewProps) {
  const [selectedFloorPlanIndex, setSelectedFloorPlanIndex] = useState(0);
  // width / height of the hero picture, read once it loads (drives the framed-picture size)
  const [heroAspect, setHeroAspect] = useState<number | null>(null);
  const heroPortrait = heroAspect !== null && heroAspect < 1;
  const [cadZoomSrc, setCadZoomSrc] = useState<{ src: string; alt: string } | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [brochureDownloading, setBrochureDownloading] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const { openEnquiryModal } = useEnquiry();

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

    // Direct browser download of authentic project PDF brochure
    const link = document.createElement("a");
    link.href = `/brochures/${project.id}-brochure.pdf`;
    link.download = `${project.name.replace(/[^a-zA-Z0-9]/g, "-")}-Architectural-Brochure.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setBrochureDownloading(false);
      openEnquiryModal({ project: project.name, mode: "brochure" });
    }, 500);
  };

  const statusBadgeStyles = {
    Ongoing: "bg-[#B8924A] text-[#0A1628]",
    Upcoming: "bg-[#1F3A5F] text-[#F3EEE4] border border-[#B8924A]/50 font-bold",
    Completed: "bg-[#143422] text-[#86EFAC] border border-[#86EFAC]/40",
  };

  return (
    <div className="min-h-screen bg-[#F3EEE4] text-[#0A1628] selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* 1. Project hero: framed poster, highlights, clear calls to action */}
      <section className="relative w-full bg-[#0A1628] overflow-hidden">
        <div className="relative overflow-hidden lg:h-[calc(100svh-7.5rem)] lg:min-h-[560px] lg:max-h-[820px]">
          {/* Backdrop: the same picture, blurred, behind the framed picture */}
          <Image
            src={project.images[0]}
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="object-cover scale-125 blur-2xl opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/45 to-[#0A1628]/25" />
          <div className="absolute inset-y-0 left-0 w-full lg:w-3/4 bg-gradient-to-r from-[#0A1628]/80 to-transparent" />
          {/* warm glow + faint blueprint grid so the dark area never looks flat */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_18%_85%,rgba(212,175,103,0.14),transparent_70%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(243,238,228,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(243,238,228,0.045)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_75%,transparent)]" />

          {/* Content: stacked on mobile, two columns on desktop (nothing can overlap) */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 lg:pt-28 pb-8 lg:pb-10 lg:h-full flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-6">
            {/* Back link sits below the navbar, never under it */}
            <BackToProjectsLink
              className="inline-flex items-center gap-2 self-start font-mono text-xs tracking-[0.16em] uppercase text-[#F3EEE4]/85 hover:text-[#D4AF67] transition-colors lg:col-start-1 lg:row-start-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All projects
            </BackToProjectsLink>

            {/* Framed picture (any shape): sits above the text on phones, on the right on desktop */}
            <div
              className={`flex justify-center lg:justify-end lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:pb-3 lg:pr-3 ${
                heroPortrait ? "lg:self-stretch" : "lg:self-center"
              }`}
            >
              <div
                className={`relative ${
                  heroPortrait
                    ? "h-80 sm:h-[26rem] lg:h-full w-auto max-w-full"
                    : "w-full max-w-[30rem] lg:w-[30rem] xl:w-[34rem]"
                }`}
                style={{ aspectRatio: heroAspect ?? 4 / 3 }}
              >
                <span className="absolute inset-0 translate-x-3 translate-y-3 border border-[#D4AF67]/60" aria-hidden />
                <Image
                  src={project.images[0]}
                  alt={project.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)]"
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    if (img.naturalWidth && img.naturalHeight) setHeroAspect(img.naturalWidth / img.naturalHeight);
                  }}
                />
                <span className="absolute inset-0 ring-1 ring-inset ring-[#F3EEE4]/20" aria-hidden />
              </div>
            </div>

            <div className="space-y-5 min-w-0 lg:col-start-1 lg:row-start-2 lg:self-end">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] uppercase text-[#D4AF67]">
                <span className="h-px w-10 bg-[#D4AF67]" />
                {project.city} · {project.state}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-3 py-1 font-mono text-[11px] tracking-[0.16em] uppercase font-bold ${statusBadgeStyles[project.status]}`}>
                  {project.status}
                </span>
                <span className="px-3 py-1 border border-[#D4AF67]/50 text-[#D4AF67] font-mono text-[11px] tracking-[0.16em] uppercase">
                  {project.bhkOptions}
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#F3EEE4] font-normal tracking-tight leading-[1.02]">
                {project.name}
              </h1>
              <p className="flex items-start gap-2 text-sm sm:text-base text-[#F3EEE4]/80">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#D4AF67]" />
                <span>{project.location}</span>
              </p>

              {project.amenities?.length > 0 && (
                <ul className="hidden sm:flex flex-wrap gap-2">
                  {project.amenities.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 border border-[#F3EEE4]/20 bg-[#F3EEE4]/[0.06] px-3 py-1.5 text-xs text-[#F3EEE4]/90 backdrop-blur-sm"
                    >
                      <Sparkles className="w-3 h-3 shrink-0 text-[#D4AF67]" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ project: project.name, mode: "visit" })}
                  className="inline-flex items-center gap-2 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] px-6 py-3 font-mono text-xs tracking-[0.16em] uppercase font-bold transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Book a site visit
                </button>
                <a
                  href="#floor-plans"
                  onClick={(e) => {
                    // Use the jump bar's own scroll so the landing spot is exact
                    const tab = document.querySelector<HTMLAnchorElement>(
                      'nav[aria-label="Sections of this project"] a[href="#floor-plans"]'
                    );
                    if (tab) {
                      e.preventDefault();
                      tab.click();
                    }
                  }}
                  className="inline-flex items-center gap-2 border border-[#F3EEE4]/40 hover:border-[#D4AF67] text-[#F3EEE4] hover:text-[#D4AF67] px-6 py-3 font-mono text-xs tracking-[0.16em] uppercase transition-colors"
                >
                  View floor plans
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Key facts bar */}
        <div className="relative bg-[#0A1628]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF67]/70 to-transparent" />
          <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1.6fr_1fr_1fr] divide-y sm:divide-y-0 sm:divide-x divide-[#D4AF67]/15">
            {[
              { k: "Configurations", v: project.bhkOptions },
              { k: "Building", v: project.floors },
              { k: "Possession", v: project.possession },
              { k: "Starting from", v: project.price, gold: true },
            ].map((f) => (
              <div key={f.k} className="sm:px-6 py-4 sm:py-5 sm:first:pl-0">
                <dt className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#D4AF67]/80">{f.k}</dt>
                <dd className={`mt-2 font-serif text-lg sm:text-xl leading-snug ${f.gold ? "text-[#D4AF67]" : "text-[#F3EEE4]"}`}>
                  {f.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProjectJumpBar />

      {/* 2. Main Dossier Layout: Sticky Side Info Panel + Detailed Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT CONTENT COLUMN (8 Cols) */}
          <div className="contents lg:block lg:col-span-8 lg:space-y-10">
            {/* Overview & Architectural Concept */}
            <div id="overview" style={{ scrollMarginTop: "calc(var(--sticky-offset, 56px) + 12px)" }} className="order-1 lg:order-none space-y-6">
              <div className="flex items-center space-x-2 font-mono text-[13px] text-[#7A5A22] tracking-[0.14em] uppercase pb-2 border-b border-[#1F3A5F]/20">
                <span>OVERVIEW</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-normal leading-tight">
                {project.tagline}
              </h2>

              <p className="text-base sm:text-lg text-[#0A1628]/80 leading-relaxed font-light">
                {project.shortDescription}
              </p>

              <div className="p-5 sm:p-6 bg-[#FBF8F2] border-l-2 border-[#B8924A] border-y border-r border-[#1F3A5F]/10 rounded-r-lg font-sans text-[15px] text-[#0A1628]/80 leading-[1.75]">
                <span className="font-mono text-xs text-[#7A5A22] font-bold block mb-1 uppercase tracking-wider">
                  CONSTRUCTION
                </span>
                {project.architecturalConcept}
              </div>
            </div>

            <div className="order-3 lg:order-none space-y-8 lg:space-y-10">
              {project.id === "balaji-imperial-akola" ? (
                <div id="floor-plans" style={{ scrollMarginTop: "calc(var(--sticky-offset, 56px) + 12px)" }} className="pt-8 border-t border-[#1F3A5F]/25">
                  <AkolaFlatPlans embedded />
                </div>
              ) : (
                <div id="floor-plans" style={{ scrollMarginTop: "calc(var(--sticky-offset, 56px) + 12px)" }} className="space-y-3 pt-8 border-t border-[#1F3A5F]/25">
                  <div className="flex flex-col gap-2">
                    <div className="space-y-1">
                      <p className="font-sans text-[12.5px] tracking-[0.02em] uppercase text-[#7A5A22]">{project.name} · Floor plans</p>
                      <h2 className="font-serif text-2xl leading-tight text-[#0A1628] font-normal">
                        Choose your flat type
                      </h2>
                    </div>

                    {/* Plan Selection Tabs */}
                    <div role="tablist" className="grid gap-2" style={{ gridTemplateColumns: `repeat(${project.floorPlan.length}, minmax(0, 1fr))` }}>
                      {project.floorPlan.map((plan, idx) => (
                        <button
                          key={plan.type}
                          onClick={() => setSelectedFloorPlanIndex(idx)}
                          className={`min-h-[48px] min-w-0 rounded-lg border px-2.5 sm:px-3.5 py-3 text-left font-sans text-[12.5px] leading-snug transition-all duration-300 ${selectedFloorPlanIndex === idx
                            ? "bg-[#0A1628] text-[#F3EEE4] border-[#0A1628] font-semibold shadow-[0_10px_24px_-12px_rgba(10,22,40,0.55)]"
                            : "bg-[#FBF8F2] text-[#0A1628] border-[#1F3A5F]/30 hover:border-[#B8924A]"
                            }`}
                        >
                          {plan.type.split("(")[0].trim()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Floor Plan Details */}
                  {activeFloorPlan && (
                    <div className="rounded-xl border border-[#1F3A5F]/15 bg-[#FBF8F2] p-4 sm:p-6 space-y-5 shadow-[0_20px_50px_-30px_rgba(10,22,40,0.5)]">
                      {/* Top Stats Ribbon */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-[#1F3A5F]/15 font-sans text-center">
                        <div>
                          <span className="text-xs text-[#0A1628]/50 uppercase block">CARPET EXTENT</span>
                          <span className="text-base sm:text-lg text-[#7A5A22] font-bold">
                            {activeFloorPlan.carpetArea}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-[#0A1628]/50 uppercase block">SUPER BUILT-UP</span>
                          <span className="text-base sm:text-lg text-[#0A1628] font-medium">
                            {activeFloorPlan.superBuiltUp}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-[#0A1628]/50 uppercase block">AXIAL DIMENSIONS</span>
                          <span className="text-base sm:text-lg text-[#0A1628] font-medium">
                            {activeFloorPlan.dimensionString}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-[#0A1628]/50 uppercase block">MUNICIPAL ACCURACY</span>
                          <span className="text-base sm:text-lg text-[#7A5A22] font-bold">As per brochure</span>
                        </div>
                      </div>

                      {/* Floor Plan Visual Representation with Zoom Button */}
                      <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#F3EEE4] rounded-xl border border-[#1F3A5F]/15 overflow-hidden group">
                        <Image
                          src={activeFloorPlan.image}
                          alt={activeFloorPlan.type}
                          fill
                          sizes="(max-width: 1024px) 100vw, 65vw"
                          className="object-contain p-1 sm:p-4 transition-transform duration-500 group-hover:scale-105"
                        />

                        <div className="absolute bottom-2 right-2 sm:bottom-auto sm:top-4 sm:right-4">
                          <button
                            onClick={() =>
                              setCadZoomSrc({
                                src: activeFloorPlan.image,
                                alt: `${project.name} · ${activeFloorPlan.type} CAD`,
                              })
                            }
                            className="min-h-[40px] rounded-full px-4 py-2 bg-[#F3EEE4]/95 border border-[#0A1628]/25 text-[#0A1628] hover:border-[#B8924A] hover:bg-[#B8924A] hover:text-[#0A1628] font-sans text-xs flex items-center space-x-1.5 transition-all"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Inspect Full CAD</span>
                          </button>
                        </div>

                        <div className="hidden sm:block absolute bottom-4 left-4 font-sans text-xs text-[#7A5A22] bg-[#F3EEE4]/90 px-2.5 py-1 rounded-full border border-[#1F3A5F]/20">
                          Size: {activeFloorPlan.dimensionString}
                        </div>
                      </div>

                      {/* Room Dimensions Grid */}
                      <div className="space-y-3">
                        <span className="font-sans text-[12.5px] text-[#7A5A22] uppercase tracking-[0.02em] block font-semibold">
                          ROOM VOLUME &amp; SPATIAL PROPORTIONS
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-sans text-xs">
                          <div className="p-3 bg-[#F3EEE4]/60 rounded-lg border border-[#1F3A5F]/15">
                            <span className="text-[11px] tracking-[0.04em] text-[#0A1628]/55 uppercase block mb-0.5">LIVING SALON</span>
                            <span className="text-[#0A1628] font-bold">{activeFloorPlan.cadLayout.livingSalon}</span>
                          </div>
                          <div className="p-3 bg-[#F3EEE4]/60 rounded-lg border border-[#1F3A5F]/15">
                            <span className="text-[11px] tracking-[0.04em] text-[#0A1628]/55 uppercase block mb-0.5">MASTER SUITE</span>
                            <span className="text-[#0A1628] font-bold">{activeFloorPlan.cadLayout.masterSuite}</span>
                          </div>
                          <div className="p-3 bg-[#F3EEE4]/60 rounded-lg border border-[#1F3A5F]/15">
                            <span className="text-[11px] tracking-[0.04em] text-[#0A1628]/55 uppercase block mb-0.5">SKY BALCONY</span>
                            <span className="text-[#0A1628] font-bold">{activeFloorPlan.cadLayout.skyBalcony}</span>
                          </div>
                          <div className="p-3 bg-[#F3EEE4]/60 rounded-lg border border-[#1F3A5F]/15">
                            <span className="text-[11px] tracking-[0.04em] text-[#0A1628]/55 uppercase block mb-0.5">CHEF KITCHEN</span>
                            <span className="text-[#0A1628] font-bold">{activeFloorPlan.cadLayout.kitchenPrep}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Floors, flats & availability */}
              <FlatExplorer project={project} units={getUnitsByProject(project.id)} />

              {/* Location & Strategic Connectivity */}
              <div id="location" style={{ scrollMarginTop: "calc(var(--sticky-offset, 56px) + 12px)" }} className="space-y-4 pt-6 border-t border-[#1F3A5F]/25">
                <div className="flex items-center space-x-2 font-mono text-[13px] text-[#7A5A22] tracking-[0.14em] uppercase pb-2 border-b border-[#1F3A5F]/20">
                  <span>LOCATION</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-normal">
                  Location and nearby places
                </h2>

                {/* Embedded Google Map Frame */}
                <div className="relative aspect-[21/9] max-h-[300px] w-full border border-[#1F3A5F]/30 bg-[#FBF8F2] overflow-hidden">
                  <iframe
                    title={`Map showing location of ${project.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(project.mapLocation?.addressText || `${project.name}, ${project.location}`)}&z=15&output=embed`}
                    className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 brightness-90 contrast-125"
                    loading="lazy"
                  />
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.mapLocation?.addressText || `${project.name}, ${project.location}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B8924A] px-5 py-2.5 font-sans text-xs uppercase tracking-[0.14em] text-[#7A5A22] transition-colors hover:bg-[#B8924A] hover:text-[#0A1628]"
                >
                  <MapPin className="w-3.5 h-3.5" /> Get directions
                </a>
                {/* Nearby Places with Distances */}
                {project.nearbyPlaces && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {project.nearbyPlaces.map((np) => (
                      <div
                        key={np.place}
                        className="p-3.5 border border-[#1F3A5F]/25 bg-[#FBF8F2] flex items-center justify-between font-sans text-[13px]"
                      >
                        <div className="flex items-center space-x-2 text-[#0A1628]/85">
                          <MapPin className="w-3.5 h-3.5 text-[#7A5A22] shrink-0" />
                          <span>{np.place}</span>
                        </div>
                        <span className="text-[#7A5A22] font-bold">{np.distance}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Animated Amenities Section */}
              <div id="amenities" style={{ scrollMarginTop: "calc(var(--sticky-offset, 56px) + 12px)" }} className="space-y-4 pt-6 border-t border-[#1F3A5F]/25">
                <div className="flex items-center space-x-2 font-mono text-[13px] text-[#7A5A22] tracking-[0.14em] uppercase pb-2 border-b border-[#1F3A5F]/20">
                  <span>AMENITIES</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-normal">
                  Amenities
                </h2>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {project.amenities.map((amenity, idx) => {
                    const AmenityIcon = amenityIcon(amenity);
                    return (
                      <div
                        key={amenity}
                        className="p-2.5 sm:p-3 border border-[#1F3A5F]/30 bg-[#FBF8F2]/50 flex items-center gap-2.5 sm:gap-3 group hover:border-[#B8924A] transition-all"
                      >
                        <div className="w-8 h-8 sm:w-10 sm:h-10 border border-[#B8924A]/50 bg-[#F3EEE4] flex items-center justify-center text-[#7A5A22] shrink-0 group-hover:border-[#B8924A] transition-colors">
                          <AmenityIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider">
                            <span className="hidden sm:inline">FEATURE 0{idx + 1}</span>
                          </div>
                          <div className="font-serif text-[15px] leading-snug sm:text-base text-[#0A1628] font-medium sm:mt-0.5">
                            {amenity}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Technical Specifications Matrix */}
              <div className="space-y-6 pt-8 border-t border-[#1F3A5F]/25">
                <div className="flex items-center space-x-2 font-mono text-[13px] text-[#7A5A22] tracking-[0.14em] uppercase pb-2 border-b border-[#1F3A5F]/20">
                  <span>SPECIFICATIONS</span>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <div className="p-3 sm:p-4 border border-[#1F3A5F]/25 bg-[#FBF8F2]/80 space-y-1 font-sans">
                    <span className="font-mono text-xs text-[#7A5A22] uppercase block">CEILING HEIGHT</span>
                    <span className="text-[13px] sm:text-sm text-[#0A1628] font-medium block">
                      {project.specs.ceilingHeight}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 border border-[#1F3A5F]/25 bg-[#FBF8F2]/80 space-y-1 font-sans">
                    <span className="font-mono text-xs text-[#7A5A22] uppercase block">STRUCTURE</span>
                    <span className="text-[13px] sm:text-sm text-[#0A1628] font-medium block">
                      {project.specs.structure}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 border border-[#1F3A5F]/25 bg-[#FBF8F2]/80 space-y-1 font-sans">
                    <span className="font-mono text-xs text-[#7A5A22] uppercase block">WINDOWS</span>
                    <span className="text-[13px] sm:text-sm text-[#0A1628] font-medium block">
                      {project.specs.glazing}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 border border-[#1F3A5F]/25 bg-[#FBF8F2]/80 space-y-1 font-sans">
                    <span className="font-mono text-xs text-[#7A5A22] uppercase block">FLOORING</span>
                    <span className="text-[13px] sm:text-sm text-[#0A1628] font-medium block">
                      {project.specs.flooring}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 border border-[#1F3A5F]/25 bg-[#FBF8F2]/80 space-y-1 font-sans">
                    <span className="font-mono text-xs text-[#7A5A22] uppercase block">BATHROOM FITTINGS</span>
                    <span className="text-[13px] sm:text-sm text-[#0A1628] font-medium block">
                      {project.specs.fittings}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 border border-[#1F3A5F]/25 bg-[#FBF8F2]/80 space-y-1 font-sans">
                    <span className="font-mono text-xs text-[#7A5A22] uppercase block">SMART FEATURES</span>
                    <span className="text-[13px] sm:text-sm text-[#0A1628] font-medium block">
                      {project.specs.automation}
                    </span>
                  </div>
                </div>
              </div>

              {/* Interior Spatial Gallery */}
              <div id="photos" style={{ scrollMarginTop: "calc(var(--sticky-offset, 56px) + 12px)" }} className="min-h-[calc(100dvh-var(--sticky-offset,56px)-12px)] space-y-4 pt-6 border-t border-[#1F3A5F]/25">
                <div className="flex items-center justify-between pb-2 border-b border-[#1F3A5F]/20 font-mono text-[13px] text-[#7A5A22] tracking-[0.14em] uppercase">
                  <span>PHOTOS ({galleryImages.length} VIEWS)</span>
                  <span className="text-[#0A1628]/50">Tap to enlarge</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={`${img}-${idx}`}
                      onClick={() => {
                        setLightboxIndex(idx);
                        setLightboxOpen(true);
                      }}
                      className={`group relative overflow-hidden border border-[#1F3A5F]/30 bg-[#FBF8F2] cursor-pointer ${idx === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                        }`}
                      data-cursor="EXPAND"
                    >
                      <Image
                        src={img}
                        alt={`${project.name} perspective ${idx + 1}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="max-sm:object-contain max-sm:bg-[#1c1c1c] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#F3EEE4]/25 group-hover:bg-transparent transition-colors" />

                      <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#F3EEE4]/80 border border-[#B8924A] flex items-center justify-center text-[#7A5A22] opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>

                      <div className="absolute top-2 left-2 font-sans text-[10px] text-[#0A1628]/80 bg-[#F3EEE4]/85 px-2 py-0.5 rounded-full">
                        {idx + 1} / {galleryImages.length}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT STICKY INFO PANEL (4 Cols) */}
          <div className="order-2 lg:order-none lg:col-span-4 lg:sticky lg:top-[calc(var(--sticky-offset,56px)+16px)] space-y-4">
            <div className="border border-[#B8924A]/60 bg-[#FBF8F2] p-4 sm:p-5 space-y-3 shadow-[0_4px_40px_rgba(0,0,0,0.5)] relative">
              {/* Corner CAD Ticks */}
              <div className="hidden absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B8924A]" />
              <div className="hidden absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B8924A]" />
              <div className="hidden absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B8924A]" />
              <div className="hidden absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B8924A]" />

              <div className="space-y-1 pb-2 border-b border-[#1F3A5F]/25">
                <div className="flex items-center space-x-2 text-[#7A5A22] font-mono text-xs tracking-[0.14em] uppercase">
                  <Compass className="w-3.5 h-3.5" />
                  <span>PROJECT SUMMARY</span>
                </div>
                <h3 className="font-serif text-2xl text-[#0A1628] font-medium">
                  {project.name}
                </h3>
              </div>

              {/* Specification Table */}
              <div className="space-y-0 font-sans text-[13px]">
                <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#1F3A5F]/20">
                  <span className="font-mono text-xs text-[#0A1628]/60">LOCATION</span>
                  <span className="text-[#0A1628] font-semibold text-right">{project.location}</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#1F3A5F]/20">
                  <span className="font-mono text-xs text-[#0A1628]/60">CONFIGURATIONS</span>
                  <span className="text-[#7A5A22] font-semibold text-right">{project.bhkOptions}</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#1F3A5F]/20">
                  <span className="font-mono text-xs text-[#0A1628]/60">CARPET EXTENT</span>
                  <span className="text-[#0A1628] font-semibold text-right">{project.areaSqFt}</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#1F3A5F]/20">
                  <span className="font-mono text-xs text-[#0A1628]/60">STARTING PRICE</span>
                  <span className="text-[#7A5A22] font-bold text-sm text-right">{project.price}</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#1F3A5F]/20">
                  <span className="font-mono text-xs text-[#0A1628]/60">POSSESSION STATUS</span>
                  <span className="text-[#0A1628] font-semibold text-right">{project.possession}</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#1F3A5F]/20">
                  <span className="font-mono text-xs text-[#0A1628]/60">FLOORS &amp; TOWERS</span>
                  <span className="text-[#0A1628] font-semibold text-right">{project.floors}</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#1F3A5F]/20">
                  <span className="font-mono text-xs text-[#0A1628]/60">MAHARERA NO.</span>
                  <span className="text-[#1B6B3A] font-semibold text-right">{project.reraNumber}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2.5">
                {project.status === "Ongoing" && project.progressPercent != null && (
                  <div className="space-y-2 pb-4">
                    <div className="flex justify-between font-mono text-xs text-[#0A1628]/70">
                      <span>CONSTRUCTION PROGRESS</span>
                      <span>{project.progressPercent}%</span>
                    </div>
                    <div className="h-2 bg-[#0A1628]/10">
                      <div className="h-2 bg-[#B8924A]" style={{ width: `${project.progressPercent}%` }} />
                    </div>
                    {project.progressNote && (
                      <p className="text-xs text-[#0A1628]/70">{project.progressNote}</p>
                    )}
                  </div>
                )}

                {/* 1. Schedule Site Visit Modal */}
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ project: project.name, mode: "visit" })}
                  className="w-full inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 bg-[#0A1628] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#16243A] transition-all shadow-[0_4px_20px_rgba(10,22,40,0.35)]"
                  data-cursor="VISIT"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF67]" />
                  <span>Book a Site Visit</span>
                </button>

                {/* 2. Enquire on WhatsApp */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2.5 px-6 py-3 bg-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#D4AF67] transition-all shadow-sm"
                  data-cursor="INQUIRE"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>

                {/* 3. Download Brochure */}
                <button
                  type="button"
                  onClick={handleDownloadBrochure}
                  disabled={brochureDownloading}
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] hover:text-[#B8924A] font-mono text-xs tracking-wider uppercase transition-all bg-[#F3EEE4]"
                  data-cursor="BROCHURE"
                >
                  <Download className="w-4 h-4 text-[#7A5A22]" />
                  <span>{brochureDownloading ? "Preparing PDF..." : "Download Brochure (PDF)"}</span>
                </button>
              </div>

              {/* Direct Concierge Contact */}
              <div className="pt-3 border-t border-[#1F3A5F]/20 text-center font-mono text-xs text-[#0A1628]/60 space-y-1 lg:space-y-0 lg:flex lg:items-center lg:justify-center lg:gap-2">
                <div>Direct Private Advisory:</div>
                <a href={getPhoneTel()} className="text-[#7A5A22] font-bold hover:underline block lg:inline">
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "Next Project" Monumental Teaser Link */}
      {nextProject && (
        <section className="border-t border-[#1F3A5F]/25 bg-[#FBF8F2] py-10 sm:py-14 relative overflow-hidden group">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Link
              href={`/projects/${nextProject.id}`}
              className="block space-y-6"
              data-cursor="NEXT"
            >
              <div className="flex items-center space-x-2 font-mono text-xs text-[#7A5A22] tracking-[0.14em] uppercase">
                <span>NEXT MONUMENTAL SANCTUARY</span>
                <span className="hidden sm:inline">{"//"}</span>
                <span>EXPLORE SUCCESSIVE WORK</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#0A1628] group-hover:text-[#B8924A] transition-colors font-normal tracking-tight">
                    {nextProject.name}
                  </h3>
                  <div className="font-mono text-sm text-[#0A1628]/60 mt-2">
                    {nextProject.location} • {nextProject.bhkOptions}
                  </div>
                </div>

                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#B8924A] flex items-center justify-center text-[#7A5A22] group-hover:bg-[#B8924A] group-hover:text-[#0A1628] transition-all transform group-hover:translate-x-2 shrink-0">
                  <ArrowRight className="w-8 h-8" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* CAD Lightbox with Zoom */}
      {cadZoomSrc && (
        <ImageLightbox
          src={cadZoomSrc.src}
          alt={cadZoomSrc.alt}
          onClose={() => setCadZoomSrc(null)}
        />
      )}

      {/* 4. Fullscreen Lightbox Modal with Mobile Touch Swipe */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#FBF8F2]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-[#1F3A5F]/20 font-mono text-xs">
            <div className="text-[#7A5A22]">
              IMAGE {lightboxIndex + 1} OF {galleryImages.length} {"//"} {project.name.toUpperCase()}
            </div>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 text-[#0A1628] hover:text-[#B8924A] border border-[#1F3A5F]/30 hover:border-[#B8924A] transition-all"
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
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[#F3EEE4]/80 border border-[#1F3A5F]/30 text-[#0A1628] hover:border-[#B8924A] hover:text-[#B8924A] transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => setLightboxIndex((prev) => (prev + 1) % galleryImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#F3EEE4]/80 border border-[#1F3A5F]/30 text-[#0A1628] hover:border-[#B8924A] hover:text-[#B8924A] transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Lightbox Ribbon */}
          <div className="pt-4 border-t border-[#1F3A5F]/20 flex items-center justify-between font-mono text-[13px] text-[#0A1628]/60">
            <div>USE ARROW KEYS OR SWIPE TO NAVIGATE</div>
            <div className="text-[#7A5A22]">RERA No: {project.reraNumber}</div>
          </div>
        </div>
      )}

      {/* 5. Comprehensive Monumental Footer */}
      <FooterMonumental />
    </div>
  );
}
