"use client";

import React, { useEffect } from "react";

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Respect reduced-motion preferences
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let lenisInstance: { raf: (time: number) => void; destroy: () => void } | null = null;
    let animId: number | null = null;
    let isMounted = true;

    import("lenis").then(({ default: Lenis }) => {
      if (!isMounted) return;

      const lenis = new Lenis({
        duration: 1.25,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5,
      });

      lenisInstance = lenis;

      function raf(time: number) {
        lenis.raf(time);
        animId = requestAnimationFrame(raf);
      }

      animId = requestAnimationFrame(raf);

      // Provide global access for scroll-to triggers
      (window as unknown as { lenis: unknown }).lenis = lenis;
    });

    return () => {
      isMounted = false;
      if (animId !== null) {
        cancelAnimationFrame(animId);
      }
      if (lenisInstance) {
        lenisInstance.destroy();
      }
      delete (window as unknown as { lenis?: unknown }).lenis;
    };
  }, []);

  return <>{children}</>;
}
