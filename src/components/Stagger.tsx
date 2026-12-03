"use client";
import React from "react";
import { useInView } from "@/lib/useInView";

export default function Stagger({ index = 0, step = 0.1, y = 32, className = "", children }: {
  index?: number; step?: number; y?: number; className?: string; children: React.ReactNode;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.01, "0px 0px 12% 0px");
  const d = Math.min(index, 5) * step; // 0.1s gap, capped
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translate3d(0,0,0)" : `translate3d(0,${y}px,0)`,
        transition: `opacity 0.55s var(--ease-lux) ${d}s, transform 0.55s var(--ease-lux) ${d}s`,
      }}
    >
      {children}
    </div>
  );
}
