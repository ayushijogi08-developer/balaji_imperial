"use client";

import React from "react";
import { projects } from "@/lib/projects";
import { useEnquiry } from "@/components/EnquiryContext";

// 9 Home Page Sections with Strong Architectural Motion
import Preloader from "@/components/Preloader";
import HeroKenBurns from "@/components/HeroKenBurns";
import NumbersStrip from "@/components/NumbersStrip";
import HomeProjects from "@/components/HomeProjects";
import WhyBalajiSection from "@/components/WhyBalajiSection";
import TestimonialsMarquee from "@/components/TestimonialsMarquee";
import CtaMagneticSection from "@/components/CtaMagneticSection";
import FooterMonumental from "@/components/FooterMonumental";


export default function Home() {
  const { openEnquiryModal } = useEnquiry();

  // Best project for Hero & Signature Blueprint section
  const primaryProject = projects[0] || null;

  return (
    <div className="relative min-h-screen bg-[#F3EEE4] text-[#0A1628] overflow-x-clip selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* 1. PRELOADER: Building line-drawing + letters reveal + curtain wipe upward */}
      <Preloader />

      {/* 2. HERO: Fullscreen Ken Burns zoom + line-by-line headline reveal + parallax + scroll drop */}
      {primaryProject && (
        <HeroKenBurns project={primaryProject} />
      )}

      {/* 3. ALL PROJECTS: one list, each card opens that project's full page */}
      <HomeProjects />

      {/* 4. NUMBERS STRIP & WHY US */}
      <NumbersStrip />
      <WhyBalajiSection />

      {/* 7. TESTIMONIALS: Slow auto-moving marquee of customer quotes in big serif text */}
      <TestimonialsMarquee />

      {/* 8. CTA: Full-width dark section with giant text & magnetic button */}
      <CtaMagneticSection
        onOpenBookingModal={() => openEnquiryModal({ project: primaryProject?.name, mode: "visit" })}
      />

      {/* 9. FOOTER: Huge monumental "BALAJI IMPERIAL" text, contact details, RERA & social links */}
      <FooterMonumental />

    </div>
  );
}
