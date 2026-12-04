"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Box,
  Building2,
  Calendar,
  LayoutGrid,
  Phone,
  Ruler,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Hand,
} from "lucide-react";
import { useEnquiry } from "@/components/EnquiryContext";
import { getPhoneTel } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* DATA — every number below is copied from the Balaji brochure.       */
/* box = [left, top, width, height] in % of that flat's plan image.    */
/* ------------------------------------------------------------------ */

const BASE = "/images/projects/balaji-imperial-akola/plans";
const PROJECT_ID = "balaji-imperial-akola";
const PROJECT_NAME = "Balaji Imperial, Akola";

type Img = { src: string; w: number; h: number };
type Room = {
  id: string;
  name: string;
  size: string; // printed size, e.g. 17'6" x 12'0"
  area?: number; // sq.ft, only when both sides are known
  box: [number, number, number, number];
};
type Flat = {
  id: string;
  no: string;
  type: string;
  carpet: string;
  plan: Img;
  view3d: Img;
  rooms: Room[];
};

const ft = (f: number, i: number) => f + i / 12;
const fmt = (f: number, i: number) => `${f}'${i}"`;

function room(
  id: string,
  name: string,
  a: [number, number],
  b: [number, number],
  box: Room["box"]
): Room {
  return {
    id,
    name,
    size: `${fmt(...a)} x ${fmt(...b)}`,
    area: Math.round(ft(...a) * ft(...b)),
    box,
  };
}
const strip = (id: string, name: string, box: Room["box"]): Room => ({
  id,
  name,
  size: `3'6" wide`,
  box,
});

const FLATS: Flat[] = [
  {
    id: "101",
    no: "101",
    type: "3 BHK",
    carpet: "978.64",
    plan: { src: `${BASE}/flat-101.jpg`, w: 965, h: 555 },
    view3d: { src: `${BASE}/3d-3bhk.jpg`, w: 1755, h: 1003 },
    rooms: [
      room("living", "Living Hall", [17, 6], [12, 0], [55, 0, 37, 43]),
      room("kitchen", "Kitchen", [10, 0], [11, 7], [56, 54, 20, 32]),
      room("master", "Master Bed Room", [14, 0], [11, 0], [1, 47, 29, 39]),
      room("guest", "Guest Bed Room", [11, 6], [10, 0], [31, 60, 23, 34]),
      room("children", "Children Bed Room", [10, 6], [11, 7], [77, 44, 20, 42]),
      room("toilet1", "Toilet 1", [7, 6], [4, 6], [1, 29, 16.5, 17]),
      room("toilet2", "Toilet 2", [8, 3], [4, 6], [38, 29, 17, 17]),
      room("duct", "Duct", [9, 6], [4, 6], [18, 29, 19, 17]),
      strip("balcony1", "Balcony (Master)", [1, 87, 29, 13]),
      strip("washup", "Wash-up area", [56, 87, 20, 13]),
      strip("balcony2", "Balcony (Children)", [77, 87, 20, 13]),
    ],
  },
  {
    id: "102",
    no: "102",
    type: "2 BHK · Type A",
    carpet: "763.00",
    plan: { src: `${BASE}/flat-102.jpg`, w: 496, h: 779 },
    view3d: { src: `${BASE}/3d-2bhk-b.jpg`, w: 1756, h: 1003 },
    rooms: [
      room("living", "Living Hall", [17, 6], [11, 0], [13, 70, 71, 30]),
      room("kitchen", "Kitchen", [8, 3], [10, 0], [52, 45, 32, 25]),
      room("bed1", "Bed Room 1", [11, 3], [12, 0], [40, 0, 43, 33]),
      room("bed2", "Bed Room 2", [9, 6], [12, 0], [0, 9, 38, 32]),
      room("toilet1", "Toilet 1", [6, 9], [4, 0], [0, 42, 29, 12]),
      // size not printed on this side of the brochure plan: mirrored from Flat 103
      room("toilet2", "Toilet 2", [7, 8], [4, 0], [52, 34, 32, 12]),
      strip("balcony", "Balcony", [84, 8, 14, 25]),
      strip("washup", "Wash-up area", [84, 44, 14, 26]),
    ],
  },
  {
    id: "103",
    no: "103",
    type: "2 BHK · Type B",
    carpet: "763.00",
    plan: { src: `${BASE}/flat-103.jpg`, w: 497, h: 779 },
    view3d: { src: `${BASE}/3d-2bhk-a.jpg`, w: 1756, h: 1003 },
    rooms: [
      room("living", "Living Hall", [17, 6], [11, 0], [16, 70, 71, 30]),
      room("kitchen", "Kitchen", [8, 3], [10, 0], [16, 44, 31, 26]),
      room("bed1", "Bed Room 1", [11, 0], [12, 0], [16, 0, 44, 33]),
      room("bed2", "Bed Room 2", [9, 6], [12, 0], [61, 9, 37, 32]),
      room("toilet1", "Toilet 1", [7, 8], [4, 0], [16, 34, 31, 14]),
      room("toilet2", "Toilet 2", [6, 9], [4, 0], [70, 42, 28, 12]),
      strip("balcony", "Balcony", [1, 8, 15, 25]),
      strip("washup", "Wash-up area", [1, 44, 15, 26]),
    ],
  },
];

