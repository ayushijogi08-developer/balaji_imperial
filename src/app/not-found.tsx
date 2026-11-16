import Link from "next/link";
import { ArrowLeft, Compass, Layers, PhoneCall } from "lucide-react";
import { site, getWhatsAppUrl } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A1628] text-[#F3EEE4] flex flex-col justify-between relative overflow-hidden pt-32 pb-12 px-6 sm:px-12 selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* Blueprint Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1F3A5F 1px, transparent 1px),
            linear-gradient(to bottom, #1F3A5F 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative Dimension Lines & Crosshairs */}
      <div className="absolute top-24 left-8 text-[10px] font-mono-cad text-[#B8924A]/60 flex items-center gap-2">
        <span className="inline-block w-2 h-2 border border-[#B8924A]/60" />
        <span>SEC_REF // 404-VOID-DATUM</span>
      </div>
      <div className="absolute top-24 right-8 text-[10px] font-mono-cad text-[#B8924A]/60 hidden sm:flex items-center gap-2">
        <span>GRID_COORD: [00°00&apos;00&quot;N // 00°00&apos;00&quot;E]</span>
        <span className="inline-block w-2 h-2 border border-[#B8924A]/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto my-auto w-full text-center py-12">
        {/* Architectural Tag */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#B8924A]/30 bg-[#0A1628]/80 backdrop-blur-md mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B8924A] animate-pulse" />
          <span className="font-mono-cad text-xs tracking-[0.25em] text-[#B8924A] uppercase">
            STRUCTURAL COORDINATES UNMAPPED
          </span>
        </div>

        {/* Monumental 404 with Blueprint Crosshair */}
        <div className="relative inline-block mb-4">
          <div className="absolute -inset-x-8 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#1F3A5F] to-transparent pointer-events-none" />
          <h1 className="font-serif text-[110px] sm:text-[160px] md:text-[200px] leading-none tracking-tight font-light text-[#F3EEE4] select-none">
            4<span className="text-[#B8924A] italic font-normal">0</span>4
          </h1>
          {/* Dimension indicator */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#0A1628] border border-[#1F3A5F] text-[10px] font-mono-cad text-[#B8924A]/80 tracking-widest whitespace-nowrap">
            &larr; VOID ELEVATION: 00&apos;-00&quot; &rarr;
          </div>
        </div>

        {/* Editorial Subheading */}
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F3EEE4] font-light tracking-wide mb-4 mt-6">
          The requested spatial parcel does not exist.
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#F3EEE4]/60 max-w-lg mx-auto leading-relaxed font-light mb-10">
          The architectural coordinates you navigated to have either been re-surveyed, 
          decommissioned from our master register, or relocated to an alternate site plan.
        </p>

        {/* Action CAD Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#B8924A] text-[#0A1628] font-sans font-medium text-xs tracking-widest uppercase hover:bg-[#F3EEE4] transition-all duration-300 rounded-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Return to Master Plan</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#1F3A5F] text-[#F3EEE4] font-sans text-xs tracking-widest uppercase hover:border-[#B8924A] hover:text-[#B8924A] transition-all duration-300 rounded-sm bg-[#0A1628]/60"
          >
            <Layers className="w-3.5 h-3.5 text-[#B8924A]" />
            <span>Active Residences</span>
          </Link>

          <Link
            href="/floor-plans"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#1F3A5F] text-[#F3EEE4] font-sans text-xs tracking-widest uppercase hover:border-[#B8924A] hover:text-[#B8924A] transition-all duration-300 rounded-sm bg-[#0A1628]/60"
          >
            <Compass className="w-3.5 h-3.5 text-[#B8924A]" />
            <span>CAD Floor Plans</span>
          </Link>
        </div>
      </div>

      {/* Bottom Technical Bar */}
      <div className="relative z-10 border-t border-[#1F3A5F]/40 pt-6 max-w-6xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-cad text-[#F3EEE4]/40">
        <div>
          {site.companyName} &bull; {site.officeAddress.city}, {site.state}
        </div>
        <div className="flex items-center gap-4">
          <span>Need architectural assistance?</span>
          <a
            href={getWhatsAppUrl("Hello Balaji Imperial team, I would like to speak with an architectural advisor.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#B8924A] hover:text-[#F3EEE4] transition-colors"
          >
            <PhoneCall className="w-3 h-3" />
            <span>WhatsApp Concierge</span>
          </a>
        </div>
      </div>
    </div>
  );
}
