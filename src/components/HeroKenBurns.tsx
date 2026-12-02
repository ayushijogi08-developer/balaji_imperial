"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Magnetic from "@/components/Magnetic";
import { Project } from "@/lib/types";
import { site } from "@/lib/site";
import { ArrowUpRight, Calendar, ShieldCheck } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryContext";

interface HeroKenBurnsProps {
  project: Project;
  onOpenModal?: (project: Project) => void;
}

/**
 * Premium hero
 * - Phones + desktop: one full-bleed photograph, deep navy cinematic grade,
 *   gold hairline frame, serif headline in ivory/brass, glass stats strip.
 */
export default function HeroKenBurns({ project }: HeroKenBurnsProps) {
  const [mounted, setMounted] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);
  const { openEnquiryModal } = useEnquiry();
  const current = project;

  useEffect(() => {
    setMounted(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (bgRef.current) {
        bgRef.current.style.transform = desktop.matches
          ? `translate3d(0, ${window.scrollY * 0.16}px, 0)`
          : "none";
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const rise = (delay: string) =>
    `transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${delay} ${
      mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
    }`;

  return (
    <section className="relative w-full min-h-[max(100svh,640px)] max-lg:pt-[17.5rem] lg:h-[100svh] flex flex-col justify-end bg-[#0A1628] text-[#F3EEE4] overflow-hidden">
      {/* ───────── Photograph ───────── */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none will-change-transform lg:h-[110%] lg:-top-[5%]"
      >
        <div className="relative w-full h-full animate-ken-burns">
          <Image
            src={current.images[0]}
            alt={current.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "60% 40%" }}
          />
        </div>
      </div>

      {/* ───────── Cinematic grade ───────── */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/80 via-[#0A1628]/50 to-[#0A1628]/95 pointer-events-none lg:bg-gradient-to-r lg:from-[#0A1628]/90 lg:via-[#0A1628]/45 lg:to-[#0A1628]/10" />
      <div className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-[#0A1628] via-[#0A1628]/90 to-transparent pointer-events-none lg:h-2/5 lg:from-[#0A1628]/90 lg:via-transparent" />

      {/* Gold hairline frame */}
      <div className="absolute inset-3 sm:inset-4 lg:inset-6 border border-[#D4AF67]/30 pointer-events-none z-[5]">
        <span className="absolute -top-px -left-px w-6 h-6 lg:w-8 lg:h-8 border-t-2 border-l-2 border-[#D4AF67]" />
        <span className="absolute -top-px -right-px w-6 h-6 lg:w-8 lg:h-8 border-t-2 border-r-2 border-[#D4AF67]" />
        <span className="absolute -bottom-px -left-px w-6 h-6 lg:w-8 lg:h-8 border-b-2 border-l-2 border-[#D4AF67]" />
        <span className="absolute -bottom-px -right-px w-6 h-6 lg:w-8 lg:h-8 border-b-2 border-r-2 border-[#D4AF67]" />
      </div>

      {/* Phone: glass "now launching" chip */}
      <Link
        href={`/projects/${current.id}`}
        aria-label={`View ${current.name}`}
        className={`lg:hidden absolute z-10 left-6 right-6 top-[8.25rem] flex items-center justify-between gap-3 bg-[#0A1628]/45 backdrop-blur-md border border-[#D4AF67]/40 px-4 py-3 ${rise("delay-[600ms]")}`}
      >
        <span className="min-w-0">
          <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#D4AF67]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF67] animate-pulse" />
            Now launching
          </span>
          <span className="block truncate mt-1 font-serif text-[22px] leading-tight">
            {current.name}
          </span>
          <span className="block truncate text-xs text-[#F3EEE4]/75">
            {current.price}
          </span>
        </span>
        <span className="shrink-0 w-9 h-9 rounded-full border border-[#D4AF67]/60 flex items-center justify-center">
          <ArrowUpRight className="w-4 h-4 text-[#D4AF67]" />
        </span>
      </Link>

      {/* Desktop: flagship card */}
      <Link
        href={`/projects/${current.id}`}
        className={`hidden lg:block absolute right-16 bottom-16 z-10 w-[340px] group bg-[#0A1628]/55 backdrop-blur-xl border border-[#D4AF67]/40 p-6 transition-all duration-[900ms] delay-[700ms] hover:border-[#D4AF67] ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        aria-label={`View ${current.name}`}
      >
        <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-[#D4AF67]">
          <span className="w-6 h-px bg-[#D4AF67]" />
          Now launching
        </span>
        <span className="block mt-3 font-serif text-3xl leading-tight">{current.name}</span>
        <span className="block mt-1 text-sm text-[#F3EEE4]/70">{current.location}</span>
        <span className="mt-5 pt-4 border-t border-[#F3EEE4]/15 flex items-end justify-between">
          <span>
            <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#F3EEE4]/55">Starting from</span>
            <span className="block font-serif text-2xl text-[#D4AF67]">{current.price}</span>
          </span>
          <span className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase group-hover:text-[#D4AF67] transition-colors">
            Explore <ArrowUpRight className="w-4 h-4" />
          </span>
        </span>
      </Link>

      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bottom-9 z-10 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-[#F3EEE4]/70 hover:text-[#D4AF67] transition-colors"
      >
        Scroll
        <span className="block w-px h-10 bg-gradient-to-b from-[#D4AF67] to-transparent animate-pulse" />
      </a>

      {/* ───────── Content ───────── */}
      <div className="relative z-10 w-full px-7 pb-9 space-y-5 sm:px-12 lg:max-w-[1500px] lg:mx-auto lg:px-20 lg:pb-24 lg:space-y-6">
        {/* Eyebrow */}
        <div
          className={`flex w-fit items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-semibold text-[#F2D98F] lg:font-normal lg:text-[#D4AF67] max-lg:bg-[#0A1628]/85 max-lg:backdrop-blur-md max-lg:px-3 max-lg:py-2 max-lg:border max-lg:border-[#D4AF67]/50 ${rise("")}`}
        >
          <span className="hidden lg:block w-14 h-px bg-[#D4AF67]" />
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            MahaRERA &middot; {site.officeAddress.city}
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-serif font-normal tracking-[-0.02em] leading-[1.02] text-[#FBF8F2] [text-shadow:0_2px_28px_rgba(10,22,40,0.75)] text-[clamp(40px,12vw,60px)] sm:text-7xl lg:text-[clamp(56px,10vh,112px)]">
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span
              className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mounted ? "translate-y-0" : "translate-y-full"
              }`}
            >
              We don&apos;t
              <br className="lg:hidden" /> build flats.
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span
              className={`block italic font-normal lg:font-light text-[#E6C77F] transition-transform duration-[900ms] delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mounted ? "translate-y-0" : "translate-y-full"
              }`}
            >
              We build legacies.
            </span>
          </span>
        </h1>

        {/* Supporting line */}
        <p className={`text-[15px] leading-relaxed font-normal lg:font-light text-[#F3EEE4] [text-shadow:0_1px_14px_rgba(10,22,40,0.9)] max-w-md sm:text-base lg:text-lg lg:max-w-xl ${rise("delay-300")}`}>
          <span className="lg:hidden">
            Thoughtfully planned 2, 3 &amp; 4 BHK residences in {site.officeAddress.city}.
          </span>
          <span className="hidden lg:inline">
            Well-planned 2, 3 &amp; 4 BHK flats in {site.officeAddress.city}, {site.state}. MahaRERA
            registered, with possession on the date we promise.
          </span>
        </p>

        {/* Actions */}
        <div className={`grid grid-cols-1 gap-3 pt-1 lg:flex lg:flex-wrap lg:items-center lg:gap-4 lg:pt-4 lg:max-w-2xl ${rise("delay-[450ms]")}`}>
          <Magnetic className="w-full lg:w-auto">
            <Link
              href="#projects"
              className="group flex w-full items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#B8924A] to-[#D4AF67] text-[#0A1628] text-[13px] tracking-[0.14em] uppercase font-bold shadow-[0_10px_30px_-8px_rgba(212,175,103,0.55)] lg:w-auto"
              data-cursor="DISCOVER"
            >
              <span>Explore residences</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Magnetic>

          <Magnetic className="w-full lg:w-auto">
            <button
              type="button"
              onClick={() => openEnquiryModal({ project: current.name, mode: "visit" })}
              className="group flex w-full items-center justify-center gap-2 px-6 py-4 bg-[#F3EEE4]/5 backdrop-blur-sm text-[#F3EEE4] border border-[#D4AF67]/60 text-[13px] tracking-[0.14em] uppercase font-semibold hover:bg-[#D4AF67] hover:text-[#0A1628] transition-colors lg:w-auto"
              data-cursor="VISIT"
            >
              <Calendar className="w-4 h-4 text-[#D4AF67] group-hover:text-current" />
              <span>Book a private visit</span>
            </button>
          </Magnetic>
        </div>

        {/* Phone: glass credentials strip */}
        <dl className={`lg:hidden grid grid-cols-3 divide-x divide-[#D4AF67]/25 border-t border-[#D4AF67]/30 pt-5 ${rise("delay-[600ms]")}`}>
          {[
            { v: site.counters.yearsExperience, l: "Years" },
            { v: site.counters.happyFamilies, l: "Families" },
            { v: site.counters.onTimeCompliance, l: "On-time" },
          ].map((s) => (
            <div key={s.l} className="px-2 first:pl-0 text-center first:text-left last:text-right">
              <dt className="font-serif text-[26px] leading-none text-[#D4AF67]">{s.v}</dt>
              <dd className="mt-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F3EEE4]/85">
                {s.l}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
