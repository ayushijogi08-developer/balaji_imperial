"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
}

const MIN = 1;
const MAX = 4;
const btn =
  "flex h-10 w-10 items-center justify-center border border-[#F3EEE4]/25 text-[#F3EEE4] transition hover:bg-[#F3EEE4] hover:text-[#0A1628] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#F3EEE4]";

export default function ImageLightbox({ src, alt, onClose }: ImageLightboxProps) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);

  const changeScale = useCallback((next: number) => {
    const s = Math.min(MAX, Math.max(MIN, Number(next.toFixed(2))));
    setScale(s);
    if (s === MIN) setPos({ x: 0, y: 0 });
  }, []);

  // Esc closes ONLY the lightbox (capture phase), +/- zoom, page scroll locked
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "+" || e.key === "=") changeScale(scale + 0.5);
      else if (e.key === "-") changeScale(scale - 0.5);
    };
    window.addEventListener("keydown", onKey, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prev;
    };
  }, [onClose, scale, changeScale]);

  const onPointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (scale === MIN) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!drag.current) return;
    setPos({
      x: drag.current.ox + e.clientX - drag.current.sx,
      y: drag.current.oy + e.clientY - drag.current.sy,
    });
  };
  const endDrag = () => {
    drag.current = null;
  };

  return createPortal(
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={`Zoom: ${alt}`}
      className="fixed inset-0 z-[200] flex flex-col bg-[#050B14]/95 backdrop-blur-sm"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="truncate font-sans text-sm text-[#F3EEE4]/85">{alt}</p>
        <div className="flex items-center gap-2">
          <button type="button" className={btn} aria-label="Zoom out" disabled={scale <= MIN} onClick={() => changeScale(scale - 0.5)}>
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="w-14 text-center font-mono text-xs text-[#F3EEE4]/80">{Math.round(scale * 100)}%</span>
          <button type="button" className={btn} aria-label="Zoom in" disabled={scale >= MAX} onClick={() => changeScale(scale + 0.5)}>
            <ZoomIn className="h-4 w-4" />
          </button>
          <button type="button" className={btn} aria-label="Reset zoom" onClick={() => changeScale(1)}>
            <RotateCcw className="h-4 w-4" />
          </button>
          <button type="button" className={btn} aria-label="Close" onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="relative flex-1 touch-none select-none overflow-hidden"
        onClick={onClose}
        onWheel={(e) => changeScale(scale + (e.deltaY < 0 ? 0.25 : -0.25))}
      >
        <div
          className="flex h-full w-full items-center justify-center p-4 sm:p-8"
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
            transition: drag.current ? "none" : "transform 160ms ease-out",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            draggable={false}
            data-cursor={scale > 1 ? "DRAG" : "ZOOM"}
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={() => changeScale(scale > 1 ? 1 : 2.5)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className="max-h-full max-w-full bg-[#F3EEE4] object-contain shadow-2xl"
          />
        </div>
      </div>

      <p className="px-4 py-2 text-center font-mono text-xs text-[#F3EEE4]/60">
        Scroll or use + / − to zoom · drag to move · double-click to toggle · Esc to close
      </p>
    </div>,
    document.body
  );
}
