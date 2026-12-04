"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ShieldCheck,
  Compass,
  CheckCircle2,
  Building2,
  Sparkles,
  ArrowRight,
  Scale,
  Leaf,
  Layers,
  MessageSquare,
} from "lucide-react";
import { site, getWhatsAppUrl } from "@/lib/site";
import FooterMonumental from "@/components/FooterMonumental";

interface TimelineEntry {
  year: string;
  milestone: string;
  detail: string;
  metric: string;
  badge: string;
}

const TIMELINE_DATA: TimelineEntry[] = [
  {
    year: "2004",
    milestone: "Foundation of Balaji Builder and Developer in Maharashtra",
    detail: "Started with an inaugural enclave of 24 residences, founded on a clear promise: delivering exact carpet areas, quality materials, and transparent documentation.",
    metric: "First 24 Homes Delivered",
    badge: "FOUNDING",
  },
  {
    year: "2010",
    milestone: "1,000,000 Sq.Ft Milestone Across 8 Developments",
    detail: "Expanded operations with standardized quality checks and earthquake-resistant RCC construction across all residential towers.",
    metric: "1.0M+ Sq.Ft Completed",
    badge: "EXPANSION",
  },
  {
    year: "2014",
    milestone: "Modern Column-Free Living Spaces",
    detail: "Introduced advanced slab construction techniques offering spacious room layouts and flexible interior living space.",
    metric: "Open Living Layouts",
    badge: "INNOVATION",
  },
  {
    year: "2017",
    milestone: "100% MahaRERA Early Compliance",
    detail: "Achieved seamless compliance under MahaRERA from day one, maintaining a flawless track record of transparency and on-time handovers.",
    metric: "100% RERA Compliant",
    badge: "TRUST",
  },
  {
    year: "2021",
    milestone: "Eco-Friendly Living & Ventilation Standards",
    detail: "Designed homes with wide balconies, cross-ventilation, and rainwater harvesting for sustainable modern living.",
    metric: "100% Cross-Ventilated",
    badge: "SUSTAINABILITY",
  },
  {
    year: "2023",
    milestone: "Surpassed 3.5 Million Sq.Ft & 1,200 Families Housed",
    detail: "Successful on-schedule handover of Imperial Heritage and Imperial Parkview with 100% Occupancy Certificates.",
    metric: "1,200+ Happy Families",
    badge: "DELIVERY",
  },
  {
    year: "2026",
    milestone: "Premium Towers & Gated Communities",
    detail: "Launching flagship Imperial Heights and Imperial Residency waterfront towers, featuring spacious family homes and modern amenities.",
    metric: "New Landmarks Launched",
    badge: "MILESTONE",
  },
];

const VALUES_DATA = [
  {
    code: "I",
    title: "Sanctioned Floor Plan Accuracy",
    subtitle: "Exact Carpet Area Delivered",
    description: "What is sanctioned on the approved municipal floor plan is exactly what is delivered on site. We ensure carpet-area transparency and committed possession schedules.",
    metric: "100% Plan Accuracy",
    icon: <Compass className="w-5 h-5 text-[#7A5A22]" />,
  },
  {
    code: "II",
    title: "High-Grade Construction Quality",
    subtitle: "Strong Foundations & Engineered RCC",
    description: "We build for lasting peace of mind. Solid monolithic RCC shear walls, certified structural steel, and durable masonry designed to protect your family for decades.",
    metric: "Certified Structural Materials",
    icon: <Layers className="w-5 h-5 text-[#7A5A22]" />,
  },
  {
    code: "III",
    title: "Generous Room Sizes & High Ceilings",
    subtitle: "Generous Clear Ceiling Heights",
    description: "True living comfort means spacious living rooms, high ceilings for better airflow, and quality insulated windows that keep street noise outside.",
    metric: "10.5 ft – 12.5 ft Ceiling Heights",
    icon: <Building2 className="w-5 h-5 text-[#7A5A22]" />,
  },
  {
    code: "IV",
    title: "Fresh Air & Natural Sunlight",
    subtitle: "Cross-Ventilation in Every Room",
    description: "Homes planned with wide balconies and large windows that invite morning daylight and natural breezes, keeping rooms fresh and comfortable all year.",
    metric: "100% Cross-Ventilated",
    icon: <Leaf className="w-5 h-5 text-[#7A5A22]" />,
  },
  {
    code: "V",
    title: "Complete Legal Transparency",
    subtitle: "100% MahaRERA Sanction Adherence",
    description: "Every development possesses clear non-agricultural land title, environmental approvals, and complete municipal Occupancy Certificates for secure ownership.",
    metric: "Zero Title Disputes",
    icon: <Scale className="w-5 h-5 text-[#7A5A22]" />,
  },
];

