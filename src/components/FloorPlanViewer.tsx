"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { Project, FloorPlanItem } from "@/lib/types";
import { site, getWhatsAppUrl, getPhoneTel } from "@/lib/site";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sliders,
  Download,
  MessageSquare,
  Compass,
  Eye,
  Layers,
  ChevronDown,
  ChevronRight,
  X,
  Sparkles,
  Calendar,
  Phone,
} from "lucide-react";
import FooterMonumental from "@/components/FooterMonumental";
import { useEnquiry } from "@/components/EnquiryContext";

interface FloorPlanViewerProps {
  projects: Project[];
}

interface RoomDefinition {
  id: string;
  name: string;
  dimensions: string;
  areaSqFt: string;
  ceilingHeight: string;
  flooring: string;
  description: string;
  photoUrl: string;
  bounds: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

const calcArea = (dim: string): number | null => {
  const m = dim.match(/(\d+)'-(\d+)"\s*x\s*(\d+)'-(\d+)"/i);
  if (!m) return null;
  return Math.round((+m[1] + +m[2] / 12) * (+m[3] + +m[4] / 12));
};

export default function FloorPlanViewer({ projects }: FloorPlanViewerProps) {
  // 1. Selection State
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || "");
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"cad" | "blueprint" | "furnished">("cad");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileRoomSheetOpen, setMobileRoomSheetOpen] = useState(false);

  // 2. SVG Line-Drawing Animation State
  const [animKey, setAnimKey] = useState<number>(0);
  const [isDrawing, setIsDrawing] = useState(true);

  // 3. Zoom & Pan State
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartDist = useRef<number | null>(null);

