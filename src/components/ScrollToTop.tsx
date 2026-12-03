"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

type LenisLike = { scrollTo: (y: number, o?: { immediate?: boolean; force?: boolean }) => void };

export default function ScrollToTop() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    const toTop = () => {
      const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    toTop();
    const raf = requestAnimationFrame(toTop);
    const t1 = window.setTimeout(toTop, 120);
    const t2 = window.setTimeout(toTop, 400);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return null;
}
