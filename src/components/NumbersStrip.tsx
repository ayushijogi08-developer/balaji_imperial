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
      className="relative bg-[#060D18] text-[#F3EEE4] py-14 border-y border-[#1F3A5F]/40 blueprint-grid-dark grain-overlay"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Blueprint Dimension Axis */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#1F3A5F]/30 font-mono text-[10px] text-[#B8924A] tracking-widest uppercase">
          <span>STRUCTURAL TRACK RECORD // {site.companyName.toUpperCase()}</span>
          <span>EST. {site.establishedYear} • {site.state.toUpperCase()}</span>
        </div>

        {/* 4 Numbers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#1F3A5F]/40 text-center">
          {/* 1. Years of Experience */}
          <div className="p-4 flex flex-col items-center justify-center space-y-1">
            <div className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight">
              {countYears}+
            </div>
            <div className="font-mono text-xs tracking-wider text-[#B8924A] uppercase mt-1">
              Years of Experience
            </div>
            <div className="font-mono text-[10px] text-[#F3EEE4]/50">
              Architectural Mastery
            </div>
          </div>

          {/* 2. Projects Completed */}
          <div className="p-4 flex flex-col items-center justify-center space-y-1">
            <div className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight">
              {countProjects}+
            </div>
            <div className="font-mono text-xs tracking-wider text-[#B8924A] uppercase mt-1">
              Projects Completed
            </div>
            <div className="font-mono text-[10px] text-[#F3EEE4]/50">
              Delivered Landmarks
            </div>
          </div>

          {/* 3. Happy Families */}
          <div className="p-4 flex flex-col items-center justify-center space-y-1">
            <div className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight">
              {countFamilies.toLocaleString()}+
            </div>
            <div className="font-mono text-xs tracking-wider text-[#B8924A] uppercase mt-1">
              Happy Families
            </div>
            <div className="font-mono text-[10px] text-[#F3EEE4]/50">
              Living in Sanctuaries
            </div>
          </div>

          {/* 4. Sq Ft Built */}
          <div className="p-4 flex flex-col items-center justify-center space-y-1">
            <div className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F3EEE4] font-normal tracking-tight">
              {countSqFt}M+
            </div>
            <div className="font-mono text-xs tracking-wider text-[#B8924A] uppercase mt-1">
              Sq.Ft Constructed
            </div>
            <div className="font-mono text-[10px] text-[#B8924A] font-semibold">
              {countCompliance}% MahaRERA On-Time
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