const TEAM_MEMBERS = [
  {
    name: "Ar. Vikramaditya Balaji",
    role: "Founder & Principal Builder",
    qualifications: "Council of Architecture (COA) Accredited • 22+ Years",
    bio: "Pioneered architectural CAD discipline in Maharashtra. Oversees master planning, site selection, and non-negotiable structural compliance across all projects.",
    badge: "FOUNDER",
  },
  {
    name: "Ar. Suniti Rao",
    role: "Head of Architectural Design",
    qualifications: "M.Arch Urban Architecture (SPA Delhi) • 16+ Years",
    bio: "Specializes in volumetric proportions, natural light geometry, and bioclimatic wind corridors that naturally cool living spaces.",
    badge: "PRINCIPAL ARCHITECT",
  },
  {
    name: "Er. Anand Deshmukh",
    role: "Head of Structural Quality & Civil Works",
    qualifications: "M.Tech Structural Dynamics (IIT Bombay) • 19+ Years",
    bio: "Leads our on-site engineering laboratory. Supervises ultrasonic concrete testing, rebar tensioning, and seismic dampening systems.",
    badge: "CHIEF STRUCTURAL ENGINEER",
  },
  {
    name: "Meera Joshi",
    role: "Head of Sustainable Systems & Landscapes",
    qualifications: "IGBC Accredited Professional • 12+ Years",
    bio: "Directs rainwater harvesting systems, solar generation, native botanical gardens, and zero-discharge organic waste composting.",
    badge: "SUSTAINABILITY DIRECTOR",
  },
  {
    name: "Rohit Kulkarni",
    role: "Director of Private Client Services",
    qualifications: "VIP Client Advisory • 14+ Years Experience",
    bio: "Provides confidential client consultations, bespoke floor plan tailoring, and seamless deed documentation for resident patrons.",
    badge: "CLIENT SERVICES",
  },
];

const CERTIFICATIONS_DATA = [
  {
    title: "MahaRERA Master Promoter Registration",
    authority: "Maharashtra Real Estate Regulatory Authority",
    regNumber: "P00000000000",
    validity: "Active & Lifetime Standing",
    description: "Master promoter registration confirming full audit transparency, escrow fund utilization, and zero sanction deviations across all residential developments.",
    linkText: "Verify on MahaRERA Portal",
    url: "https://maharera.mahaonline.gov.in",
  },
  {
    title: "CREDAI Maharashtra Chapter Member",
    authority: "Confederation of Real Estate Developers' Associations of India",
    regNumber: "CREDAI-MH-2008-042",
    validity: "Permanent Member Standing",
    description: "Adherent to the CREDAI National Code of Conduct governing ethical advertising, timely delivery, and clear title disclosures to home buyers.",
    linkText: "CREDAI Maharashtra Code",
    url: "https://credai.org",
  },
  {
    title: "ISO 9001:2015 Quality Management Certified",
    authority: "International Organization for Standardization (TUV NORD)",
    regNumber: "ISO-QMS-44100-2023",
    validity: "Audited Annually",
    description: "Certified protocol covering civil engineering execution, material testing of cement and steel, and customer service delivery standards.",
    linkText: "Quality Standards Dossier",
    url: "#",
  },
  {
    title: "Council of Architecture (COA) Accredited Atelier",
    authority: "Council of Architecture, Statutory Body of Govt. of India",
    regNumber: "CA/2002/BALAJI-ARCH",
    validity: "Registered Practice",
    description: "In-house architectural atelier operates under full statutory accreditation, ensuring all CAD layouts meet national building code standards.",
    linkText: "COA Statutory Registry",
    url: "#",
  },
  {
    title: "Indian Green Building Council (IGBC) Standards",
    authority: "Confederation of Indian Industry (CII) - IGBC",
    regNumber: "IGBC-GOLD-PRECERT-2024",
    validity: "Green Building Enclave",
    description: "Pre-certified Gold rated green residences featuring rainwater recharge aquifers, dual plumbing, solar common lighting, and EV chargers.",
    linkText: "IGBC Green Rating",
    url: "#",
  },
  {
    title: "100% Municipal Occupancy Certificates (OC)",
    authority: "Municipal Corporation Town Planning Division",
    regNumber: "OC-ALL-COMPLETED-PROJECTS",
    validity: "100% Track Record",
    description: "Every completed project has received unconditional Occupancy Certificates (OC) and Fire Safety No-Objection Certificates (NOC) before handover.",
    linkText: "Municipal Sanctions Track",
    url: "#",
  },
];

