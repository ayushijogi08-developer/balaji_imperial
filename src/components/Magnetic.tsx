"use client";
import React, { useEffect, useRef } from "react";

export default function Magnetic({ children, strength = 0.25, max = 16, className = "" }: {
  children: React.ReactNode; strength?: number; max?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ok =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    const clamp = (n: number) => Math.max(-max, Math.min(max, n));
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - (r.left + r.width / 2)) * strength);
      const y = clamp((e.clientY - (r.top + r.height / 2)) * strength);
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    const leave = () => { el.style.transform = "translate3d(0,0,0)"; };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, [strength, max]);
  return (
    <div ref={ref} className={`inline-block ${className}`}
      style={{ transition: "transform 0.7s var(--ease-lux)", willChange: "transform" }}>
      {children}
    </div>
  );
}
