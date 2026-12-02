"use client";

import React, { useState } from "react";
import Reveal from "@/components/Reveal";
import { site, getWhatsAppUrl, getPhoneTel, getEmailMailto } from "@/lib/site";
import { projects } from "@/lib/projects";
import { MessageSquare, Phone, Mail, Compass, ShieldCheck } from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    projectInterest: projects[0]?.name || "Imperial Heights (Sample)",
    bhkConfig: "3 BHK",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const text = `Hello ${site.companyName},\n\nName: ${formState.name || "Prospective Buyer"}\nProject: ${formState.projectInterest}\nConfiguration: ${formState.bhkConfig}\nPhone: ${formState.phone}\n\nI would like to book a private VIP architectural consultation and site walkthrough.`;
    window.open(getWhatsAppUrl(text), "_blank");
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F3EEE4] text-[#0A1628] py-24 lg:py-32 overflow-hidden blueprint-grid-ivory border-t border-[#0A1628]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A1628]/15 pb-4 font-mono text-[11px] text-[#0A1628]/60">
          <div className="flex items-center space-x-3">
            <span className="text-[#B8924A] font-bold">SECTION 06</span>
            <span className="hidden sm:inline">{"//"}</span>
            <span className="tracking-widest uppercase">
              CONFIDENTIAL INQUIRY &amp; CONSULTATION
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-[#B8924A] font-semibold">BY APPOINTMENT ONLY</span>
            <span className="uppercase">{site.officeAddress.city} PRIVATE CLIENT ATELIER</span>
          </div>
        </div>

        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-12 mb-16">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#B8924A] uppercase block font-semibold">
              SCHEDULE PRIVATE ENGAGEMENT
            </span>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight leading-[1.08]"
            >
              Experience the spatial poetry <br />
              <span className="italic font-light text-[#B8924A]">in person</span>.
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#0A1628]/70 leading-relaxed font-light">
              Our principal architects and client directors host private viewings at our {site.officeAddress.city} Design Studio and on-site experience pavilions by confirmed appointment.
            </p>
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Form & Direct WhatsApp (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#0A1628]/20 p-6 sm:p-10 shadow-[0_4px_30px_rgba(10,22,40,0.04)] relative">
            <div className="absolute top-2 right-3 font-mono text-[9px] text-[#B8924A] tracking-widest">
              CONFIDENTIAL DISPATCH FORM
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#B8924A]/20 border border-[#B8924A] flex items-center justify-center text-[#B8924A]">
                  <Compass className="w-6 h-6 animate-spin" />
                </div>
                <h3 className="font-serif text-3xl text-[#0A1628]">
                  Inquiry Received
                </h3>
                <p className="text-sm text-[#0A1628]/75 max-w-md mx-auto">
                  Our Client Relations team will reach out within 4 business hours to arrange your private architectural walkthrough.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="font-mono text-xs text-[#B8924A] underline uppercase tracking-wider"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] text-[#0A1628]/70 uppercase tracking-wider block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Dr. Rajesh Deshmukh"
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] text-[#0A1628]/70 uppercase tracking-wider block">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] text-[#0A1628]/70 uppercase tracking-wider block">
                      Project of Interest
                    </label>
                    <select
                      value={formState.projectInterest}
                      onChange={(e) => setFormState({ ...formState, projectInterest: e.target.value })}
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2.5 text-sm text-[#0A1628] focus:outline-none focus:border-[#B8924A] transition-colors"
                    >
                      {projects.map((proj) => (
                        <option key={proj.id} value={proj.name}>
                          {proj.name} ({proj.location})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] text-[#0A1628]/70 uppercase tracking-wider block">
                      Preferred Configuration
                    </label>
                    <select
                      value={formState.bhkConfig}
                      onChange={(e) => setFormState({ ...formState, bhkConfig: e.target.value })}
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2.5 text-sm text-[#0A1628] focus:outline-none focus:border-[#B8924A] transition-colors"
                    >
                      <option>2 BHK Comfort Suite</option>
                      <option>3 &amp; 3.5 BHK Premium Residences</option>
                      <option>4 &amp; 4.5 BHK Sky Mansions</option>
                      <option>5 BHK Courtyard Villa</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] text-[#0A1628]/70 uppercase tracking-wider block">
                    Specific Architectural Inquiries (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Inquire about Vastu orientations, floor plans, price brackets, or possession schedules..."
                    className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 p-3.5 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-md"
                    data-cursor="SUBMIT"
                  >
                    Submit Private Request
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    className="flex items-center justify-center space-x-2 px-5 py-3.5 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold transition-all"
                    data-cursor="WHATSAPP"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Instant WhatsApp</span>
                  </button>
                </div>

                <div className="flex items-center space-x-2 font-mono text-[10px] text-[#0A1628]/50 pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Strict privacy maintained. MahaRERA ID: {site.reraNumber}</span>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Office Locations & Channels from site.json (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Primary Headquarters */}
            <div className="border border-[#0A1628]/15 bg-[#EDE7DC] p-6 relative">
              <span className="font-mono text-[9px] text-[#B8924A] tracking-widest uppercase block">
                {site.officeAddress.title.toUpperCase()} {"//"} {site.officeAddress.city.toUpperCase()}
              </span>
              <h3 className="font-serif text-2xl text-[#0A1628] font-medium mt-1">
                {site.companyName} Corporate Office
              </h3>
              <p className="text-xs sm:text-sm text-[#0A1628]/75 font-light mt-2 leading-relaxed">
                {site.officeAddress.fullAddress}
              </p>
              <div className="mt-4 pt-3 border-t border-[#0A1628]/10 font-mono text-[11px] text-[#0A1628]/70 flex items-center justify-between">
                <span>LAT {site.officeAddress.coordinates}</span>
                <span className="text-[#B8924A] font-semibold uppercase">{site.officeTimings.split("(")[0]}</span>
              </div>
            </div>

            {/* Secondary Office */}
            {site.secondaryOffice && (
              <div className="border border-[#0A1628]/15 bg-[#EDE7DC] p-6 relative">
                <span className="font-mono text-[9px] text-[#B8924A] tracking-widest uppercase block">
                  {site.secondaryOffice.title.toUpperCase()}
                </span>
                <h3 className="font-serif text-2xl text-[#0A1628] font-medium mt-1">
                  {site.secondaryOffice.city}
                </h3>
                <p className="text-xs sm:text-sm text-[#0A1628]/75 font-light mt-2 leading-relaxed">
                  {site.secondaryOffice.fullAddress}
                </p>
                <div className="mt-4 pt-3 border-t border-[#0A1628]/10 font-mono text-[11px] text-[#0A1628]/70 flex items-center justify-between">
                  <span>LAT {site.secondaryOffice.coordinates}</span>
                  <span className="text-[#B8924A] font-semibold">BY APPOINTMENT</span>
                </div>
              </div>
            )}

            {/* Direct Telephony & Channels from site.json */}
            <div className="border border-[#0A1628]/15 bg-[#FAF7F2] p-6 space-y-3 font-mono text-xs">
              <div className="flex items-center space-x-3 text-[#0A1628]">
                <Phone className="w-4 h-4 text-[#B8924A]" />
                <a href={getPhoneTel()} className="font-semibold hover:text-[#B8924A] transition-colors">
                  {site.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-[#0A1628]">
                <Mail className="w-4 h-4 text-[#B8924A]" />
                <a href={getEmailMailto()} className="hover:text-[#B8924A] transition-colors">
                  {site.email}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-[#0A1628]">
                <MessageSquare className="w-4 h-4 text-[#B8924A]" />
                <span className="text-[#B8924A] font-bold">
                  WhatsApp Concierge ({site.phoneDisplay})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
