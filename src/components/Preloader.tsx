"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import { site } from "@/lib/site";

const INTRO_KEY = "balajiIntroSeen";

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [phase, setPhase] = useState<"drawing" | "letters" | "opening" | "done">("drawing");
  const [isDrawing, setIsDrawing] = useState(false);
  const [lettersRevealed, setLettersRevealed] = useState(0);

  const brandText = site.companyName.toUpperCase(); // "BALAJI IMPERIAL"

  // If the intro already played in this session, hide it before the first paint
  useLayoutEffect(() => {
    if (hasSeenIntro()) {
      setPhase("done");
      onComplete?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Remember that the intro finished
  useEffect(() => {
    if (phase === "done") {
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    }
  }, [phase]);

  useEffect(() => {
    if (hasSeenIntro()) return;

    // Check prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      onComplete?.();
      return;
    }

    // Start SVG line drawing immediately on mount
    const t0 = setTimeout(() => {
      setIsDrawing(true);
    }, 40);

    // Phase 2: Letter by letter reveal begins after tower outline draws
    const t1 = setTimeout(() => {
      setPhase("letters");
    }, 500);

    // Safety fallback: ensure curtains always open within 1.8s
    const safetyTimer = setTimeout(() => {
      setPhase("opening");
      setTimeout(() => {
        setPhase("done");
        onComplete?.();
      }, 500);
    }, 1800);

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
            }, 550);
          }, 200);
          return prev;
        }
        return prev + 1;
      });
    }, 28);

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
        className={`absolute top-0 left-0 right-0 h-1/2 bg-[#FBF8F2] border-b border-[#B8924A]/40 transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          phase === "opening" ? "-translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Bottom Half Curtain Curtain wipe downward */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-[#FBF8F2] border-t border-[#B8924A]/40 transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
            <path
              d="M36 22 V98 M36 22 H62 C76 22 84 30 84 41 C84 52 76 60 62 60 H36 M62 60 C78 60 88 68 88 79 C88 91 78 98 62 98 H36"
              pathLength={1}
              style={{
                strokeDasharray: 1,
                strokeDashoffset: isDrawing ? 0 : 1,
                transition: "stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)",
              }}
            />
          </svg>
        </div>

        {/* Letters Revealed One by One */}
        <div className="flex items-center space-x-1 sm:space-x-2 font-serif text-2xl sm:text-3xl tracking-[0.25em] text-[#0A1628]">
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
          className={`mt-4 font-mono text-[13px] tracking-[0.3em] uppercase text-[#7A5A22] transition-opacity duration-500 ${
            phase !== "drawing" ? "opacity-90" : "opacity-0"
          }`}
        >
          {site.descriptor}
        </div>
      </div>
    </div>
  );
}
