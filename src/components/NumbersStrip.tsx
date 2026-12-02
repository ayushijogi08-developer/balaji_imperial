"use client";

import React, { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

export default function NumbersStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Parse numeric values from site.counters strings
  const targetYears = parseInt(site.counters.yearsExperience) || 20;
  const targetProjects = parseInt(site.counters.deliveredLandmarks) || 25;
  const targetFamilies = parseInt(site.counters.happyFamilies.replace(/[^0-9]/g, "")) || 1200;
  const targetSqFt = parseFloat(site.counters.sqFtConstructed) || 3.5;
  const targetCompliance = parseInt(site.counters.onTimeCompliance) || 100;

  const [countYears, setCountYears] = useState(0);
  const [countProjects, setCountProjects] = useState(0);
  const [countFamilies, setCountFamilies] = useState(0);
  const [countSqFt, setCountSqFt] = useState(0);
  const [countCompliance, setCountCompliance] = useState(0);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCountYears(targetYears);
      setCountProjects(targetProjects);
      setCountFamilies(targetFamilies);
      setCountSqFt(targetSqFt);
      setCountCompliance(targetCompliance);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);

            setCountYears(Math.floor(ease * targetYears));
            setCountProjects(Math.floor(ease * targetProjects));
            setCountFamilies(Math.floor(ease * targetFamilies));
            setCountSqFt(Number((ease * targetSqFt).toFixed(1)));
            setCountCompliance(Math.floor(ease * targetCompliance));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCountYears(targetYears);
              setCountProjects(targetProjects);
              setCountFamilies(targetFamilies);
              setCountSqFt(targetSqFt);
              setCountCompliance(targetCompliance);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(node);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated, targetYears, targetProjects, targetFamilies, targetSqFt, targetCompliance]);

  return (
    <section
      id="numbers"
      ref={containerRef}
      className="relative bg-[#EAE2D3] text-[#0A1628] py-5 lg:py-14 border-y border-[#0A1628]/10 "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Blueprint Dimension Axis */}
        <div className="hidden items-center justify-between pb-4 mb-8 sm:mb-12 border-b border-[#0A1628]/10 font-mono text-xs text-[#7A5A22] tracking-[0.14em] uppercase">
          <span>STRUCTURAL TRACK RECORD // {site.companyName.toUpperCase()}</span>
          <span className="text-[#0A1628]/60">EST. {site.establishedYear} • {site.state.toUpperCase()}</span>
        </div>

        {/* 4 Numbers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#0A1628]/10 md:gap-8 md:bg-transparent md:divide-x md:divide-[#0A1628]/10 text-center">
          {/* 1. Years of Experience */}
          <div className="px-2 py-4 sm:p-6 flex flex-col items-center justify-start space-y-1 bg-[#EAE2D3] md:bg-transparent">
            <div className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight">
              {countYears}+
            </div>
            <div className="font-mono text-[10.5px] sm:text-[13px] font-medium tracking-[0.08em] sm:tracking-wider text-[#0A1628]/80 uppercase mt-0.5 sm:mt-1">
              Years of Experience
            </div>
            <div className="font-sans text-xs sm:text-sm text-[#0A1628]/70">
              Trusted Construction
            </div>
          </div>

          {/* 2. Projects Completed */}
          <div className="px-2 py-4 sm:p-6 flex flex-col items-center justify-start space-y-1 bg-[#EAE2D3] md:bg-transparent">
            <div className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight">
              {countProjects}+
            </div>
            <div className="font-mono text-[10.5px] sm:text-[13px] font-medium tracking-[0.08em] sm:tracking-wider text-[#0A1628]/80 uppercase mt-0.5 sm:mt-1">
              Projects Completed
            </div>
            <div className="font-sans text-xs sm:text-sm text-[#0A1628]/70">
              Homes Handed Over
            </div>
          </div>

          {/* 3. Happy Families */}
          <div className="px-2 py-4 sm:p-6 flex flex-col items-center justify-start space-y-1 bg-[#EAE2D3] md:bg-transparent">
            <div className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight">
              {countFamilies.toLocaleString()}+
            </div>
            <div className="font-mono text-[10.5px] sm:text-[13px] font-medium tracking-[0.08em] sm:tracking-wider text-[#0A1628]/80 uppercase mt-0.5 sm:mt-1">
              Happy Families
            </div>
            <div className="font-sans text-xs sm:text-sm text-[#0A1628]/70">
              Delighted Homeowners
            </div>
          </div>

          {/* 4. Sq Ft Built */}
          <div className="px-2 py-4 sm:p-6 flex flex-col items-center justify-start space-y-1 bg-[#EAE2D3] md:bg-transparent">
            <div className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight">
              {countSqFt}M+
            </div>
            <div className="font-mono text-[10.5px] sm:text-[13px] font-medium tracking-[0.08em] sm:tracking-wider text-[#0A1628]/80 uppercase mt-0.5 sm:mt-1">
              Sq.Ft Constructed
            </div>
            <div className="font-sans text-xs sm:text-sm text-[#7A5A22] font-semibold">
              {countCompliance}% MahaRERA On-Time
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
