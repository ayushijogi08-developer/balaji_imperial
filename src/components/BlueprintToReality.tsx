"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Project } from "@/lib/types";
import Reveal from "@/components/Reveal";
import GoldLine from "@/components/GoldLine";

interface BlueprintToRealityProps {
  project: Project;
}

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const STAGES = [
  { no: "01", title: "The plan", note: "Every room is measured and drawn before a single brick is laid." },
  { no: "02", title: "The build", note: "The drawing starts to take shape, floor by floor." },
  { no: "03", title: "The home", note: "The same rooms, finished and ready for your family." },
];

export default function BlueprintToReality({ project }: BlueprintToRealityProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  // Scroll progress (0 -> 1) across the pinned section, throttled with rAF
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      setP(clamp(-rect.top / scrollable));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const blueprintImg =
    project.floorPlan[0]?.image || "/images/projects/imperial-heights/floorplan-3bhk.png";
  const realityImg =
    project.interior[0] || project.images[2] || "/images/projects/imperial-heights/interior-living.jpg";

  // Phase 1 (0 - 0.3): the plan is drawn in from left to right
  const draw = ease(clamp(p / 0.25));
  // Phase 2 (0.3 - 0.85): the finished photo opens up from the centre
  const reveal = ease(clamp((p - 0.3) / 0.55));
  const stage = p < 0.3 ? 0 : p < 0.85 ? 1 : 2;

  const inset = `${((1 - reveal) * 50).toFixed(2)}%`;

  const caption = [
    `Living salon ${project.floorPlan[0]?.cadLayout?.livingSalon ?? ""}`.trim(),
    project.name,
    `Ceiling height ${project.specs?.ceilingHeight ?? ""}`.trim(),
  ][stage];

  return (
    <section
      id="blueprint-to-reality"
      ref={sectionRef}
      className="relative h-[320vh] bg-[#0A1628] text-[#F3EEE4]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#EAE2D3] to-transparent" />
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="mx-auto grid h-full max-w-[1400px] grid-cols-1 items-center gap-6 px-5 pb-8 pt-24 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-16">
          {/* Left: heading + stages */}
          <div className="lg:col-span-4">
            <p className="font-sans text-sm uppercase tracking-[0.18em] text-[#B8924A]">
              From drawing to doorstep
            </p>
            <Reveal as="h2" className="mt-3 font-serif text-4xl font-normal leading-[1.05] sm:text-5xl lg:mt-5 lg:text-5xl">
              Every line on paper becomes{" "}
              <span className="italic text-[#B8924A]">a home you can walk into.</span>
            </Reveal>
            <GoldLine delay={0.3} className="mt-5" />

            <ol className="mt-6 hidden space-y-4 lg:block">
              {STAGES.map((s, i) => (
                <li
                  key={s.no}
                  className={`flex gap-5 transition-opacity duration-500 ${i === stage ? "opacity-100" : "opacity-55"
                    }`}
                >
                  <span className="font-serif text-2xl text-[#B8924A]">{s.no}</span>
                  <div>
                    <div className="font-serif text-2xl">{s.title}</div>
                    <p className="mt-1 max-w-xs font-sans text-base leading-relaxed text-[#F3EEE4]/70">
                      {s.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: the frame */}
          <div className="lg:col-span-8">
            <div className="relative h-[46svh] w-full overflow-hidden bg-[#F3EEE4] sm:h-[56svh] lg:h-[68svh]">
              {/* Layer 1: the plan, drawn in from the left */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `inset(0 ${((1 - draw) * 100).toFixed(2)}% 0 0)`,
                  opacity: 1 - reveal * 0.9,
                  backgroundImage:
                    "linear-gradient(rgba(31,58,95,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(31,58,95,0.07) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              >
                <Image
                  src={blueprintImg}
                  alt="Floor plan drawing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-contain p-4 sm:p-8"
                  quality={90}
                />
              </div>

              {/* Gold drawing line that follows the wipe */}
              <div
                className="pointer-events-none absolute bottom-0 top-0 w-px bg-[#B8924A]"
                style={{
                  left: `${draw * 100}%`,
                  opacity: draw > 0 && draw < 1 ? 1 : 0,
                }}
              />

              {/* Layer 2: the finished photo, opening from the centre */}
              <div
                className="absolute inset-0 overflow-hidden will-change-[clip-path]"
                style={{ clipPath: `inset(${inset} ${inset} ${inset} ${inset})` }}
              >
                <div
                  className="relative h-full w-full"
                  style={{ transform: `scale(${(1.14 - reveal * 0.14).toFixed(3)})` }}
                >
                  <Image
                    src={realityImg}
                    alt="Finished living room"
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/45 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            {/* One caption at a time, so labels never overlap */}
            <div className="mt-4 flex items-center justify-between gap-4 font-sans text-sm sm:text-base">
              <div className="flex items-center gap-3">
                <span className="font-serif text-xl text-[#B8924A]">{STAGES[stage].no}</span>
                <span className="text-[#F3EEE4]/90">{caption}</span>
              </div>
              <span className="hidden text-[#F3EEE4]/65 sm:block">Keep scrolling</span>
            </div>

            {/* Progress line */}
            <div className="mt-3 h-px w-full bg-[#F3EEE4]/15">
              <div className="h-full bg-[#B8924A]" style={{ width: `${p * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}