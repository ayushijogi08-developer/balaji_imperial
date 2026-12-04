"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Image as ImageIcon, LayoutGrid, MapPin, Sparkles, Info } from "lucide-react";
import BackToProjectsLink from "@/components/BackToProjectsLink";

const TABS = [
  { id: "overview", label: "Overview", Icon: Info },
  { id: "floor-plans", label: "Floor plans", Icon: LayoutGrid },
  { id: "location", label: "Location", Icon: MapPin },
  { id: "amenities", label: "Amenities", Icon: Sparkles },
  { id: "photos", label: "Photos", Icon: ImageIcon },
];

const LANDING_GAP = 12;

type LenisLike = {
  scrollTo: (
    target: HTMLElement | number,
    options?: {
      offset?: number;
      duration?: number;
      immediate?: boolean;
      force?: boolean;
      onComplete?: () => void;
    }
  ) => void;
};

/**
 * Sticky tab bar for a project page.
 * - sits directly under the site menu (or at safe-area top when header hides)
 * - shares `--sticky-offset` as the single source of truth with section scroll margins
 * - highlights the active section and centers the tab horizontally without scrolling the page
 */
export default function ProjectJumpBar() {
  const navRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const safeTopRef = useRef(0);
  const ioOffsetRef = useRef(56);
  const jumpLockRef = useRef(false);
  const jumpTokenRef = useRef(0);
  const cleanupJumpRef = useRef<(() => void) | null>(null);

  const [ioOffset, setIoOffset] = useState(56);
  const [active, setActive] = useState("overview");

  const syncStickyMetrics = useCallback((forceHiddenHeader = false) => {
    const header = document.querySelector("header");
    const nav = navRef.current;
    if (!nav) return 56;

    const safeTop = safeTopRef.current;
    const headerBottom = header
      ? Math.max(0, Math.round(header.getBoundingClientRect().bottom) - 1)
      : 0;

    const visualTop = Math.max(safeTop, headerBottom);
    nav.style.top = `${visualTop}px`;

    const isLocked =
      forceHiddenHeader || document.documentElement.dataset.jumpLock === "1";
    const effectiveTop = isLocked ? safeTop : visualTop;
    const navHeight = Math.round(nav.getBoundingClientRect().height) || 44;
    const stickyOffset = effectiveTop + navHeight;

    document.documentElement.style.setProperty("--sticky-offset", `${stickyOffset}px`);

    if (!jumpLockRef.current && Math.abs(stickyOffset - ioOffsetRef.current) >= 4) {
      ioOffsetRef.current = stickyOffset;
      setIoOffset(stickyOffset);
    }

    return stickyOffset;
  }, []);

  // Measure safe-area-inset-top and keep `--sticky-offset` + `nav.style.top` synced
  useEffect(() => {
    const measureSafeTop = () => {
      const probe = document.createElement("div");
      probe.style.cssText =
        "position:fixed;top:env(safe-area-inset-top,0px);left:0;width:0;height:0;pointer-events:none;visibility:hidden";
      document.body.appendChild(probe);
      safeTopRef.current = Math.round(probe.getBoundingClientRect().top);
      probe.remove();
    };

    measureSafeTop();
    syncStickyMetrics();

    const header = document.querySelector("header");
    const nav = navRef.current;

    const ro = new ResizeObserver(() => {
      syncStickyMetrics();
    });
    if (header) ro.observe(header);
    if (nav) ro.observe(nav);

    // Track Navbar's 500ms slide transform frame-by-frame so there is never a gap or overlap
    let animRaf = 0;
    let animStopAt = 0;
    const trackHeaderTransition = () => {
      if (animRaf) cancelAnimationFrame(animRaf);
      animStopAt = performance.now() + 580;
      const tick = (now: number) => {
        syncStickyMetrics();
        if (now < animStopAt) {
          animRaf = requestAnimationFrame(tick);
        } else {
          animRaf = 0;
        }
      };
      animRaf = requestAnimationFrame(tick);
    };

    const mo = header
      ? new MutationObserver(() => {
          trackHeaderTransition();
        })
      : null;
    if (header && mo) {
      mo.observe(header, { attributes: true, attributeFilter: ["class"] });
    }

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        syncStickyMetrics();
        if (
          !jumpLockRef.current &&
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
        ) {
          setActive(TABS[TABS.length - 1].id);
        }
      });
    };

    const onResize = () => {
      measureSafeTop();
      syncStickyMetrics();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      ro.disconnect();
      mo?.disconnect();
      if (animRaf) cancelAnimationFrame(animRaf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      delete document.documentElement.dataset.jumpLock;
    };
  }, [syncStickyMetrics]);

  // Highlight the section currently on screen using `--sticky-offset`-derived rootMargin
  useEffect(() => {
    const els = TABS.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const intersecting = new Set<string>();

    const pickActive = () => {
      if (jumpLockRef.current) return;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive(TABS[TABS.length - 1].id);
        return;
      }
      const firstVisible = TABS.find((t) => intersecting.has(t.id));
      if (firstVisible) {
        setActive(firstVisible.id);
        return;
      }
      let fallback = TABS[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= ioOffset + LANDING_GAP + 16) {
          fallback = el.id;
        }
      }
      setActive(fallback);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }
        pickActive();
      },
      { rootMargin: `-${ioOffset + LANDING_GAP}px 0px -60% 0px`, threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ioOffset]);

  // Center the active tab horizontally inside the tab bar without scrolling the page vertically
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const activeLink = scroller.querySelector<HTMLElement>('a[aria-current="true"]');
    if (!activeLink) return;
    const targetLeft =
      activeLink.offsetLeft - scroller.clientWidth / 2 + activeLink.offsetWidth / 2;
    const clamped = Math.max(0, Math.min(targetLeft, scroller.scrollWidth - scroller.clientWidth));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ left: clamped, behavior: reduced ? "auto" : "smooth" });
  }, [active]);

  const go = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();

    cleanupJumpRef.current?.();
    const token = ++jumpTokenRef.current;

    const header = document.querySelector("header");
    const headerVisibleBeforeClick = header
      ? header.getBoundingClientRect().bottom > 1
      : false;

    setActive(id);
    jumpLockRef.current = true;
    document.documentElement.dataset.jumpLock = "1";
    window.dispatchEvent(new CustomEvent("nav-jump-lock", { detail: true }));

    syncStickyMetrics(true);
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--sticky-offset");
    const parsed = parseFloat(raw);
    const offset = Number.isFinite(parsed) && parsed > 0 ? parsed : 56;

    const releaseLock = () => {
      if (jumpTokenRef.current !== token) return;
      jumpLockRef.current = false;
      delete document.documentElement.dataset.jumpLock;
      window.dispatchEvent(new CustomEvent("nav-jump-lock", { detail: false }));
      const finalOffset = syncStickyMetrics(false);
      if (Math.abs(finalOffset - ioOffsetRef.current) >= 4) {
        ioOffsetRef.current = finalOffset;
        setIoOffset(finalOffset);
      }
      cleanupJumpRef.current = null;
    };

    const currentDelta = el.getBoundingClientRect().top - (offset + LANDING_GAP);
    if (!headerVisibleBeforeClick && Math.abs(currentDelta) <= 2) {
      releaseLock();
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis;

    let correctionTimer: number | null = null;
    let safetyTimer: number | null = null;
    let scrollIdleTimer: number | null = null;
    let scrollListenerActive = false;

    const clearTimers = () => {
      if (correctionTimer !== null) {
        window.clearTimeout(correctionTimer);
        correctionTimer = null;
      }
      if (safetyTimer !== null) {
        window.clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      if (scrollIdleTimer !== null) {
        window.clearTimeout(scrollIdleTimer);
        scrollIdleTimer = null;
      }
      if (scrollListenerActive) {
        window.removeEventListener("scroll", onNativeScroll);
        scrollListenerActive = false;
      }
    };

    cleanupJumpRef.current = clearTimers;

    const verifyAndCorrect = (attempt: number) => {
      if (jumpTokenRef.current !== token) return;
      if (safetyTimer !== null) {
        window.clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      const latestOffset = syncStickyMetrics(true);
      const delta = el.getBoundingClientRect().top - (latestOffset + LANDING_GAP);
      if (Math.abs(delta) > 2 && attempt < 2) {
        if (lenis && !reduced) {
          lenis.scrollTo(window.scrollY + delta, { immediate: true });
        } else {
          window.scrollBy({ top: delta, behavior: "auto" });
        }
        correctionTimer = window.setTimeout(() => verifyAndCorrect(attempt + 1), 150);
      } else {
        clearTimers();
        releaseLock();
      }
    };

    function onNativeScroll() {
      if (jumpTokenRef.current !== token) return;
      if (scrollIdleTimer !== null) window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        if (scrollListenerActive) {
          window.removeEventListener("scroll", onNativeScroll);
          scrollListenerActive = false;
        }
        verifyAndCorrect(0);
      }, 150);
    }

    if (lenis && !reduced) {
      const startY = window.scrollY;
      const t0 = performance.now();
      const DURATION = 850;
      const ease = (t: number) => 1 - Math.pow(1 - t, 4); // easeOutQuart
      let cancelled = false;
      const cancel = () => {
        cancelled = true;
      };
      // if the user grabs the page mid-glide, stop immediately
      window.addEventListener("wheel", cancel, { passive: true, once: true });
      window.addEventListener("touchstart", cancel, { passive: true, once: true });

      const removeCancelListeners = () => {
        window.removeEventListener("wheel", cancel);
        window.removeEventListener("touchstart", cancel);
      };

      const step = (now: number) => {
        if (jumpTokenRef.current !== token) {
          removeCancelListeners();
          return;
        }
        if (cancelled) {
          removeCancelListeners();
          clearTimers();
          releaseLock();
          return;
        }
        const p = Math.min(1, (now - t0) / DURATION);
        // re-measure the target on EVERY frame so layout shifts never leave us short
        const targetY =
          el.getBoundingClientRect().top + window.scrollY - (offset + LANDING_GAP);
        const y = startY + (targetY - startY) * ease(p);
        lenis.scrollTo(y, { immediate: true, force: true });
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          removeCancelListeners();
          verifyAndCorrect(0); // now a no-op: delta is already about 0
        }
      };
      requestAnimationFrame(step);
    } else {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      if (reduced) {
        requestAnimationFrame(() => verifyAndCorrect(0));
      } else {
        scrollListenerActive = true;
        window.addEventListener("scroll", onNativeScroll, { passive: true });
        onNativeScroll();
        safetyTimer = window.setTimeout(() => {
          if (jumpTokenRef.current === token) verifyAndCorrect(0);
        }, 1200);
      }
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Sections of this project"
      style={{ top: 64 }}
      className="sticky z-30 bg-[#F3EEE4] border-b border-[#B8924A]/40 shadow-[0_6px_14px_-8px_rgba(10,22,40,0.35)]"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 py-0">
          {/* Always-visible way back to the full project list */}
          <BackToProjectsLink
            className="shrink-0 inline-flex min-h-[44px] items-center gap-1.5 pr-3 border-r border-[#0A1628]/15 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0A1628] hover:text-[#7A5A22] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#7A5A22]" />
            <span className="sm:hidden">Projects</span>
            <span className="hidden sm:inline">All projects</span>
          </BackToProjectsLink>
          <div
            ref={scrollerRef}
            className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pr-8"
          >
            {TABS.map(({ id, label, Icon }) => {
              const on = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={go(id)}
                  aria-current={on ? "true" : undefined}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-3 border-b-2 font-sans text-[11px] tracking-[0.14em] uppercase transition-colors ${
                    on
                      ? "text-[#0A1628] font-semibold border-[#B8924A]"
                      : "text-[#0A1628]/60 border-transparent hover:text-[#7A5A22]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#7A5A22]" />
                  {label}
                </a>
              );
            })}
          </div>
        </div>
        {/* fade on the right so phones can see the row scrolls */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-[#F3EEE4] to-transparent md:hidden" />
      </div>
    </nav>
  );
}
