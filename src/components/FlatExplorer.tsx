"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Project, Unit, UnitStatus } from "@/lib/types";
import { useEnquiry } from "@/components/EnquiryContext";
import { getWhatsAppUrl } from "@/lib/site";

const STATUS_STYLE: Record<UnitStatus, string> = {
  Available: "bg-[#FBF8F2] border-[#B8924A] text-[#0A1628]",
  Booked: "bg-[#0A1628]/5 border-[#1F3A5F]/40 text-[#0A1628]/70",
  Sold: "bg-stone-200 border-stone-400 text-stone-500",
};

const formatPrice = (n?: number) =>
  n ? `₹${(n / 10000000).toFixed(2)} Cr` : "On request";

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

  return (
    <div id="availability" className="space-y-4 pt-6 border-t border-[#1F3A5F]/25">
      <div className="space-y-1 pb-2 border-b border-[#1F3A5F]/20">
        <div className="font-mono text-[13px] text-[#7A5A22] tracking-[0.14em] uppercase">AVAILABILITY</div>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-normal">Browse every floor &amp; flat</h2>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["Total flats", counts.total, "text-[#0A1628]"],
          ["Available", counts.Available, "text-[#7A5A22]"],
          ["Booked", counts.Booked, "text-amber-700"],
          ["Sold", counts.Sold, "text-stone-500"],
        ].map(([label, value, color]) => (
          <div key={label as string} className="border border-[#1F3A5F]/25 bg-[#FBF8F2] px-3 py-2">
            <div className="font-mono text-[13px] uppercase tracking-wider text-[#0A1628]/60">{label}</div>
            <div className={`font-serif text-2xl ${color}`}>{value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
        <div className="flex gap-1 p-1 bg-[#FBF8F2] border border-[#1F3A5F]/30">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 uppercase tracking-wider ${typeFilter === t ? "bg-[#B8924A] text-[#0A1628] font-bold" : "text-[#0A1628]/70"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex gap-1 p-1 bg-[#FBF8F2] border border-[#1F3A5F]/30">
          {(["All", "Available", "Booked", "Sold"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 uppercase tracking-wider ${statusFilter === s ? "bg-[#0A1628] text-[#F3EEE4] font-bold" : "text-[#0A1628]/70"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          onClick={() => { setCompareMode((v) => !v); setCompareIds([]); }}
          className={`px-3 py-2 border uppercase tracking-wider ${compareMode ? "bg-[#B8924A] border-[#B8924A] font-bold" : "border-[#1F3A5F]/30"}`}
        >
          {compareMode ? "Comparing: pick 2 flats" : "Compare flats"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Building: floors stacked, top floor first */}
        <div className="lg:col-span-6 border border-[#1F3A5F]/30 bg-[#FBF8F2]/60 max-h-[400px] overflow-y-auto">
          {floors.map(([floor, list]) => (
            <div key={floor} className="flex items-stretch border-b border-[#1F3A5F]/15">
              <div className="w-20 shrink-0 flex items-center justify-center bg-[#0A1628] text-[#F3EEE4] font-mono text-xs">
                Floor {floor}
              </div>
              <div className="flex flex-wrap gap-2 p-2">
                {list.map((u) => {
                  const dim = !matches(u);
                  const active = u.id === selectedId || compareIds.includes(u.id);
                  return (
                    <button
                      key={u.id}
                      onClick={() => onTileClick(u)}
                      aria-label={`Flat ${u.flatNo}, ${u.type}, ${u.status}`}
                      className={`border px-2 py-1 text-left font-mono text-xs leading-tight transition ${STATUS_STYLE[u.status]} ${dim ? "opacity-25" : ""} ${active ? "ring-2 ring-[#B8924A]" : ""}`}
                    >
                      <div className="font-bold">{u.flatNo}</div>
                      <div>{u.type}</div>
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
            <div className="border border-[#1F3A5F]/30 bg-[#FBF8F2] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="font-serif text-2xl">Flat {selected.flatNo} · {selected.type}</div>
                <span className={`border px-2 py-0.5 font-mono text-[13px] uppercase ${STATUS_STYLE[selected.status]}`}>{selected.status}</span>
              </div>
              {selectedPlan && (
                <div className="relative aspect-[4/3] bg-white border border-[#1F3A5F]/20">
                  <Image src={selectedPlan.image} alt={`${selected.flatNo} blueprint`} fill className="object-contain" sizes="(min-width:1024px) 45vw, 100vw" />
                </div>
              )}
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div>Floor: {selected.floor}</div>
                <div>Carpet: {selected.carpetArea}</div>
                <div>Facing: {selected.facing || "—"}</div>
                <div>Price: {formatPrice(selected.price)}</div>
              </div>
              {selected.status === "Available" ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => openEnquiryModal({ project: project.name, mode: "visit" })}
                    className="flex-1 py-3 bg-[#B8924A] text-[#0A1628] font-mono text-xs uppercase tracking-wider font-bold"
                  >
                    Book a visit
                  </button>
                  <a
                    href={getWhatsAppUrl(`Hi, I'm interested in flat ${selected.flatNo} (${selected.type}) in ${project.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 text-center border border-[#0A1628] font-mono text-xs uppercase tracking-wider"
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
