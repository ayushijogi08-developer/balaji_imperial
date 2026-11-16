"use client";

import React, { useEffect, useState } from "react";
import { site } from "@/lib/site";

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [phase, setPhase] = useState<"drawing" | "letters" | "opening" | "done">("drawing");
  const [isDrawing, setIsDrawing] = useState(false);
  const [lettersRevealed, setLettersRevealed] = useState(0);

  const brandText = site.companyName.toUpperCase(); // "BALAJI IMPERIAL"

  useEffect(() => {
    // Check prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      onComplete?.();
      return;
    }

    // Start SVG line drawing immediately on mount
    const t0 = setTimeout(() => {
      setIsDrawing(true);
    }, 60);

    // Phase 2: Letter by letter reveal begins after tower outline draws
    const t1 = setTimeout(() => {
      setPhase("letters");
    }, 900);

    // Safety fallback: ensure curtains always open after 3.2s even under extreme throttling
    const safetyTimer = setTimeout(() => {
      setPhase("opening");
      setTimeout(() => {
        setPhase("done");
        onComplete?.();
      }, 700);
    }, 3200);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(safetyTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    if (phase !== "letters") return;

    // Phase 2: Letter by letter reveal
    const interval = setInterval(() => {
      setLettersRevealed((prev) => {
        if (prev >= brandText.length) {
          clearInterval(interval);
          setTimeout(() => {
            setPhase("opening");
            setTimeout(() => {
              setPhase("done");
              onComplete?.();
            }, 850);
          }, 400);
          return prev;
        }
        return prev + 1;
      });
    }, 45);

    return () => clearInterval(interval);
  }, [phase, brandText, onComplete]);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] pointer-events-none select-none transition-opacity duration-700 ${
        phase === "opening" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      {/* Top Half Curtain Curtain wipe upward */}
      <div
        className={`absolute top-0 left-0 right-0 h-1/2 bg-[#060D18] border-b border-[#B8924A]/40 transition-transform duration-900 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          phase === "opening" ? "-translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Bottom Half Curtain Curtain wipe downward */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-[#060D18] border-t border-[#B8924A]/40 transition-transform duration-900 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          phase === "opening" ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Center Preloader Content */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-auto transition-opacity duration-500 z-10 ${
          phase === "opening" ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Architectural Building Outline SVG */}
        <div className="relative w-32 h-32 mb-6">
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full"
            fill="none"
            stroke="#B8924A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Ground datum */}
            <line
              x1="10"
              y1="105"
              x2="110"
              y2="105"
              strokeDasharray="100"
              strokeDashoffset={isDrawing ? "0" : "100"}
              style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
            />
            {/* Tower Main Box */}
            <rect
              x="30"
              y="20"
              width="60"
              height="85"
              strokeDasharray="300"
              strokeDashoffset={isDrawing ? "0" : "300"}
              style={{
                transition: "stroke-dashoffset 1s cubic-bezier(0.65, 0, 0.35, 1) 0.15s",
              }}
            />
            {/* Spire / Crown */}
            <polygon
              points="60,8 45,20 75,20"
              strokeDasharray="100"
              strokeDashoffset={isDrawing ? "0" : "100"}
              style={{
                transition: "stroke-dashoffset 0.7s cubic-bezier(0.65, 0, 0.35, 1) 0.4s",
              }}
            />
            {/* Structural Floor Lines */}
            <line
              x1="30"
              y1="40"
              x2="90"
              y2="40"
              stroke="#1F3A5F"
              strokeWidth="1"
              strokeDasharray="60"
              strokeDashoffset={isDrawing ? "0" : "60"}
              style={{ transition: "stroke-dashoffset 0.5s ease-out 0.5s" }}
            />
            <line
              x1="30"
              y1="60"
              x2="90"
              y2="60"
              stroke="#1F3A5F"
              strokeWidth="1"
              strokeDasharray="60"
              strokeDashoffset={isDrawing ? "0" : "60"}
              style={{ transition: "stroke-dashoffset 0.5s ease-out 0.6s" }}
            />
            <line
              x1="30"
              y1="80"
              x2="90"
              y2="80"
              stroke="#1F3A5F"
              strokeWidth="1"
              strokeDasharray="60"
              strokeDashoffset={isDrawing ? "0" : "60"}
              style={{ transition: "stroke-dashoffset 0.5s ease-out 0.7s" }}
            />
            {/* Vertical Mullions */}
            <line x1="50" y1="20" x2="50" y2="105" stroke="#1F3A5F" strokeWidth="1" opacity={isDrawing ? 0.7 : 0} style={{ transition: "opacity 0.4s 0.8s" }} />
            <line x1="70" y1="20" x2="70" y2="105" stroke="#1F3A5F" strokeWidth="1" opacity={isDrawing ? 0.7 : 0} style={{ transition: "opacity 0.4s 0.8s" }} />
            {/* Dimension marks */}
            <circle cx="60" cy="105" r="2" fill="#B8924A" opacity={isDrawing ? 1 : 0} style={{ transition: "opacity 0.3s 0.9s" }} />
          </svg>
        </div>

        {/* Letters Revealed One by One */}
        <div className="flex items-center space-x-1 sm:space-x-2 font-serif text-2xl sm:text-3xl tracking-[0.25em] text-[#F3EEE4]">
          {brandText.split("").map((char, index) => {
            const isVisible = index < lettersRevealed;
            return (
              <span
                key={index}
                className={`transition-all duration-300 transform ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                } ${char === " " ? "w-2.5" : ""}`}
              >
                {char}
              </span>
            );
          })}
        </div>

        {/* Technical Subtext */}
        <div
          className={`mt-4 font-mono text-[10px] tracking-[0.3em] uppercase text-[#B8924A] transition-opacity duration-500 ${
            phase !== "drawing" ? "opacity-90" : "opacity-0"
          }`}
        >
          {site.descriptor}
        </div>
      </div>
    </div>
  );
}