  // 4. Room Hover & Active Room Selection
  const [hoveredRoom, setHoveredRoom] = useState<RoomDefinition | null>(null);
  const [activeRoom, setActiveRoom] = useState<RoomDefinition | null>(null);

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];
  const currentPlan: FloorPlanItem =
    currentProject.floorPlan[selectedPlanIndex] || currentProject.floorPlan[0];

  // Trigger SVG stroke line-draw animation on plan change
  useEffect(() => {
    setIsDrawing(true);
    setAnimKey((prev) => prev + 1);
    const timer = setTimeout(() => {
      setIsDrawing(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [selectedProjectId, selectedPlanIndex]);

  // Construct dynamic rooms for the current plan
  const rooms: RoomDefinition[] = useMemo(() => [
    {
      id: "living-salon",
      name: "Living Hall",
      dimensions: currentPlan.cadLayout.livingSalon || "26'-0\" x 17'-6\"",
      areaSqFt: "455 sq.ft",
      ceilingHeight: currentProject.specs.ceilingHeight || "11'-0\" Clear Volume",
      flooring: currentProject.specs.flooring,
      description:
        "Volumetric social heart of the residence with a spacious living and dining layout and sliding windows for natural light.",
      photoUrl: currentProject.interior[0] || "/images/projects/imperial-heights/interior-living.jpg",
      bounds: { x: 50, y: 60, width: 380, height: 260 },
    },
    {
      id: "master-suite",
      name: "Master Bedroom Suite",
      dimensions: currentPlan.cadLayout.masterSuite || "18'-0\" x 14'-0\"",
      areaSqFt: "252 sq.ft",
      ceilingHeight: "11'-0\" Clear Volume",
      flooring: "Acoustic Hardwood Texture Vitrified Tiles",
      description:
        "North-east oriented private master retreat with direct sky balcony access, dedicated walk-in wardrobe enclave, and ensuite spa bath.",
      photoUrl: currentProject.interior[1] || currentProject.interior[0] || "/images/projects/imperial-heights/interior-bedroom.jpg",
      bounds: { x: 450, y: 60, width: 300, height: 220 },
    },
    {
      id: "chef-kitchen",
      name: "Kitchen",
      dimensions: currentPlan.cadLayout.kitchenPrep || "14'-0\" x 10'-6\"",
      areaSqFt: "147 sq.ft",
      ceilingHeight: "10'-6\" Clear Volume",
      flooring: "Slip-Resistant Travertine Finish Tiles",
      description:
        "Precision ergonomic kitchen layout with central island provision, dual sink bay, piped natural gas connection, and separate utility laundry deck.",
      photoUrl: currentProject.interior[3] || currentProject.interior[2] || "/images/projects/imperial-heights/interior-kitchen.jpg",
      bounds: { x: 50, y: 340, width: 220, height: 180 },
    },
    {
      id: "sky-balcony",
      name: "Cantilevered Sky Balcony",
      dimensions: currentPlan.cadLayout.skyBalcony || "28'-0\" x 6'-6\"",
      areaSqFt: "182 sq.ft",
      ceilingHeight: "Open Sky Deck",
      flooring: "Natural Teak Anti-Skid Decking",
      description:
        "Deep cantilevered architectural terrace engineered for Maharashtra cross-winds. Effectively reduces solar thermal ingress into the living room by 4°C.",
      photoUrl: currentProject.interior[2] || currentProject.interior[0] || "/images/projects/imperial-heights/interior-dining.jpg",
      bounds: { x: 50, y: 15, width: 700, height: 35 },
    },
    {
      id: "guest-suite",
      name: "Junior Suite / Guest Sanctuary",
      dimensions: "15'-0\" x 12'-0\"",
      areaSqFt: "180 sq.ft",
      ceilingHeight: "11'-0\" Clear Volume",
      flooring: "Italian Finish Vitrified Slabs",
      description:
        "Generous second bedroom suite featuring acoustic double glazing (STC 48 rating), integrated study nook, and garden views.",
      photoUrl: currentProject.interior[1] || currentProject.interior[0] || "/images/projects/imperial-heights/interior-bedroom.jpg",
      bounds: { x: 450, y: 300, width: 300, height: 220 },
    },
    {
      id: "foyer-vestibule",
      name: "Private Entrance Vestibule",
      dimensions: "10'-0\" x 8'-0\"",
      areaSqFt: "80 sq.ft",
      ceilingHeight: "11'-0\" Clear Volume",
      flooring: "Monolithic Black Basalt Inlay",
      description:
        "Secured arrival vestibule with biometric smart door lock, video security intercom, and decorative recessed art niche.",
      photoUrl: currentProject.interior[0] || "/images/projects/imperial-heights/interior-living.jpg",
      bounds: { x: 290, y: 340, width: 140, height: 180 },
    },
  ].map((r) => {
    const a = calcArea(r.dimensions);
    return a ? { ...r, areaSqFt: `${a} sq.ft` } : r;
  }), [currentProject, currentPlan]);

  // Set default active room on load
  useEffect(() => {
    setActiveRoom(rooms[0]);
  }, [rooms]);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [selectedProjectId, selectedPlanIndex]);

  // Zoom handlers
  const handleZoomIn = () => setZoom((z) => Math.min(Number((z + 0.5).toFixed(2)), 3.0));
  const handleZoomOut = () => setZoom((z) => Math.max(Number((z - 0.5).toFixed(2)), 0.6));
  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Mouse drag & pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // only left click
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Mobile Touch pan & pinch-to-zoom
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      dragStart.current = {
        x: e.touches[0].clientX - pan.x,
        y: e.touches[0].clientY - pan.y,
      };
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartDist.current = dist;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDragging && zoom > 1) {
      setPan({
        x: e.touches[0].clientX - dragStart.current.x,
        y: e.touches[0].clientY - dragStart.current.y,
      });
    } else if (e.touches.length === 2 && touchStartDist.current !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scaleDelta = (dist - touchStartDist.current) * 0.005;
      setZoom((z) => Math.max(0.6, Math.min(3.0, Number((z + scaleDelta).toFixed(2)))));
      touchStartDist.current = dist;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchStartDist.current = null;
  };

  const { openEnquiryModal } = useEnquiry();
  const phoneTel = getPhoneTel();

  // WhatsApp Booking Link with pre-filled room details
  const whatsappBookingMessage = `Hello ${site.companyName}, I am reviewing the CAD Floor Plan for ${currentProject.name} (${currentPlan.type}). I would like to schedule a private walkthrough and inspect the ${activeRoom?.name || "residence"} in person.`;
  const whatsappBookingUrl = getWhatsAppUrl(whatsappBookingMessage);

  const handleDownloadPdf = () => {
    const link = document.createElement("a");
    link.href = `/brochures/${currentProject.id}-brochure.pdf`;
    link.download = `${currentProject.name.replace(/[^a-zA-Z0-9]/g, "-")}-CAD-Brochure.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      openEnquiryModal({ project: currentProject.name, mode: "brochure" });
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#070E1A] text-[#0A1628] selection:bg-[#B8924A] selection:text-[#0A1628] flex flex-col justify-between">
      {/* 1. Header Navigation Bar */}
      <div className="pt-36 lg:pt-24 pb-3 px-4 sm:px-8 border-b border-[#1F3A5F]/25 bg-[#F3EEE4] blueprint-grid-ivory">
        <div className="max-w-[1720px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 font-mono text-[13px] text-[#7A5A22] uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5" />
              <span>FLOOR PLANS</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-normal tracking-tight">
              Floor Plans
            </h1>
          </div>

          {/* Quick Stats Banner */}
          <div className="hidden lg:flex items-center space-x-6 font-mono text-xs">
            <div className="p-2.5 bg-[#FBF8F2] border border-[#1F3A5F]/30 flex items-center space-x-3">
              <span className="text-[#0A1628]/50">CARPET:</span>
              <span className="text-[#7A5A22] font-bold">{currentPlan.carpetArea}</span>
            </div>
            <div className="p-2.5 bg-[#FBF8F2] border border-[#1F3A5F]/30 flex items-center space-x-3">
              <span className="text-[#0A1628]/50">SUPER BUILT-UP:</span>
              <span className="text-[#0A1628] font-bold">{currentPlan.superBuiltUp}</span>
            </div>
            <div className="p-2.5 bg-[#FBF8F2] border border-[#1F3A5F]/30 flex items-center space-x-3">
              <span className="text-[#0A1628]/50">SIZE:</span>
              <span className="text-[#0A1628] font-bold">{currentPlan.dimensionString}</span>
            </div>
          </div>

          {/* Mobile Selector Pill Toggle */}
          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="lg:hidden px-3.5 py-2 border border-[#B8924A] bg-[#B8924A]/10 text-[#7A5A22] font-mono text-xs uppercase flex items-center space-x-2"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Select Residence: {currentProject.name.split(" ")[0]}</span>
          </button>
        </div>
      </div>

      {/* 2. Main Studio Workspace: Left Selector + Center Canvas + Right Inspect Panel */}
      <div className="flex-1 max-w-[1720px] w-full mx-auto p-4 sm:p-5 lg:px-8 lg:py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch lg:h-[calc(100svh-170px)] lg:min-h-[480px]">
        {/* LEFT COLUMN: List of Projects and Flat Types (3 Cols) */}
        <div className="hidden lg:flex lg:col-span-3 flex-col space-y-4 max-h-full overflow-y-auto no-scrollbar">
          <div className="p-4 bg-[#F3EEE4] border border-[#1F3A5F]/25 font-mono text-xs space-y-3">
            <span className="text-[#7A5A22] font-bold uppercase tracking-wider block">
              SELECT A PROJECT
            </span>
            <p className="text-[13px] text-[#0A1628]/70 leading-relaxed">
              Pick a project, then tap any room to see its size and photo.
            </p>
          </div>

          {/* Project List Accordion */}
          <div className="space-y-3">
            {projects.map((project) => {
              const isSelected = project.id === selectedProjectId;

              return (
                <div
                  key={project.id}
                  className={`border transition-all duration-300 ${isSelected
                    ? "border-[#B8924A] bg-[#FBF8F2]"
                    : "border-[#1F3A5F]/25 bg-[#F3EEE4]/80 hover:border-[#B8924A]/60"
                    }`}
                >
                  {/* Project Header Button */}
                  <button
                    onClick={() => {
                      setSelectedProjectId(project.id);
                      setSelectedPlanIndex(0);
                    }}
                    className="w-full p-4 flex items-center justify-between text-left font-mono"
                  >
                    <div>
                      <div className="flex items-center space-x-2 text-[13px] text-[#7A5A22] uppercase tracking-widest">
                        <span>{project.city}</span>
                        <span>•</span>
                        <span>{project.status}</span>
                      </div>
                      <div className="font-serif text-lg text-[#0A1628] font-medium mt-0.5">
                        {project.name}
                      </div>
                      <div className="text-[13px] text-[#0A1628]/60 mt-0.5">
                        {project.bhkOptions}
                      </div>
                    </div>

                    <div className="w-6 h-6 border border-[#1F3A5F]/30 flex items-center justify-center text-[#7A5A22] shrink-0">
                      {isSelected ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    </div>
                  </button>

                  {/* Sub-list of Floor Plans */}
                  {isSelected && (
                    <div className="px-4 pb-4 pt-1 space-y-2 border-t border-[#1F3A5F]/20 bg-[#FBF8F2]/60">
                      <span className="font-mono text-[9px] text-[#7A5A22] uppercase tracking-wider block">
                        CONFIGURATIONS AVAILABLE:
                      </span>
                      {project.floorPlan.map((plan, pIdx) => {
                        const isPlanActive = selectedPlanIndex === pIdx;

                        return (
                          <button
                            key={plan.type}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPlanIndex(pIdx);
                            }}
                            className={`w-full p-2.5 text-left font-mono text-xs flex items-center justify-between transition-all border ${isPlanActive
                              ? "bg-[#B8924A] text-[#0A1628] font-bold border-[#B8924A]"
                              : "bg-[#F3EEE4] text-[#0A1628]/80 border-[#1F3A5F]/20 hover:border-[#B8924A]/60"
                              }`}
                          >
                            <span>{plan.type.split("(")[0].trim()}</span>
                            <span className="text-[13px] opacity-80">{plan.carpetArea}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CENTER COLUMN: Large Interactive Floor Plan Viewer Canvas (6 Cols) */}
        <div className="lg:col-span-6 flex flex-col space-y-4">
          {/* Top Control Bar: View Toggle + Zoom Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#F3EEE4] border border-[#1F3A5F]/30">
            {/* View Mode Switcher: Blueprint vs. Furnished */}
            <div className="flex items-center space-x-1 p-1 bg-[#FBF8F2] border border-[#1F3A5F]/30">
              <button
                onClick={() => setViewMode("cad")}
                className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 ${viewMode === "cad"
                  ? "bg-[#0A1628] text-[#F3EEE4] font-bold"
                  : "text-[#0A1628]/60 hover:text-[#B8924A]"
                  }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>CAD Plan</span>
              </button>

              <button
                onClick={() => setViewMode("blueprint")}
                className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 ${viewMode === "blueprint"
                  ? "bg-[#1F3A5F] text-[#F3EEE4] font-bold"
                  : "text-[#0A1628]/60 hover:text-[#B8924A]"
                  }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>Plan</span>
              </button>

              <button
                onClick={() => setViewMode("furnished")}
                className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 ${viewMode === "furnished"
                  ? "bg-[#B8924A] text-[#0A1628] font-bold"
                  : "text-[#0A1628]/60 hover:text-[#B8924A]"
                  }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Furnished</span>
              </button>
            </div>

            {/* Interactive Zoom & Pan Controls */}
            <div className="flex items-center space-x-1.5 font-mono text-xs">
              <button
                onClick={handleZoomOut}
                className="p-2 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] hover:text-[#B8924A] transition-colors"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <div className="px-2.5 py-1.5 border border-[#1F3A5F]/30 bg-[#FBF8F2] text-[#7A5A22] font-mono text-xs min-w-[54px] text-center">
                {Math.round(zoom * 100)}%
              </div>

              <button
                onClick={handleZoomIn}
                className="p-2 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] hover:text-[#B8924A] transition-colors"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                onClick={handleResetZoom}
                className="p-2 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] hover:text-[#B8924A] transition-colors"
                title="Reset Position"
                aria-label="Reset Position"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Canvas Viewport Frame */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: zoom > 1 ? "none" : "pan-y" }}
            className={`relative flex-1 min-h-[360px] lg:min-h-[560px] border border-[#1F3A5F]/30 overflow-hidden select-none cursor-grab active:cursor-grabbing transition-colors duration-500 ${viewMode === "blueprint" ? "bg-[#FBF8F2] blueprint-grid-ivory" : "bg-[#F3EEE4] blueprint-grid-ivory"
              }`}
          >
            {/* Top CAD Scale Ruler Overlay */}
            <div
              className={`${viewMode === "cad" ? "hidden" : ""} absolute top-0 left-0 right-0 h-5 border-b flex items-center justify-between px-4 font-mono text-[8px] z-10 pointer-events-none ${viewMode === "blueprint"
                ? "border-[#1F3A5F]/20 text-[#7A5A22]/80 bg-[#FBF8F2]/80"
                : "border-[#0A1628]/20 text-[#0A1628]/70 bg-[#F3EEE4]/90"
                }`}
            >
              <span>| 0&apos;0&quot;</span>
              <span>| 10&apos;0&quot;</span>
              <span>| 20&apos;0&quot;</span>
              <span>| 30&apos;0&quot;</span>
              <span>| 40&apos;0&quot;</span>
              <span>| 52&apos;0&quot; AXIAL LENGTH</span>
            </div>

            {/* Transform Container with Pan & Zoom */}
            <div
              className="w-full h-full pt-5 pb-[68px] sm:p-0 flex items-center justify-center transition-transform duration-75 will-change-transform"
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: "center center",
              }}
            >
              {viewMode === "cad" ? (
                <div className="relative w-full h-full">
                  <Image
                    src={currentPlan.image}
                    alt={`${currentProject.name} ${currentPlan.type} floor plan`}
                    fill
                    priority
                    draggable={false}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain p-3"
                  />
                </div>
              ) : (
              /* SVG Floor Plan Engine */
              <svg
                key={animKey}
                viewBox="0 0 800 560"
                className="w-[92%] h-[92%] max-w-[760px] max-h-[520px]"
                fill="none"
              >
                {/* 1. Structural Outer Monolithic Walls */}
                <rect
                  x="40"
                  y="10"
                  width="720"
                  height="520"
                  stroke={viewMode === "blueprint" ? "#E2E8F0" : "#1A2535"}
                  strokeWidth="5"
                  strokeDasharray="2500"
                  strokeDashoffset={isDrawing ? "2500" : "0"}
                  style={{
                    transition: "stroke-dashoffset 1.1s cubic-bezier(0.65, 0, 0.35, 1)",
                  }}
                />

                {/* 2. Main Structural Partition Lines */}
                <path
                  d="
                    M 430 50 L 430 520
                    M 50 320 L 430 320
                    M 270 320 L 270 520
                    M 430 280 L 750 280
                    M 50 50 L 750 50
                  "
                  stroke={viewMode === "blueprint" ? "#60A5FA" : "#334155"}
                  strokeWidth="3"
                  strokeDasharray="1800"
                  strokeDashoffset={isDrawing ? "1800" : "0"}
                  style={{
                    transition: "stroke-dashoffset 1s cubic-bezier(0.65, 0, 0.35, 1) 0.15s",
                  }}
                />

                {/* 3. Door Swings (Quarter Circles) */}
                <g stroke={viewMode === "blueprint" ? "#B8924A" : "#8C6A2E"} strokeWidth="1.5" opacity={isDrawing ? 0 : 0.85}>
                  {/* Master Door */}
                  <path d="M 430 90 A 40 40 0 0 1 470 130" strokeDasharray="2 2" />
                  <line x1="430" y1="90" x2="430" y2="130" />
                  {/* Living Entrance Door */}
                  <path d="M 320 340 A 50 50 0 0 1 370 390" strokeDasharray="2 2" />
                  <line x1="320" y1="340" x2="320" y2="390" />
                  {/* Guest Door */}
                  <path d="M 430 340 A 40 40 0 0 1 470 380" strokeDasharray="2 2" />
                  <line x1="430" y1="340" x2="430" y2="380" />
                  {/* Kitchen Door */}
                  <path d="M 270 360 A 35 35 0 0 1 305 395" strokeDasharray="2 2" />
                  <line x1="270" y1="360" x2="270" y2="395" />
                </g>

                {/* 4. Windows (Double lines along outer boundary) */}
                <g stroke={viewMode === "blueprint" ? "#93C5FD" : "#475569"} strokeWidth="2" opacity={isDrawing ? 0 : 0.9}>
                  {/* Living window */}
                  <line x1="120" y1="10" x2="320" y2="10" />
                  {/* Master window */}
                  <line x1="500" y1="10" x2="700" y2="10" />
                  {/* Guest window */}
                  <line x1="760" y1="340" x2="760" y2="480" />
                  {/* Kitchen window */}
                  <line x1="90" y1="530" x2="210" y2="530" />
                </g>

                {/* 5. Furnished View Overlay (Furniture Layout) */}
                {viewMode === "furnished" && !isDrawing && (
                  <g className="transition-opacity duration-500 opacity-95">
                    {/* Living Room Furniture: L-Sofa + Coffee Table + TV Unit */}
                    <rect x="80" y="90" width="160" height="45" rx="4" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="1.5" />
                    <rect x="80" y="90" width="45" height="130" rx="4" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="1.5" />
                    <rect x="150" y="150" width="70" height="40" rx="2" fill="#EFEBE9" stroke="#A1887F" strokeWidth="1" />
                    <line x1="390" y1="90" x2="390" y2="240" stroke="#8D6E63" strokeWidth="3" />
                    {/* 6-Seater Dining Table */}
                    <rect x="250" y="100" width="110" height="60" rx="3" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="1.5" />
                    {[...Array(6)].map((_, i) => (
                      <circle
                        key={`chair-${i}`}
                        cx={265 + (i % 3) * 40}
                        cy={i < 3 ? 90 : 170}
                        r="8"
                        fill="#BCAAA4"
                        stroke="#8D6E63"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Master Suite Furniture: King Bed + Nightstands + Bench */}
                    <rect x="520" y="80" width="130" height="120" rx="4" fill="#CFD8DC" stroke="#78909C" strokeWidth="1.5" />
                    <rect x="495" y="85" width="20" height="20" rx="2" fill="#ECEFF1" stroke="#90A4AE" strokeWidth="1" />
                    <rect x="655" y="85" width="20" height="20" rx="2" fill="#ECEFF1" stroke="#90A4AE" strokeWidth="1" />
                    <rect x="530" y="205" width="110" height="18" rx="2" fill="#B0BEC5" stroke="#78909C" strokeWidth="1" />

                    {/* Guest Bedroom: Queen Bed + Wardrobe */}
                    <rect x="530" y="340" width="110" height="110" rx="4" fill="#D1C4E9" stroke="#7E57C2" strokeWidth="1.5" />
                    <rect x="505" y="345" width="20" height="20" rx="2" fill="#EDE7F6" stroke="#9575CD" strokeWidth="1" />
                    <rect x="645" y="345" width="20" height="20" rx="2" fill="#EDE7F6" stroke="#9575CD" strokeWidth="1" />
                    <rect x="455" y="470" width="140" height="30" rx="2" fill="#D1C4E9" stroke="#7E57C2" strokeWidth="1" />

                    {/* Kitchen: Countertops + Double Sink + Gas Hob */}
                    <rect x="60" y="350" width="50" height="150" fill="#CFD8DC" stroke="#607D8B" strokeWidth="1.5" />
                    <rect x="60" y="460" width="180" height="40" fill="#CFD8DC" stroke="#607D8B" strokeWidth="1.5" />
                    <circle cx="85" cy="390" r="12" fill="#90A4AE" />
                    <circle cx="85" cy="420" r="12" fill="#90A4AE" />

                    {/* Balcony Planters */}
                    <circle cx="100" cy="32" r="10" fill="#A5D6A7" stroke="#388E3C" strokeWidth="1" />
                    <circle cx="380" cy="32" r="10" fill="#A5D6A7" stroke="#388E3C" strokeWidth="1" />
                    <circle cx="680" cy="32" r="10" fill="#A5D6A7" stroke="#388E3C" strokeWidth="1" />
                  </g>
                )}

                {/* 6. Interactive Clickable & Hoverable Room Polygons */}
                <g className="transition-all duration-300">
                  {rooms.map((room) => {
                    const isHovered = hoveredRoom?.id === room.id;
                    const isActive = activeRoom?.id === room.id;

                    const defaultFill =
                      viewMode === "blueprint" ? "rgba(31, 58, 95, 0.28)" : "rgba(229, 217, 197, 0.4)";
                    const hoverFill =
                      viewMode === "blueprint" ? "rgba(184, 146, 74, 0.35)" : "rgba(184, 146, 74, 0.4)";
                    const activeFill =
                      viewMode === "blueprint" ? "rgba(184, 146, 74, 0.5)" : "rgba(184, 146, 74, 0.55)";

                    const strokeColor = isActive
                      ? "#B8924A"
                      : isHovered
                        ? "#D4AF67"
                        : viewMode === "blueprint"
                          ? "rgba(184, 146, 74, 0.3)"
                          : "rgba(10, 22, 40, 0.2)";

                    return (
                      <g
                        key={room.id}
                        data-room-id={room.id}
                        onMouseEnter={() => setHoveredRoom(room)}
                        onMouseLeave={() => setHoveredRoom(null)}
                        onClick={() => {
                          setActiveRoom(room);
                          setMobileRoomSheetOpen(true);
                        }}
                        className="cursor-pointer group"
                      >
                        {/* Interactive Clickable Area */}
                        <rect
                          x={room.bounds.x}
                          y={room.bounds.y}
                          width={room.bounds.width}
                          height={room.bounds.height}
                          fill={isActive ? activeFill : isHovered ? hoverFill : defaultFill}
                          stroke={strokeColor}
                          strokeWidth={isActive || isHovered ? "2.5" : "1"}
                          className="transition-all duration-200"
                        />

                        {/* Room Label Stamp inside SVG */}
                        <g pointerEvents="none">
                          <text
                            x={room.bounds.x + room.bounds.width / 2}
                            y={room.bounds.y + room.bounds.height / 2 - 8}
                            textAnchor="middle"
                            fontFamily="var(--font-manrope), sans-serif"
                            fontSize="11"
                            fontWeight="600"
                            letterSpacing="0.08em"
                            fill="#0A1628"
                            stroke="#FBF8F2"
                            strokeWidth="3"
                            paintOrder="stroke"
                            className="uppercase transition-colors select-none"
                          >
                            {room.name}
                          </text>

                          <text
                            x={room.bounds.x + room.bounds.width / 2}
                            y={room.bounds.y + room.bounds.height / 2 + 10}
                            textAnchor="middle"
                            fontFamily="var(--font-mono-cad), monospace"
                            fontSize="10"
                            fontWeight="500"
                            fill="#5C4318"
                            className="select-none"
                          >
                            {room.dimensions}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </g>

                {/* 7. CAD Dimension Annotations on Boundary */}
                <g stroke="#B8924A" strokeWidth="1" opacity={isDrawing ? 0 : 0.75} pointerEvents="none">
                  {/* Top Axis */}
                  <line x1="50" y1="5" x2="750" y2="5" />
                  <line x1="50" y1="2" x2="50" y2="8" />
                  <line x1="750" y1="2" x2="750" y2="8" />
                  <text
                    x="400"
                    y="4"
                    textAnchor="middle"
                    fill="#B8924A"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    &lt;--- 52&apos;-0&quot; AXIAL LENGTH ---&gt;
                  </text>
                  {/* Left Axis */}
                  <line x1="30" y1="10" x2="30" y2="530" />
                  <line x1="27" y1="10" x2="33" y2="10" />
                  <line x1="27" y1="530" x2="33" y2="530" />
                  <text
                    x="25"
                    y="270"
                    textAnchor="middle"
                    fill="#B8924A"
                    fontSize="8"
                    fontFamily="monospace"
                    transform="rotate(-90 25 270)"
                  >
                    &lt;--- 42&apos;-0&quot; AXIAL WIDTH ---&gt;
                  </text>
                </g>
              </svg>
              )}
            </div>

            {/* Bottom HUD: Live Hover Tooltip */}
            <div
              className={`absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 z-20 flex flex-wrap items-center justify-between gap-2 p-2.5 sm:p-3 border font-mono text-xs backdrop-blur-md pointer-events-none transition-all duration-300 ${viewMode === "blueprint"
                ? "bg-[#FBF8F2]/90 border-[#1F3A5F]/30 text-[#0A1628]"
                : "bg-[#FAF7F2]/95 border-[#0A1628]/20 text-[#0A1628]"
                }`}
            >
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#B8924A] animate-pulse" />
                <span className="text-[#7A5A22] font-bold uppercase leading-tight max-w-[190px] sm:max-w-none">
                  {hoveredRoom ? hoveredRoom.name : activeRoom ? activeRoom.name : "HOVER ROOM TO INSPECT"}
                </span>
                <span className="hidden sm:inline">{"//"}</span>
                <span className="font-semibold text-xs hidden sm:inline">
                  {hoveredRoom ? hoveredRoom.dimensions : activeRoom ? activeRoom.dimensions : currentPlan.dimensionString}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setMobileRoomSheetOpen(true)}
                  className="lg:hidden pointer-events-auto px-2.5 py-1 bg-[#B8924A] text-[#0A1628] text-[13px] font-bold uppercase tracking-wider"
                >
                  View Photo &amp; Specs
                </button>
                <div className="text-[13px] text-[#7A5A22] uppercase tracking-wider hidden md:block">
                  TAP A ROOM FOR DETAILS
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Room Photo & Specifications Side Panel (3 Cols) */}
        <div className="hidden lg:flex lg:col-span-3 flex-col space-y-4 max-h-full overflow-y-auto no-scrollbar">
          {activeRoom ? (
            <div className="border border-[#B8924A]/60 bg-[#F3EEE4] p-5 space-y-5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
              {/* Header with Monogram */}
              <div className="flex items-center justify-between pb-3 border-b border-[#1F3A5F]/25 font-mono text-[13px] text-[#7A5A22]">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#7A5A22]" />
                  <span className="uppercase tracking-widest">ROOM DETAILS</span>
                </div>
                <span>{currentProject.city.toUpperCase()}</span>
              </div>

              {/* Room High-Res Interior Photo */}
              <div className="relative aspect-[16/10] w-full border border-[#1F3A5F]/30 bg-[#FBF8F2] overflow-hidden group">
                <Image
                  src={activeRoom.photoUrl}
                  alt={activeRoom.name}
                  fill
                  sizes="380px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 font-mono text-[9px] text-[#7A5A22] bg-[#F3EEE4]/90 px-2 py-0.5 border border-[#1F3A5F]/30">
                  ROOM VIEW
                </div>
              </div>

              {/* Room Title & Volumetric Dimensions */}
              <div className="space-y-1">
                <h3 className="font-serif text-2xl text-[#0A1628] font-medium leading-tight">
                  {activeRoom.name}
                </h3>
                <div className="font-mono text-xs text-[#7A5A22] font-bold">
                  {activeRoom.dimensions} • {activeRoom.areaSqFt}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-[#0A1628]/75 font-light leading-relaxed">
                {activeRoom.description}
              </p>

              {/* Detailed Room Specification Table */}
              <div className="space-y-2.5 font-mono text-xs pt-2 border-t border-[#1F3A5F]/25">
                <div className="flex items-center justify-between py-1 border-b border-[#1F3A5F]/30">
                  <span className="text-[#0A1628]/60 text-[13px]">CEILING HEIGHT</span>
                  <span className="text-[#0A1628] font-medium">{activeRoom.ceilingHeight}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#1F3A5F]/30">
                  <span className="text-[#0A1628]/60 text-[13px]">FLOORING</span>
                  <span className="text-[#0A1628] font-medium text-right text-[13px] max-w-[170px] truncate">
                    {activeRoom.flooring}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#1F3A5F]/30">
                  <span className="text-[#0A1628]/60 text-[13px]">WINDOWS</span>
                  <span className="text-[#0A1628] font-medium text-right text-[13px] max-w-[170px] truncate">
                    {currentProject.specs.glazing}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#1F3A5F]/30">
                  <span className="text-[#0A1628]/60 text-[13px]">DESIGN</span>
                  <span className="text-[#7A5A22] font-medium">As per Vastu</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ project: currentProject.name, mode: "visit" })}
                  className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 bg-[#0A1628] text-[#F3EEE4] hover:bg-[#16243A] font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-md"
                  data-cursor="VISIT"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF67]" />
                  <span>Book a Site Visit</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] hover:text-[#7A5A22] font-mono text-[13px] tracking-wider uppercase transition-all bg-[#FBF8F2]"
                    data-cursor="DOWNLOAD"
                  >
                    <Download className="w-3.5 h-3.5 text-[#7A5A22]" />
                    <span>Brochure PDF</span>
                  </button>

                  <a
                    href={phoneTel}
                    className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 border border-[#B8924A] text-[#7A5A22] font-mono text-[13px] tracking-wider uppercase font-bold hover:bg-[#B8924A] hover:text-[#0A1628] transition-colors bg-[#FAF7F2]"
                    data-cursor="CALL"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Us</span>
                  </a>
                </div>

                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-sm"
                  data-cursor="WHATSAPP"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="p-8 border border-[#1F3A5F]/30 bg-[#F3EEE4] text-center font-mono text-xs text-[#0A1628]/60">
              Tap a room in the plan to see its photo and details.
            </div>
          )}
        </div>
      </div>

      {/* 3. Mobile Modal Drawer for Selecting Projects */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-[120] bg-[#FBF8F2]/90 backdrop-blur-md flex flex-col justify-end lg:hidden">
          <div className="bg-[#F3EEE4] border-t border-[#B8924A] p-6 max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1F3A5F]/30">
              <span className="font-mono text-xs text-[#7A5A22] font-bold uppercase tracking-wider">
                SELECT RESIDENCE &amp; CONFIGURATION
              </span>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="p-1 text-[#0A1628] hover:text-[#B8924A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="border border-[#1F3A5F]/30 p-4 bg-[#FBF8F2] space-y-3">
                  <div className="font-serif text-lg text-[#0A1628]">{proj.name}</div>
                  <div className="flex flex-wrap gap-2">
                    {proj.floorPlan.map((plan, pIdx) => (
                      <button
                        key={plan.type}
                        onClick={() => {
                          setSelectedProjectId(proj.id);
                          setSelectedPlanIndex(pIdx);
                          setMobileDrawerOpen(false);
                        }}
                        className={`px-3 py-1.5 font-mono text-xs border ${selectedProjectId === proj.id && selectedPlanIndex === pIdx
                          ? "bg-[#B8924A] text-[#0A1628] font-bold border-[#B8924A]"
                          : "bg-[#F3EEE4] text-[#0A1628] border-[#1F3A5F]/30"
                          }`}
                      >
                        {plan.type.split("(")[0].trim()}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Mobile Bottom Sheet for Tapped Room Photo & Specs */}
      {mobileRoomSheetOpen && activeRoom && (
        <div className="fixed inset-0 z-[120] bg-[#FBF8F2]/80 backdrop-blur-sm flex flex-col justify-end lg:hidden">
          <div className="bg-[#F3EEE4] border-t border-[#B8924A] p-6 max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1F3A5F]/30">
              <span className="font-mono text-xs text-[#7A5A22] font-bold uppercase">
                {activeRoom.name}
              </span>
              <button
                onClick={() => setMobileRoomSheetOpen(false)}
                className="p-1 text-[#0A1628] hover:text-[#B8924A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full border border-[#1F3A5F]/30">
              <Image src={activeRoom.photoUrl} alt={activeRoom.name} fill className="object-cover" />
            </div>

            <div className="font-mono text-xs text-[#7A5A22] font-bold">
              DIMENSIONS: {activeRoom.dimensions} • {activeRoom.areaSqFt}
            </div>

            <p className="text-xs text-[#0A1628]/80 font-light leading-relaxed">
              {activeRoom.description}
            </p>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileRoomSheetOpen(false);
                  openEnquiryModal({ project: currentProject.name, mode: "visit" });
                }}
                className="w-full inline-flex items-center justify-center space-x-2 py-3 bg-[#0A1628] text-[#F3EEE4] font-mono text-xs font-bold uppercase"
              >
                <Calendar className="w-4 h-4 text-[#D4AF67]" />
                <span>Schedule Walkthrough for this Room</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center justify-center space-x-1.5 py-2.5 border border-[#1F3A5F]/30 text-[#0A1628] font-mono text-xs uppercase"
                >
                  <Download className="w-3.5 h-3.5 text-[#7A5A22]" />
                  <span>Brochure PDF</span>
                </button>

                <a
                  href={phoneTel}
                  className="inline-flex items-center justify-center space-x-1.5 py-2.5 border border-[#B8924A] text-[#7A5A22] font-mono text-xs uppercase font-bold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Atelier</span>
                </a>
              </div>

              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 py-2.5 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs font-bold uppercase transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 5. Comprehensive Architectural Footer */}
      <FooterMonumental />
    </div>
  );
}
