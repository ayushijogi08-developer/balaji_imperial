"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export default function BeforeAfterSlider({ before, after, beforeLabel = "The plan", afterLabel = "The home", className = "" }: {
  before: string; after: string; beforeLabel?: string; afterLabel?: string; className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);

  const move = (x: number) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={box}
      className={`relative aspect-[16/10] w-full touch-pan-y select-none overflow-hidden border border-[#1F3A5F]/30 ${className}`}
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={after} alt={afterLabel} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0 bg-[#F3EEE4]" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeLabel} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-contain" draggable={false} />
      </div>

      <span className="absolute left-3 top-3 bg-[#F3EEE4]/90 px-2 py-0.5 font-mono text-[13px] uppercase tracking-[0.14em] text-[#7A5A22]">{beforeLabel}</span>
      <span className="absolute right-3 top-3 bg-[#0A1628]/80 px-2 py-0.5 font-mono text-[13px] uppercase tracking-[0.14em] text-[#F3EEE4]">{afterLabel}</span>

      <div className="absolute inset-y-0 w-px bg-[#B8924A]" style={{ left: `${pos}%` }}>
        <div
          role="slider" tabIndex={0} aria-label="Compare plan and finished home"
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
          className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-[#B8924A] bg-[#FAF7F2] font-mono text-xs text-[#7A5A22] shadow-md"
        >
          ⇆
        </div>
      </div>
    </div>
  );
}
