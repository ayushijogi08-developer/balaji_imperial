"use client";
import React from "react";
import { useInView } from "@/lib/useInView";

export default function ImageReveal({ className = "absolute inset-0", delay = 0, children }: {
  className?: string; delay?: number; children: React.ReactNode;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0, "0px 0px 15% 0px");
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: inView ? "scale(1)" : "scale(1.1)",
        transition: `transform 0.9s var(--ease-lux) ${delay}s`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
