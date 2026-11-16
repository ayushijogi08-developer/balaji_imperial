"use client";

import React, { useState } from "react";
import { projects } from "@/lib/projects";
import { Project } from "@/lib/types";

// 9 Home Page Sections with Strong Architectural Motion
import Preloader from "@/components/Preloader";
import HeroKenBurns from "@/components/HeroKenBurns";
import NumbersStrip from "@/components/NumbersStrip";
import BlueprintToReality from "@/components/BlueprintToReality";
import FeaturedHorizontalProjects from "@/components/FeaturedHorizontalProjects";
import WhyBalajiSection from "@/components/WhyBalajiSection";
import TestimonialsMarquee from "@/components/TestimonialsMarquee";
import CtaMagneticSection from "@/components/CtaMagneticSection";
import FooterMonumental from "@/components/FooterMonumental";

// Interactive Project Dossier & CAD Modal
import ProjectModal from "@/components/ProjectModal";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Best project for Hero & Signature Blueprint section
  const primaryProject = projects[0] || null;

  return (
    <div className="relative min-h-screen bg-[#0A1628] text-[#F3EEE4] overflow-hidden selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* 1. PRELOADER: Building line-drawing + letters reveal + curtain wipe upward */}
      <Preloader />

      {/* 2. HERO: Fullscreen Ken Burns zoom + line-by-line headline reveal + parallax + scroll drop */}
      {primaryProject && (
        <HeroKenBurns
          project={primaryProject}
          onOpenModal={(proj) => setSelectedProject(proj)}
        />
      )}

      {/* 3. NUMBERS STRIP: Animated counters counting up on scroll */}
      <NumbersStrip />

      {/* 4. SIGNATURE SECTION "BLUEPRINT TO REALITY": Pinned scroll CAD-to-reality transformation */}
      {primaryProject && <BlueprintToReality project={primaryProject} />}

      {/* 5. FEATURED PROJECTS: Horizontal scroll gallery with tall cards & outlined fill hover */}
      <FeaturedHorizontalProjects
        projects={projects}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      {/* 6. WHY BALAJI IMPERIAL: 4 points in asymmetrical editorial layout with 01-04 numbers */}
      <WhyBalajiSection />

      {/* 7. TESTIMONIALS: Slow auto-moving marquee of customer quotes in big serif text */}
      <TestimonialsMarquee />

      {/* 8. CTA: Full-width dark section with giant text & magnetic button */}
      <CtaMagneticSection
        onOpenBookingModal={() => setSelectedProject(primaryProject)}
      />

      {/* 9. FOOTER: Huge monumental "BALAJI IMPERIAL" text, contact details, RERA & social links */}
      <FooterMonumental />

      {/* Interactive Project CAD Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
