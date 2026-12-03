"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Project, Unit, UnitStatus } from "@/lib/types";
import { useEnquiry } from "@/components/EnquiryContext";
import { getWhatsAppUrl } from "@/lib/site";

const STATUS_STYLE: Record<UnitStatus, string> = {
  Available: "bg-white border-[#0A1628]/15 text-[#0A1628] hover:border-[#B8924A]",
  Booked: "bg-stone-200 border-stone-300 text-stone-500",
  Sold: "bg-stone-200 border-stone-300 text-stone-500",
};

const formatPrice = (n?: number) =>
  n ? (n >= 10000000 ? `₹${(n / 10000000).toFixed(2)} Cr` : `₹${Math.round(n / 100000)} Lakhs`) : "On request";

export default function FlatExplorer({ project, units }: { project: Project; units: Unit[] }) {
  const { openEnquiryModal } = useEnquiry();
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"All" | UnitStatus>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareMode, setCompareMode] = useState(false);

  const counts = useMemo(
    () => ({
      total: units.length,
      Available: units.filter((u) => u.status === "Available").length,
      Booked: units.filter((u) => u.status === "Booked").length,
      Sold: units.filter((u) => u.status === "Sold").length,
    }),
    [units]
  );

  const types = useMemo(() => ["All", ...Array.from(new Set(units.map((u) => u.type)))], [units]);

  const floors = useMemo(() => {
    const map = new Map<number, Unit[]>();
    units.forEach((u) => map.set(u.floor, [...(map.get(u.floor) || []), u]));
    return Array.from(map.entries())
      .sort((a, b) => b[0] - a[0]) // top floor first
      .map(([floor, list]) => [floor, list.sort((a, b) => a.flatNo.localeCompare(b.flatNo))] as const);
  }, [units]);

  const planOf = (u?: Unit) => project.floorPlan.find((p) => p.id === u?.planId);
  const selected = units.find((u) => u.id === selectedId);
  const selectedPlan = planOf(selected);
  const compareUnits = compareIds.map((id) => units.find((u) => u.id === id)).filter(Boolean) as Unit[];

  const matches = (u: Unit) =>
    (typeFilter === "All" || u.type === typeFilter) && (statusFilter === "All" || u.status === statusFilter);

  const onTileClick = (u: Unit) => {
    if (compareMode) {
      setCompareIds((prev) =>
        prev.includes(u.id) ? prev.filter((x) => x !== u.id) : [...prev, u.id].slice(-2)
      );
    } else {
      setSelectedId(u.id);
    }
  };

  if (units.length === 0) return null;
  const matchCount = units.filter(matches).length;

  return (
    <div id="availability" className="space-y-3 sm:space-y-4 pt-5 sm:pt-6 border-t border-[#1F3A5F]/25">
      <div className="space-y-1 pb-2 border-b border-[#1F3A5F]/20">
        <div className="font-mono text-[13px] text-[#7A5A22] tracking-[0.14em] uppercase">AVAILABILITY</div>
        <h2 className="font-serif text-[22px] sm:text-3xl text-[#0A1628] font-normal">Browse every floor &amp; flat</h2>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 divide-x divide-[#0A1628]/10 rounded-xl border border-[#0A1628]/10 bg-[#FBF8F2] py-3 text-center shadow-[0_10px_30px_-20px_rgba(10,22,40,0.35)]">
        {[
          ["Total", counts.total, "text-[#0A1628]"],
          ["Available", counts.Available, "text-[#7A5A22]"],
          ["Booked", counts.Booked, "text-amber-700"],
          ["Sold", counts.Sold, "text-stone-500"],
        ].map(([label, value, color]) => (
          <div key={label as string}>
            <div className={`font-serif text-2xl leading-none ${color}`}>{value}</div>
            <div className="mt-1.5 font-sans text-[9.5px] uppercase tracking-[0.14em] text-[#0A1628]/55">{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="space-y-3 font-sans text-xs">
        <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`shrink-0 min-h-[40px] rounded-full border px-4 py-2 tracking-wide transition-colors ${
                typeFilter === t
                  ? "border-[#0A1628] bg-[#0A1628] text-[#F3EEE4]"
                  : "border-[#0A1628]/20 text-[#0A1628]/70 hover:border-[#B8924A]"
              }`}
            >
              {t}
            </button>
          ))}
          <button
            onClick={() => { setCompareMode((v) => !v); setCompareIds([]); setSelectedId(null); }}
            className={`ml-auto shrink-0 min-h-[40px] rounded-full border px-4 py-2 tracking-wide transition-colors ${
              compareMode
                ? "border-[#B8924A] bg-[#B8924A] font-semibold text-[#0A1628]"
                : "border-[#B8924A]/60 text-[#7A5A22]"
            }`}
          >
            {compareMode ? "Pick 2 flats" : "Compare"}
          </button>
        </div>
        <div className="flex items-stretch gap-1 border-b border-[#0A1628]/10">
          {(["All", "Available", "Booked", "Sold"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`relative min-h-[40px] flex-1 sm:flex-none px-3 sm:px-4 tracking-wide transition-colors ${
                statusFilter === s
                  ? "font-semibold text-[#0A1628] after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-[#B8924A]"
                  : "text-[#0A1628]/55"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <ul aria-label="Legend" className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-xs text-[#0A1628]/70">
        <li className="flex items-center gap-2">
          <span className="h-4 w-4 rounded border border-[#0A1628]/15 bg-white" aria-hidden />
          White = available
        </li>
        <li className="flex items-center gap-2">
          <span className="h-4 w-4 rounded border border-stone-300 bg-stone-200" aria-hidden />
          Grey = booked / sold
        </li>
      </ul>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        {matchCount === 0 && (
          <p className="lg:col-span-12 rounded-xl border border-[#0A1628]/10 bg-[#FBF8F2] px-4 py-3 text-center font-sans text-sm text-[#0A1628]/70">
            No {statusFilter === "All" ? "" : `${statusFilter.toLowerCase()} `}flats{typeFilter === "All" ? "" : ` in ${typeFilter}`} right now. Tap “All” to see every flat.
          </p>
        )}
        {/* Building: floors stacked, top floor first */}
        <div
          data-lenis-prevent
          className={`lg:col-span-6 overflow-hidden rounded-xl border border-[#0A1628]/10 bg-[#FBF8F2] lg:max-h-[400px] lg:overflow-y-auto ${
            floors.length > 8 ? "max-h-[360px] overflow-y-auto" : ""
          }`}
        >
          {floors.map(([floor, list]) => (
            <div key={floor} className="flex items-center gap-3 border-b border-[#0A1628]/10 px-3 py-2 last:border-b-0">
              <div className="w-9 shrink-0 text-center">
                <div className="font-serif text-xl leading-none text-[#7A5A22]">{floor}</div>
                <div className="mt-0.5 font-sans text-[8.5px] uppercase tracking-[0.14em] text-[#0A1628]/45">Floor</div>
              </div>
              <div className="grid flex-1 grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                {list.map((u) => {
                  const dim = !matches(u);
                  const active = compareMode ? compareIds.includes(u.id) : u.id === selectedId;
                  return (
                    <button
                      key={u.id}
                      onClick={() => onTileClick(u)}
                      aria-label={`Flat ${u.flatNo}, ${u.type}, ${u.status}`}
                      className={`min-h-[44px] rounded-lg border px-1 py-2 text-center font-sans text-[11px] leading-tight transition sm:px-3 ${
                        active
                          ? "border-[#0A1628] bg-[#0A1628] text-[#F3EEE4] shadow-[0_8px_18px_-8px_rgba(10,22,40,0.6)]"
                          : STATUS_STYLE[u.status]
                      } ${dim ? "opacity-40" : ""}`}
                    >
                      <div className="font-semibold">{u.flatNo}</div>
                      <div className={active ? "text-[#D4AF67]" : "opacity-70"}>{u.type}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Details / compare */}
        <div className="lg:col-span-6 space-y-4">
          {compareMode ? (
            compareUnits.length === 0 ? (
              <p className="font-mono text-xs text-[#0A1628]/60">Tap two flats in the building to compare their blueprints.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {compareUnits.map((u) => {
                  const plan = planOf(u);
                  return (
                    <div key={u.id} className="border border-[#1F3A5F]/30 bg-[#FBF8F2] p-3 space-y-2">
                      <div className="font-serif text-lg">Flat {u.flatNo} · {u.type}</div>
                      {plan && (
                        <div className="relative aspect-[4/3] bg-white">
                          <Image src={plan.image} alt={`${u.flatNo} blueprint`} fill className="object-contain" sizes="300px" />
                        </div>
                      )}
                      <div className="font-mono text-[13px] space-y-0.5">
                        <div>Carpet: {u.carpetArea}</div>
                        <div>Facing: {u.facing || "—"}</div>
                        <div>Price: {formatPrice(u.price)}</div>
                        <div>Status: {u.status}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : selected ? (
            <div className="rounded-xl border border-[#0A1628]/10 bg-[#FBF8F2] p-4 space-y-3 shadow-[0_18px_40px_-26px_rgba(10,22,40,0.45)]">
              <div className="flex items-center justify-between">
                <div className="font-serif text-2xl">Flat {selected.flatNo} · {selected.type}</div>
                <span className={`rounded-full border px-3 py-1 font-sans text-[11px] tracking-wide uppercase ${STATUS_STYLE[selected.status]}`}>{selected.status}</span>
              </div>
              {selectedPlan && (
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0A1628]">
                  <Image src={selectedPlan.image} alt={`${selected.flatNo} blueprint`} fill className="object-contain" sizes="(min-width:1024px) 45vw, 100vw" />
                </div>
              )}
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-sans text-[13px] text-[#0A1628]/80">
                <div>Floor: {selected.floor}</div>
                <div>Carpet: {selected.carpetArea}</div>
                <div>Facing: {selected.facing || "—"}</div>
                <div>Price: {formatPrice(selected.price)}</div>
              </div>
              {selected.status === "Available" ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => openEnquiryModal({ project: project.name, mode: "visit" })}
                    className="flex-1 min-h-[44px] rounded-full py-3 bg-[#B8924A] text-[#0A1628] font-sans text-xs uppercase tracking-[0.14em] font-semibold"
                  >
                    Book a visit
                  </button>
                  <a
                    href={getWhatsAppUrl(`Hi, I'm interested in flat ${selected.flatNo} (${selected.type}) in ${project.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-h-[44px] rounded-full py-3 text-center border border-[#0A1628] font-sans text-xs uppercase tracking-[0.14em]"
                  >
                    WhatsApp
                  </a>
                </div>
              ) : (
                <p className="font-mono text-xs text-[#0A1628]/60">This flat is {selected.status.toLowerCase()}. Filter by “Available” to see open flats.</p>
              )}
            </div>
          ) : (
            <p className="font-mono text-xs text-[#0A1628]/60">Select a flat in the building to see its own blueprint, area and price.</p>
          )}
        </div>
      </div>
    </div>
  );
}
