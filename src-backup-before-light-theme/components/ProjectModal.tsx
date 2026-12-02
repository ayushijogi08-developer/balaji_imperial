"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/lib/types";
import { site, getWhatsAppUrl } from "@/lib/site";
import { X, MessageSquare, ShieldCheck, Check, MapPin } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "floorplans" | "interiors" | "specs">("overview");

  if (!project) return null;

  const whatsappMessage = `Hello ${site.companyName}, I am interested in exploring ${project.name} (${project.bhkOptions}) in ${project.location}. Please share full brochures and arrange a private consultation.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMessage);

  return (
    <div className="fixed inset-0 z-[120] bg-[#0A1628]/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-[#0A1628] border border-[#1F3A5F] text-[#F3EEE4] shadow-2xl blueprint-grid-dark my-8 overflow-hidden">
        {/* Architectural Corner Accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1F3A5F]/40 bg-[#0E1E36]/90 font-mono text-xs">
          <div className="flex items-center space-x-3">
            <span className="text-[#B8924A] font-bold">PROJECT DOSSIER</span>
            <span className="text-[#1F3A5F]">|</span>
            <span className="text-[#F3EEE4]/70">{project.reraNumber}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 border border-[#1F3A5F] hover:border-[#B8924A] text-[#F3EEE4] hover:text-[#B8924A] transition-colors"
            aria-label="Close Project Dossier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Header Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden border-b border-[#1F3A5F] bg-[#0A1628]">
          <Image
            src={project.images[0]}
            alt={project.name}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/40 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 font-mono text-[11px] text-[#B8924A] uppercase tracking-widest mb-1">
                <span>{project.location}</span>
                <span>•</span>
                <span>{project.coordinates}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F3EEE4] font-medium leading-none">
                {project.name}
              </h2>
            </div>

            <div className="text-right font-mono">
              <span className="text-xs text-[#F3EEE4]/60 block">STARTING PRICE</span>
              <span className="text-xl sm:text-2xl text-[#B8924A] font-bold">
                {project.price}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#1F3A5F]/40 font-mono text-xs overflow-x-auto bg-[#0E1E36]/60">
          {[
            { id: "overview", label: "Overview & Location" },
            { id: "floorplans", label: "Floor Plans & CAD" },
            { id: "specs", label: "Technical Specifications" },
            { id: "interiors", label: "Interior Spatial Gallery" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-5 py-3 border-b-2 tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-[#B8924A] text-[#B8924A] bg-[#B8924A]/10 font-bold"
                  : "border-transparent text-[#F3EEE4]/60 hover:text-[#F3EEE4]"
              }`}
            >
              {tab.label.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Tab Body Content */}
        <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto">
          {/* TAB 1: Overview & Location */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border border-[#1F3A5F]/40 p-4 bg-[#0E1E36]/40 font-mono text-xs">
                <div>
                  <span className="text-[#F3EEE4]/50 block text-[10px]">CONFIGURATIONS</span>
                  <span className="text-[#F3EEE4] font-medium">{project.bhkOptions}</span>
                </div>
                <div>
                  <span className="text-[#F3EEE4]/50 block text-[10px]">CARPET EXTENT</span>
                  <span className="text-[#F3EEE4] font-medium">{project.areaSqFt}</span>
                </div>
                <div>
                  <span className="text-[#F3EEE4]/50 block text-[10px]">STOREYS</span>
                  <span className="text-[#F3EEE4] font-medium">{project.floors}</span>
                </div>
                <div>
                  <span className="text-[#F3EEE4]/50 block text-[10px]">COMPLETION</span>
                  <span className="text-[#B8924A] font-medium">{project.possession}</span>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-widest text-[#B8924A] uppercase mb-2">
                  ARCHITECTURAL CONCEPT &amp; MASSING
                </h4>
                <p className="text-sm sm:text-base text-[#F3EEE4]/85 leading-relaxed font-light">
                  {project.architecturalConcept}
                </p>
                <p className="text-sm text-[#F3EEE4]/70 leading-relaxed font-light mt-3">
                  {project.shortDescription}
                </p>
              </div>

              {/* Nearby Places Section */}
              {project.nearbyPlaces && project.nearbyPlaces.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs tracking-widest text-[#B8924A] uppercase mb-3 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>STRATEGIC CONNECTIVITY &amp; NEIGHBORHOOD</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {project.nearbyPlaces.map((np, idx) => (
                      <div key={idx} className="flex justify-between items-center p-2.5 bg-[#0A1628] border border-[#1F3A5F]/40 font-mono">
                        <span className="text-[#F3EEE4]/80">{np.place}</span>
                        <span className="text-[#B8924A] font-semibold">{np.distance}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs tracking-widest text-[#B8924A] uppercase mb-3">
                  PROJECT AMENITIES &amp; SERVICES
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#F3EEE4]/80">
                  {project.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-start space-x-2 py-1">
                      <Check className="w-3.5 h-3.5 text-[#B8924A] shrink-0 mt-0.5" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Floor Plans & CAD */}
          {activeTab === "floorplans" && (
            <div className="space-y-6">
              {project.floorPlan.map((fp, idx) => (
                <div key={idx} className="border border-[#1F3A5F]/50 p-4 bg-[#0E1E36]/40 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F3A5F]/40 pb-2">
                    <div>
                      <h4 className="font-serif text-xl text-[#F3EEE4]">{fp.type}</h4>
                      <span className="font-mono text-xs text-[#B8924A]">{fp.dimensionString}</span>
                    </div>
                    <div className="font-mono text-xs text-[#F3EEE4]/60">
                      <span>Carpet: {fp.carpetArea}</span> • <span>Super Built-up: {fp.superBuiltUp}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#F3EEE4]/75 font-light">{fp.description}</p>

                  <div className="relative aspect-[16/9] w-full border border-[#1F3A5F] overflow-hidden my-3 bg-[#0A1628]">
                    <Image
                      src={fp.image}
                      alt={fp.type}
                      fill
                      sizes="60vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0A1628] border border-[#1F3A5F]/30 p-3 font-mono text-[11px]">
                    <div>
                      <span className="text-[#F3EEE4]/50 block">LIVING SALON</span>
                      <span className="text-[#B8924A]">{fp.cadLayout.livingSalon}</span>
                    </div>
                    <div>
                      <span className="text-[#F3EEE4]/50 block">MASTER SUITE</span>
                      <span className="text-[#B8924A]">{fp.cadLayout.masterSuite}</span>
                    </div>
                    <div>
                      <span className="text-[#F3EEE4]/50 block">SKY BALCONY</span>
                      <span className="text-[#B8924A]">{fp.cadLayout.skyBalcony}</span>
                    </div>
                    <div>
                      <span className="text-[#F3EEE4]/50 block">CHEF KITCHEN</span>
                      <span className="text-[#B8924A]">{fp.cadLayout.kitchenPrep}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Technical Specifications */}
          {activeTab === "specs" && (
            <div className="space-y-4">
              <div className="border border-[#1F3A5F]/50 divide-y divide-[#1F3A5F]/40 font-mono text-xs bg-[#0E1E36]/30">
                <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-[#B8924A] uppercase tracking-wider">Ceiling Volume</span>
                  <span className="text-[#F3EEE4]">{project.specs.ceilingHeight}</span>
                </div>
                <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-[#B8924A] uppercase tracking-wider">Structural Engineering</span>
                  <span className="text-[#F3EEE4]">{project.specs.structure}</span>
                </div>
                <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-[#B8924A] uppercase tracking-wider">Acoustic Glazing &amp; Windows</span>
                  <span className="text-[#F3EEE4]">{project.specs.glazing}</span>
                </div>
                <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-[#B8924A] uppercase tracking-wider">Marble &amp; Vitrified Flooring</span>
                  <span className="text-[#F3EEE4]">{project.specs.flooring}</span>
                </div>
                <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-[#B8924A] uppercase tracking-wider">Sanitary &amp; Brassware</span>
                  <span className="text-[#F3EEE4]">{project.specs.fittings}</span>
                </div>
                <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-[#B8924A] uppercase tracking-wider">Smart Home Automation</span>
                  <span className="text-[#F3EEE4]">{project.specs.automation}</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Interior Spatial Gallery */}
          {activeTab === "interiors" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.interior.map((imgUrl, iIdx) => (
                <div key={iIdx} className="relative aspect-[16/10] border border-[#1F3A5F] overflow-hidden bg-[#0A1628]">
                  <Image
                    src={imgUrl}
                    alt={`${project.name} Interior ${iIdx + 1}`}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-[#0A1628]/80 px-2 py-0.5 font-mono text-[9px] text-[#B8924A]">
                    INTERIOR VIEW // 0{iIdx + 1}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#1F3A5F]/40 bg-[#0E1E36]/90 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-2 font-mono text-xs text-[#F3EEE4]/60">
            <ShieldCheck className="w-4 h-4 text-[#B8924A]" />
            <span>Official MahaRERA: {project.reraNumber}</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[#1F3A5F] text-[#F3EEE4] font-mono text-xs hover:border-[#B8924A] transition-colors"
            >
              Close
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#D4AF67] transition-all shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Schedule Walkthrough on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