export default function AboutPage() {
  const timelineContainerRef = useRef<HTMLDivElement>(null);

  // Scroll progress for the timeline line drawing animation
  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ["start 70%", "end 80%"],
  });

  // Smooth spring for line drawing
  const pathProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Scale Y transform for the continuous center line
  const lineHeight = useTransform(pathProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative bg-[#F3EEE4] text-[#0A1628] pt-28 lg:pt-24 pb-6 selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* Top Architectural Datum Ruler */}
      <div className="w-full border-b border-[#1F3A5F]/20 py-2 px-4 sm:px-8 hidden items-center justify-between font-mono text-xs text-[#7A5A22]/70 uppercase tracking-[0.14em]">
        <span>ABOUT BALAJI BUILDER AND DEVELOPER</span>
        <span className="hidden md:inline">22+ YEARS IN MAHARASHTRA REAL ESTATE</span>
        <span>MAHARERA: {site.reraNumber}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 lg:pt-6">
        {/* SECTION 1: Page Header */}
        <div className="border-b border-[#1F3A5F]/20 pb-6 lg:pb-8">
          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center space-x-2 font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE BALAJI DOCTRINE // SINCE 2004</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-4xl lg:text-5xl text-[#0A1628] font-normal tracking-tight leading-[1.08]">
              Where Blueprint Fidelity <br />
              <span className="italic font-light text-[#7A5A22]">Becomes Monumental Reality</span>
            </h1>
            <p className="text-sm sm:text-base text-[#0A1628]/75 font-light leading-relaxed max-w-2xl pt-2">
              For over two decades across Maharashtra, Balaji Builder and Developer has rejected transient fads and superficial veneers. We sculpt enduring residential sanctuaries rooted in structural permanence, mathematical CAD precision, and deep civic respect.
            </p>
          </div>

          {/* Quick Counter Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#1F3A5F]/30">
            <div className="border-l-2 border-[#B8924A] pl-3 py-1">
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-semibold block">22+</span>
              <span className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block">Years of Fidelity</span>
            </div>
            <div className="border-l-2 border-[#B8924A] pl-3 py-1">
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-semibold block">25+</span>
              <span className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block">Delivered Landmarks</span>
            </div>
            <div className="border-l-2 border-[#B8924A] pl-3 py-1">
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-semibold block">3.5M+</span>
              <span className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block">Sq.Ft Constructed</span>
            </div>
            <div className="border-l-2 border-[#B8924A] pl-3 py-1">
              <span className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-semibold block">100%</span>
              <span className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block">On-Time Track Record</span>
            </div>
          </div>
        </div>

        {/* SECTION 2: Founder's Story with Large Portrait */}
        <section className="py-10 lg:py-16 border-b border-[#1F3A5F]/20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left: Large Portrait with Architectural Frame (5 cols) */}
            <div className="lg:col-span-5 relative lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] w-full max-w-sm lg:max-w-md mx-auto border-2 border-[#B8924A]/60 bg-[#F3EEE4] shadow-[0_10px_50px_rgba(5,11,20,0.8)] overflow-hidden">
                {/* CAD Blueprint Corner Crosshairs */}
                <div className="hidden absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#B8924A] z-20" />
                <div className="hidden absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#B8924A] z-20" />
                <div className="hidden absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#B8924A] z-20" />
                <div className="hidden absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#B8924A] z-20" />

                <Image
                  src="/images/about/founder-portrait.jpg"
                  alt="Ar. Vikramaditya Balaji — Founder & Managing Director"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  style={{ objectPosition: "center 30%" }}
                  className="object-cover"
                />

                {/* Shading overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent opacity-70" />

                {/* Floating Technical Badge */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#F3EEE4]/90 border border-[#B8924A]/70 p-2.5 backdrop-blur-md">
                  <div className="flex items-center justify-between font-mono text-xs text-[#7A5A22] uppercase tracking-wider">
                    <span>Est. 2004</span>
                    <span>COA ACCREDITED</span>
                  </div>
                  <div className="font-serif text-base text-[#0A1628] font-medium mt-0.5">
                    Ar. Vikramaditya Balaji
                  </div>
                  <div className="font-mono text-xs text-[#0A1628]/80">
                    Founder &amp; Principal Builder • Est. 2004
                  </div>
                </div>
              </div>

              {/* Decorative Background Stamp */}
              <div className="absolute -bottom-6 -left-6 w-28 h-28 border border-[#B8924A]/20 pointer-events-none hidden" />
            </div>

            {/* Right: Founder's Story & Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase font-semibold block">
                  THE FOUNDER&apos;S STORY &amp; ETHOS
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl text-[#0A1628] font-normal leading-tight">
                  &ldquo;A home must not be an assembly of generic concrete slabs.&rdquo;
                </h2>
              </div>

              {/* Big Editorial Quote Box */}
              <div className="border-l-2 border-[#B8924A] pl-5 py-2 my-6 bg-[#FBF8F2]/30 border-y border-r border-[#1F3A5F]/20 p-4">
                <p className="font-serif text-lg sm:text-xl text-[#0A1628] italic font-light leading-relaxed">
                  &ldquo;In an industry increasingly driven by cost-cutting and compressed timelines, we hold ourselves to a solitary non-negotiable principle: complete, uncompromising engineering fidelity between the CAD blueprint approved by municipal authorities and the final key handed to your family.&rdquo;
                </p>
                <div className="mt-3 font-mono text-xs text-[#7A5A22] uppercase tracking-wider">
                  — Ar. Vikramaditya Balaji, Managing Director
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-[#0A1628]/80 font-light leading-relaxed">
                <p>
                  Founded in 2004 in Maharashtra, Balaji Builder and Developer began not as a speculative commercial venture, but as an architectural practice dedicated to permanent structural honesty. Ar. Balaji observed that typical real estate developments suffered from altered carpet areas, degraded column spacings, and cosmetic finishes that peeled after two monsoons.
                </p>
                <p>
                  To change this paradigm, he established our proprietary <strong>Three-Tier Engineering Protocol</strong>: every development utilizes monolithic RCC shear walls with minimum M50-grade concrete, European post-tensioned beam-less slabs for column-free spatial freedom, and climate-engineered window assemblies tailored for Maharashtra&apos;s tropical temperature extremes.
                </p>
                <p>
                  Today, after delivering more than 25 landmarks and over 3.5 million square feet, Balaji Builder and Developer maintains an untarnished record: <strong>zero title litigations</strong>, <strong>rigorous MahaRERA compliance</strong>, and homes that appreciate not just in financial value, but in architectural gravitas.
                </p>
              </div>

              {/* Signature Line & Connect Action */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F3A5F]/20 font-mono text-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 border border-[#B8924A] flex items-center justify-center font-serif text-base text-[#0A1628]">
                    {site.brandMonogram}
                  </div>
                  <div>
                    <span className="text-[#0A1628] font-semibold block">VIKRAMADITYA BALAJI</span>
                    <span className="text-[#7A5A22] text-xs block">M.Arch • COA Reg. 2002</span>
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl("Hello Ar. Balaji, I would like to schedule a private architectural consultation for a Balaji Builder and Developer residence.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 border border-[#B8924A] bg-[#B8924A]/10 text-[#7A5A22] hover:bg-[#B8924A] hover:text-[#0A1628] transition-all tracking-wider uppercase text-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request Private Viewing</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Timeline of Company's Journey (Draws Itself As You Scroll) */}
        <section ref={timelineContainerRef} className="py-8 lg:py-10 border-b border-[#1F3A5F]/20 relative">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-8 lg:mb-10">
            <span className="font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase font-semibold block">
              CHRONOLOGY OF CRAFT (2004 — 2026)
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#0A1628] font-normal tracking-tight">
              A Journey Drawn in Stone &amp; Light
            </h2>
            <p className="text-xs sm:text-sm text-[#0A1628]/70 font-light leading-relaxed">
              Scroll through the milestones that sculpted our reputation. Watch the engineering datum line trace our path from an inaugural enclave to regional architectural leadership.
            </p>
          </div>

          {/* Timeline Container with Center Drawing Line */}
          <div className="relative max-w-5xl mx-auto">
            {/* The Background Track Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#1F3A5F]/40 md:-translate-x-1/2" />

            {/* The Animated Active Drawing Line (Progressively Draws as You Scroll) */}
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-[#B8924A] via-[#D4AF67] to-[#B8924A] md:-translate-x-1/2 shadow-[0_0_15px_rgba(184,146,74,0.6)] z-10 origin-top"
            />

            {/* Timeline Milestones */}
            <div className="space-y-5 sm:space-y-6 md:space-y-0">
              {TIMELINE_DATA.map((item, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <div
                    key={item.year}
                    className={`relative flex flex-col md:flex-row items-start ${isEven ? "md:flex-row-reverse" : ""
                      } gap-8 md:gap-12 pl-10 md:pl-0 ${idx > 0 ? "md:-mt-28" : ""}`}
                  >
                    {/* Center Animated Node Marker */}
                    <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-1/2 z-20 flex items-center justify-center">
                      <div className="relative w-8 h-8 rounded-none border border-[#B8924A] bg-[#F3EEE4] flex items-center justify-center shadow-[0_0_20px_rgba(184,146,74,0.4)]">
                        <div className="w-2.5 h-2.5 bg-[#B8924A]" />
                        <span className="absolute -top-1 -right-1 w-1 h-1 bg-[#F3EEE4]" />
                      </div>
                    </div>

                    {/* Milestone Card */}
                    <div className="w-full md:w-[calc(50%-3rem)] border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-4 sm:p-6 relative hover:border-[#B8924A] hover:shadow-[0_32px_70px_-28px_rgba(10,22,40,0.32)] transition-all duration-300">
                      {/* Corner marks */}
                      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#B8924A]" />
                      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#B8924A]" />

                      {/* Top Header */}
                      <div className="flex items-center justify-between border-b border-[#1F3A5F]/25 pb-2 mb-3 sm:pb-3 sm:mb-4">
                        <span className="font-serif text-2xl sm:text-4xl text-[#7A5A22] font-semibold tracking-tight">
                          {item.year}
                        </span>
                        <span className="bg-[#B8924A]/10 border border-[#B8924A]/50 px-2.5 py-0.5 font-mono text-xs text-[#7A5A22] tracking-wider uppercase font-semibold">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-2xl text-[#0A1628] font-medium leading-snug mb-2 sm:mb-3">
                        {item.milestone}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#0A1628]/75 font-light leading-relaxed mb-3 sm:mb-4">
                        {item.detail}
                      </p>

                      <div className="pt-2.5 sm:pt-3 border-t border-[#1F3A5F]/20 flex items-center space-x-2 font-mono text-xs text-[#7A5A22]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7A5A22]" />
                        <span>METRIC: {item.metric}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: Values (The Five Architectural Pillars) */}
        <section className="py-8 lg:py-10 border-b border-[#1F3A5F]/20 lg:min-h-[calc(100vh-6rem)] lg:flex lg:flex-col lg:justify-center">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 lg:mb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase font-semibold block">
                OUR PRINCIPLES
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#0A1628] font-normal tracking-tight">
                How we build
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#0A1628]/70 font-light max-w-md leading-relaxed">
              Every design decision, material procurement order, and concrete pour adheres strictly to these five founding values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 gap-3 sm:gap-4">
            {VALUES_DATA.map((val, idx) => (
              <div
                key={val.code}
                className={`${idx < 3 ? "lg:col-span-2 xl:col-span-1" : "lg:col-span-3 xl:col-span-1"} ${idx === VALUES_DATA.length - 1 ? "md:col-span-2" : ""} group relative border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-4 sm:p-5 hover:border-[#B8924A] hover:shadow-[0_32px_70px_-28px_rgba(10,22,40,0.32)] transition-all duration-300 flex flex-col justify-between`}
              >
                {/* CAD Blueprint Corner Marks */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#B8924A]" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#B8924A]" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#B8924A]" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#B8924A]" />

                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="font-serif text-2xl sm:text-3xl text-[#7A5A22]/60 group-hover:text-[#B8924A] transition-colors font-medium">
                      {val.code}
                    </span>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 border border-[#1F3A5F]/30 group-hover:border-[#B8924A] flex items-center justify-center transition-colors">
                      {val.icon}
                    </div>
                  </div>

                  <h3 className="font-serif text-lg sm:text-2xl xl:text-xl text-[#0A1628] font-medium leading-snug mb-1">
                    {val.title}
                  </h3>
                  <div className="font-mono text-xs text-[#7A5A22] tracking-wider uppercase mb-3">
                    {val.subtitle}
                  </div>

                  <p className="text-xs sm:text-sm text-[#0A1628]/75 font-light leading-relaxed">
                    {val.description}
                  </p>
                </div>

                <div className="mt-3 pt-3 sm:mt-4 sm:pt-3 border-t border-[#1F3A5F]/20 font-mono text-[13px] text-[#7A5A22] font-semibold">
                  {val.metric}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: Team Members (Leadership Board) */}
        <section className="py-8 lg:py-10 border-b border-[#1F3A5F]/20">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-8 lg:mb-16">
            <span className="font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase font-semibold block">
              ATELIER LEADERSHIP &amp; ENGINEERING COUNCIL
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#0A1628] font-normal tracking-tight">
              Masters of Spatial &amp; Civil Execution
            </h2>
            <p className="text-xs sm:text-sm text-[#0A1628]/70 font-light leading-relaxed">
              Our multidisciplinary team brings together Council of Architecture accredited designers, IIT-trained structural specialists, and dedicated VIP client directors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={member.name}
                className={`${idx < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${idx === TEAM_MEMBERS.length - 1 ? "md:col-span-2" : ""} group relative border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-6 hover:border-[#B8924A] hover:shadow-[0_32px_70px_-28px_rgba(10,22,40,0.32)] transition-all duration-300`}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 border border-[#B8924A] bg-[#F3EEE4] flex items-center justify-center font-serif text-xl text-[#0A1628] shrink-0">
                    {member.name.split(" ")[1]?.[0] || "B"}
                  </div>
                  <div>
                    <span className="bg-[#B8924A]/10 border border-[#B8924A]/40 px-2 py-0.5 font-mono text-xs text-[#7A5A22] uppercase tracking-wider block w-fit mb-1">
                      {member.badge}
                    </span>
                    <h3 className="font-serif text-lg text-[#0A1628] font-medium leading-tight">
                      {member.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="font-mono text-[#7A5A22] text-[13px] font-semibold">
                    {member.role}
                  </div>
                  <div className="font-mono text-[#0A1628]/60 text-xs">
                    {member.qualifications}
                  </div>
                  <p className="text-[#0A1628]/75 font-light leading-relaxed pt-2">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: Certifications and Registrations */}
        <section className="py-8 lg:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-16">
            <div className="space-y-3 max-w-2xl">
              <span className="font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase font-semibold block">
                STATUTORY ACCREDITATION &amp; REGISTRATIONS
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#0A1628] font-normal tracking-tight">
                Verified Credentials &amp; Clear Title
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#0A1628]/70 font-light max-w-md leading-relaxed">
              Every project and sanction is open to public regulatory verification. We invite our patrons to review official disclosures directly on state and municipal registries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS_DATA.map((cert, idx) => (
              <div
                key={idx}
                className="border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-6 flex flex-col justify-between space-y-4 hover:border-[#B8924A] hover:shadow-[0_32px_70px_-28px_rgba(10,22,40,0.32)] transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <ShieldCheck className="w-5 h-5 text-[#7A5A22]" />
                    <span className="font-mono text-xs text-[#7A5A22] bg-[#B8924A]/10 border border-[#B8924A]/40 px-2 py-0.5 uppercase tracking-wider">
                      {cert.validity}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg text-[#0A1628] font-medium leading-snug">
                    {cert.title}
                  </h3>

                  <div className="font-mono text-xs text-[#0A1628]/60 space-y-0.5">
                    <div>AUTH: {cert.authority}</div>
                    <div className="text-[#7A5A22] font-semibold">REG: {cert.regNumber}</div>
                  </div>

                  <p className="text-xs text-[#0A1628]/75 font-light leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1F3A5F]/20">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs text-[#7A5A22] hover:text-[#D4AF67] underline uppercase tracking-wider"
                  >
                    <span>{cert.linkText}</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Monumental Footer */}
      <FooterMonumental />
    </div>
  );
}
