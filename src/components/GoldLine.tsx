"use client";
import { useInView } from "@/lib/useInView";

export default function GoldLine({ className = "", delay = 0, width = "w-20 sm:w-28" }: {
  className?: string; delay?: number; width?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.5);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-px origin-left bg-[#B8924A] ${width} ${className}`}
      style={{
        transform: inView ? "scaleX(1)" : "scaleX(0)",
        transition: `transform 0.9s var(--ease-lux) ${delay}s`,
      }}
    />
  );
}