// Typical floor (3 flats on each floor). Boxes are % of the full typical-floor image.
const FLOOR: Img = { src: `${BASE}/typical-floor.jpg`, w: 1237, h: 1485 };
const FLOOR_BOXES: Record<string, Room["box"]> = {
  "101": [12, 57.1, 78, 37.4],
  "103": [10, 4.8, 40.2, 52.5],
  "102": [50.1, 4.8, 40.1, 52.5],
};

type View = "plan" | "3d" | "floor";

/* ------------------------------------------------------------------ */

export default function AkolaFlatPlans({
  className = "",
  embedded = false,
}: {
  className?: string;
  /** true = used inside the project page (no page padding, sized to fit one screen) */
  embedded?: boolean;
}) {
  const { openEnquiryModal } = useEnquiry();
  const [flatId, setFlatId] = useState("101");
  const [view, setView] = useState<View>("plan");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const viewerRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const showRoom = (id: string) => {
    setActiveId(id);
    requestAnimationFrame(() =>
      statusRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    );
  };
  const drag = useRef<{ x: number; y: number; sl: number; st: number } | null>(null);
  const [grabbing, setGrabbing] = useState(false);

  const flat = useMemo(() => FLATS.find((f) => f.id === flatId) ?? FLATS[0], [flatId]);
  const active = flat.rooms.find((r) => r.id === activeId) ?? null;

  const img: Img = view === "plan" ? flat.plan : view === "3d" ? flat.view3d : FLOOR;
  const ratio = img.w / img.h;

  // Drag to pan the picture when zoomed in
  const onDown = (e: React.PointerEvent) => {
    const el = viewerRef.current;
    if (!el || zoom <= 1) return;
    drag.current = { x: e.clientX, y: e.clientY, sl: el.scrollLeft, st: el.scrollTop };
    setGrabbing(true);
    el.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const el = viewerRef.current;
    const d = drag.current;
    if (!el || !d) return;
    el.scrollLeft = d.sl - (e.clientX - d.x);
    el.scrollTop = d.st - (e.clientY - d.y);
  };
  const onUp = () => {
    drag.current = null;
    setGrabbing(false);
  };

  const pickFlat = (id: string) => {
    setFlatId(id);
    setActiveId(null);
    setZoom(1);
  };
  const pickView = (v: View) => {
    setView(v);
    setActiveId(null);
    setZoom(1);
  };

  // Keyboard: 1 / 2 / 3 switch flats
  useEffect(() => {
    if (embedded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const i = ["1", "2", "3"].indexOf(e.key);
      if (i > -1) pickFlat(FLATS[i].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [embedded]);

  const Heading = embedded ? "h2" : "h1";
  const mono = "font-sans text-[12.5px] tracking-[0.02em]";

  return (
    <section
      className={`${
        embedded
          ? "bg-transparent px-0 pt-0 pb-0 lg:h-[calc(100dvh-9rem)] lg:min-h-[480px]"
          : "bg-[#F3EEE4] px-4 sm:px-8 pt-28 lg:pt-24 pb-4 lg:min-h-[100dvh]"
      } text-[#0A1628] flex flex-col gap-3 ${className}`}
    >
      {/* Header + flat selector — always visible, never scrolls away */}
      <div className="shrink-0 flex flex-col gap-2">
        <div>
          <p className={`${mono} uppercase text-[#7A5A22]`}>{PROJECT_NAME} · Floor plans</p>
          <Heading className={`font-serif leading-tight ${embedded ? "text-2xl" : "text-3xl lg:text-4xl"}`}>
            Flat {flat.no}
            <span className="text-[#7A5A22] italic font-light"> · {flat.type}</span>
          </Heading>
        </div>

        <div role="tablist" aria-label="Choose a flat" className="grid grid-cols-3 gap-2">
          {FLATS.map((f) => {
            const on = f.id === flatId;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={on}
                onClick={() => pickFlat(f.id)}
                className={`min-w-0 rounded-lg border px-2.5 sm:px-3.5 py-3 lg:py-2 text-left transition-all duration-300 ${
                  on
                    ? "bg-[#0A1628] text-[#F3EEE4] border-[#0A1628] shadow-[0_10px_24px_-12px_rgba(10,22,40,0.55)]"
                    : "bg-[#FBF8F2] text-[#0A1628] border-[#1F3A5F]/30 hover:border-[#B8924A]"
                }`}
              >
                <span className="block font-serif text-lg leading-none">Flat {f.no}</span>
                <span className={`${mono} mt-1.5 block text-[11px] sm:text-[12.5px] leading-snug ${on ? "text-[#D4AF67]" : "text-[#7A5A22]"}`}>
                  {f.type}
                  <span className="block opacity-80">{f.carpet} sq.ft</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main: viewer + room list, side by side on desktop */}
      <div
        className={`min-h-0 flex-1 grid gap-3 ${
          embedded ? "lg:grid-cols-[minmax(0,1fr)_300px]" : "lg:grid-cols-[minmax(0,1fr)_380px]"
        }`}
      >
        {/* VIEWER */}
        <div className="flex min-h-0 flex-col rounded-xl overflow-hidden border border-[#1F3A5F]/15 bg-[#FBF8F2] shadow-[0_20px_50px_-30px_rgba(10,22,40,0.5)]">
          <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F3A5F]/20 p-2">
            <div className="grid grid-cols-3 w-full gap-1 sm:flex sm:w-auto rounded-lg bg-[#0A1628]/[0.05] p-1">
              {(
                [
                  ["plan", "Plan", Ruler],
                  ["3d", "3D", Box],
                  ["floor", "Floor", LayoutGrid],
                ] as const
              ).map(([v, label, Icon]) => (
                <button
                  key={v}
                  onClick={() => pickView(v)}
                  aria-pressed={view === v}
                  className={`flex flex-row items-center justify-center gap-1.5 px-2 sm:px-3 py-2 rounded-md text-center leading-tight ${mono} transition-colors ${
                    view === v
                      ? "bg-[#0A1628] text-[#F3EEE4] font-semibold shadow-sm"
                      : "text-[#0A1628]/75 hover:text-[#7A5A22]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {zoom > 1 && (
                <span className={`${mono} hidden sm:inline-flex items-center gap-1 text-[#7A5A22]`}>
                  <Hand className="w-3.5 h-3.5" /> drag
                </span>
              )}
              <button
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                className="p-2 hover:text-[#7A5A22]"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className={`${mono} w-12 text-center`}>{Math.round(zoom * 100)}%</span>
              <button
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
                className="p-2 hover:text-[#7A5A22]"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button aria-label="Reset zoom" onClick={() => setZoom(1)} className="p-2 hover:text-[#7A5A22]">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Image area: fits the screen at 100%, scrolls only when zoomed */}
          <div
            ref={viewerRef}
            data-lenis-prevent
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className={`relative flex max-lg:h-auto max-lg:[aspect-ratio:var(--stage-r)] overflow-auto bg-[#0A1628] lg:h-auto lg:min-h-0 lg:flex-1 ${
              zoom > 1 ? (grabbing ? "cursor-grabbing" : "cursor-grab") : ""
            }`}
            style={{ containerType: "size", touchAction: zoom > 1 ? "none" : "auto", "--stage-r": ratio } as React.CSSProperties}
          >
            <div
              className="relative m-auto"
              style={{
                width: `calc(min(100cqw, 100cqh * ${ratio}) * ${zoom})`,
                aspectRatio: `${ratio}`,
              }}
            >
              <Image
                key={img.src}
                src={img.src}
                alt={
                  view === "floor"
                    ? "Typical floor plan, flats 101 to 103"
                    : `Flat ${flat.no} ${view === "3d" ? "3D view" : "floor plan with room sizes"}`
                }
                fill
                priority={!embedded}
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-contain select-none pointer-events-none"
                draggable={false}
              />

              {view === "plan" &&
                flat.rooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-label={`${r.name}, ${r.size}`}
                    onPointerEnter={(e) => { if (e.pointerType === "mouse") setActiveId(r.id); }}
                    onPointerLeave={(e) => { if (e.pointerType === "mouse") setActiveId(null); }}
                    onClick={() => showRoom(r.id)}
                    className={`absolute border transition-colors ${
                      activeId === r.id
                        ? "border-[#D4AF67] bg-[#B8924A]/40 ring-2 ring-[#D4AF67]"
                        : "border-transparent hover:border-[#D4AF67]/80 hover:bg-[#B8924A]/25"
                    }`}
                    style={{
                      left: `${r.box[0]}%`,
                      top: `${r.box[1]}%`,
                      width: `${r.box[2]}%`,
                      height: `${r.box[3]}%`,
                    }}
                  />
                ))}

              {view === "floor" &&
                FLATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-label={`Open flat ${f.no}`}
                    onClick={() => {
                      pickFlat(f.id);
                      setView("plan");
                    }}
                    className={`absolute border-2 transition-colors ${
                      f.id === flatId
                        ? "border-[#D4AF67] bg-[#B8924A]/10"
                        : "border-[#D4AF67]/40 hover:bg-[#B8924A]/15"
                    }`}
                    style={{
                      left: `${FLOOR_BOXES[f.id][0]}%`,
                      top: `${FLOOR_BOXES[f.id][1]}%`,
                      width: `${FLOOR_BOXES[f.id][2]}%`,
                      height: `${FLOOR_BOXES[f.id][3]}%`,
                    }}
                  >
                    <span
                      className={`absolute ${
                        f.id === "101" ? "left-2 top-2" : "left-1/2 -translate-x-1/2 -top-3"
                      } whitespace-nowrap rounded-full border border-[#D4AF67]/70 bg-[#0A1628] px-2.5 py-0.5 font-sans text-[10px] sm:text-[11px] font-semibold tracking-wide text-[#D4AF67] shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)]`}
                    >
                      Flat {f.no}
                      <span className="hidden sm:inline"> · {f.type.split(" ·")[0]}</span>
                    </span>
                  </button>
                ))}
            </div>
          </div>

          {/* Status line — shows the size of whatever you point at */}
          <div ref={statusRef} className={`shrink-0 scroll-mb-24 lg:scroll-mb-0 min-h-[52px] flex items-center border-t border-[#1F3A5F]/20 bg-[#FBF8F2] px-3 py-3 ${mono}`}>
            {view === "plan" ? (
              active ? (
                <span className="text-[14px]">
                  <strong className="text-[#7A5A22]">{active.name}</strong>
                  <span className="mx-2 text-[#0A1628]/30">|</span>
                  <span className="font-semibold">{active.size}</span>
                  {active.area ? <span className="text-[#0A1628]/60"> · {active.area} sq.ft</span> : null}
                </span>
              ) : (
                <span className="text-[#0A1628]/65">Point at or tap a room to see its size.</span>
              )
            ) : view === "3d" ? (
              <span className="text-[#0A1628]/65">
                3D model view of Flat {flat.no} (still image, not 360°). Zoom in, then drag to move around.
              </span>
            ) : (
              <span className="text-[#0A1628]/65">Typical floor · 3 flats on each floor. Tap a flat to open it.</span>
            )}
          </div>
        </div>

        {/* ROOM LIST — always next to the picture, so sizes are visible in every view */}
        <aside className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#1F3A5F]/25 bg-[#FBF8F2]">
          <div className="shrink-0 flex items-center justify-between border-b border-[#1F3A5F]/20 px-4 py-2.5 sm:py-3">
            <span className={`${mono} uppercase text-[#7A5A22]`}>Room sizes · Flat {flat.no}</span>
            <Building2 className="w-4 h-4 text-[#7A5A22]" />
          </div>

          <ul data-lenis-prevent className="flex-1 min-h-0 lg:overflow-y-auto">
            {flat.rooms.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") setActiveId(r.id); }}
                  onPointerLeave={(e) => { if (e.pointerType === "mouse") setActiveId(null); }}
                  onClick={() => {
                    if (view !== "plan") setView("plan");
                    showRoom(r.id);
                  }}
                  className={`flex w-full items-center justify-between gap-3 border-b border-[#1F3A5F]/10 px-4 py-1.5 sm:py-2 text-left transition-colors ${
                    activeId === r.id ? "bg-[#B8924A]/25" : "hover:bg-[#B8924A]/10"
                  }`}
                >
                  <span className="text-[13px] sm:text-sm truncate">{r.name}</span>
                  <span className={`${mono} shrink-0 text-right flex items-baseline gap-2 sm:block`}>
                    <span className="font-semibold">{r.size}</span>
                    {r.area ? <span className="sm:block text-[11px] sm:text-[12.5px] text-[#0A1628]/60">{r.area} sq.ft</span> : null}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="shrink-0 border-t border-[#1F3A5F]/20 px-4 py-3">
            <div className={`${mono} flex justify-between`}>
              <span className="text-[#0A1628]/70">Carpet area</span>
              <span className="font-bold text-[#7A5A22]">{flat.carpet} sq.ft</span>
            </div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-2">
              <button
                onClick={() => openEnquiryModal({ project: PROJECT_NAME, mode: "visit" })}
                className="max-sm:hidden flex items-center justify-center gap-2 bg-[#0A1628] px-3 py-2.5 text-sm font-semibold text-[#F3EEE4] hover:bg-[#1F3A5F]"
              >
                <Calendar className="w-4 h-4" /> Book a site visit
              </button>
              <a
                href={`/api/brochure?project=${PROJECT_ID}`}
                className="flex items-center justify-center border border-[#0A1628]/50 px-3 py-2.5 text-sm font-semibold hover:bg-[#0A1628] hover:text-[#F3EEE4]"
              >
                Brochure
              </a>
              <a
                href={getPhoneTel()}
                aria-label="Call"
                className="max-sm:hidden flex items-center justify-center border border-[#B8924A] px-3 py-2.5 hover:bg-[#B8924A]"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
