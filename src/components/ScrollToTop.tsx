"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type LenisLike = {
  resize?: () => void;
  scrollTo: (y: number, o?: { immediate?: boolean; force?: boolean }) => void;
  scroll?: number;
};

const KEY = (path: string) => `scrollpos:${path}`;
const PREV_KEY = "nav:prev";
const currentPath = () => window.location.pathname + window.location.search;

export function didComeFromProjects(): boolean {
  try {
    return sessionStorage.getItem(PREV_KEY) === "/projects";
  } catch {
    return false;
  }
}

export function isRestoringNavigation(): boolean {
  return Boolean((window as unknown as { __navIsPop?: boolean }).__navIsPop);
}

const jumpTo = (y: number) => {
  const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
  lenis?.resize?.();
  lenis?.scrollTo(y, { immediate: true, force: true });
  window.scrollTo(0, y);
};

/**
 * - Opening a link (new page): start at the top. Lenis can otherwise bring back the old offset.
 * - Back / Forward button: return to exactly where you were on that page.
 * Links that carry a #hash are left alone.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const shownPath = useRef<string>("");
  const isPop = useRef(false);

  // We handle restoring ourselves so the browser and Lenis don't fight over it
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    shownPath.current = currentPath();

    const save = () => {
      try {
        sessionStorage.setItem(KEY(shownPath.current), String(Math.round(window.scrollY)));
      } catch { }
    };
    // Remember where we were just before leaving this page (link click, or Back/Forward)
    const onClick = () => save();
    const onPop = () => {
      save(); // window.scrollY is still the old page's position here
      isPop.current = true;
      (window as unknown as { __navIsPop?: boolean }).__navIsPop = true;
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    window.addEventListener("pagehide", save);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pagehide", save);
    };
  }, []);

  useEffect(() => {
    const key = currentPath();
    const prev = shownPath.current;
    const cancelFns: Array<() => void> = [];
    const wasPop = isPop.current;
    isPop.current = false;
    delete (window as unknown as { __navIsPop?: boolean }).__navIsPop;
    shownPath.current = key;

    if (prev && prev !== key) {
      try {
        sessionStorage.setItem(PREV_KEY, prev);
      } catch { }
    }

    if (window.location.hash) return;

    let target = 0;
    if (wasPop) {
      try {
        target = Number(sessionStorage.getItem(KEY(key))) || 0;
      } catch { }
    }

    let userMoved = false;
    const stop = () => (userMoved = true);
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchmove", stop, { passive: true, once: true });
    window.addEventListener("pointerdown", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });
    window.addEventListener("nav-jump-lock", stop, { once: true });
    cancelFns.push(() => {
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("nav-jump-lock", stop);
    });

    // Try again a few times: the page may still be loading images / growing in height
    const attempt = () => {
      if (userMoved) return;
      const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
      const lenisOutOfSync =
        lenis?.scroll !== undefined && Math.abs(lenis.scroll - target) > 2;
      if (Math.abs(window.scrollY - target) > 2 || lenisOutOfSync) {
        jumpTo(target);
      }
    };
    attempt();
    const raf = requestAnimationFrame(attempt);
    const timers = [60, 150, 300, 600, 1000, 1500].map((ms) => window.setTimeout(attempt, ms));
    cancelFns.push(() => {
      cancelAnimationFrame(raf);
      timers.forEach(window.clearTimeout);
    });

    return () => cancelFns.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
