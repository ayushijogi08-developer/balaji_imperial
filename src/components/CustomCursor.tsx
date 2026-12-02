"use client";

import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Check if device supports fine hover and prefers motion
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!mediaQuery.matches || reducedMotion) {
      setIsTouchDevice(true);
      return;
    }
    setIsTouchDevice(false);
    document.body.classList.add("custom-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let trailX = -100;
    let trailY = -100;
    let rafId: number;

    const updateTarget = (target: HTMLElement | null) => {
      if (!target) {
        setIsHovered(false);
        setCursorText("");
        return;
      }
      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute("data-cursor") || "VIEW");
        setIsHovered(true);
        return;
      }
      const interactive = target.closest("button, a, input, select, [role='button']");
      setIsHovered(!!interactive);
      setCursorText("");
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setPosition({ x: mouseX, y: mouseY });
      if (!isVisible) setIsVisible(true);
      updateTarget(e.target as HTMLElement | null);
    };

    // The page scrolls under a still mouse, so re-check what is under the pointer
    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf || mouseX < 0) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateTarget(document.elementFromPoint(mouseX, mouseY) as HTMLElement | null);
      });
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const animateTrail = () => {
      // Lerp trailing cursor for buttery smooth fluid feel
      trailX += (mouseX - trailX) * 0.18;
      trailY += (mouseY - trailY) * 0.18;
      setTrailingPos({ x: trailX, y: trailY });
      rafId = requestAnimationFrame(animateTrail);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  const hasText = cursorText.length > 0;

  return (
    <>
      {/* Precision Core Dot */}
      <div
        className="pointer-events-none fixed z-[9999] top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          opacity: isVisible ? (hasText ? 0 : 1) : 0,
        }}
      >
        <div
          className={`rounded-full bg-[#B8924A] transition-all duration-200 ${
            isHovered ? "w-2 h-2 opacity-80" : "w-1.5 h-1.5"
          }`}
        />
      </div>

      {/* Fluid Trailing Aura & View Badge */}
      <div
        className="pointer-events-none fixed z-[9998] top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)`,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-300 ${
            hasText
              ? "w-20 h-20 bg-[#F3EEE4]/90 border border-[#B8924A] backdrop-blur-sm shadow-[0_0_24px_rgba(184,146,74,0.3)] scale-100"
              : isHovered
              ? "w-12 h-12 border border-[#B8924A]/70 bg-[#B8924A]/10 scale-100"
              : "w-8 h-8 border border-[#B8924A]/30 scale-75 opacity-60"
          }`}
        >
          {hasText && (
            <span className="font-mono text-[13px] tracking-[0.2em] font-semibold text-[#7A5A22] uppercase select-none">
              {cursorText}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
