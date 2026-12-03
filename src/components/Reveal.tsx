"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "p" | "span" | "div";
  direction?: "up" | "down" | "left" | "right";
  threshold?: number;
}

export default function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  className = "",
  as: Component = "div",
  direction = "up",
  threshold = 0,
}: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px 15% 0px",
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  const getTransform = () => {
    if (isVisible) return "translate3d(0, 0, 0)";
    switch (direction) {
      case "up":
        return "translate3d(0, 105%, 0)";
      case "down":
        return "translate3d(0, -105%, 0)";
      case "left":
        return "translate3d(105%, 0, 0)";
      case "right":
        return "translate3d(-105%, 0, 0)";
      default:
        return "translate3d(0, 105%, 0)";
    }
  };

  return (
    <div
      ref={containerRef}
      className="overflow-hidden block pb-[0.16em] -mb-[0.16em]"
      style={{
        display: Component === "span" ? "inline-block" : "block",
      }}
    >
      <Component
        className={className}
        style={{
          transform: getTransform(),
          transitionProperty: "transform, opacity",
          transitionDuration: `${duration}s`,
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          transitionDelay: `${delay}s`,
          opacity: isVisible ? 1 : 0.01,
          willChange: "transform, opacity",
        }}
      >
        {children}
      </Component>
    </div>
  );
}
