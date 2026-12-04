"use client";

import React, { useState, useEffect } from "react";
import Reveal from "@/components/Reveal";
import { site, getWhatsAppUrl, getPhoneTel } from "@/lib/site";
import { projects } from "@/lib/projects";
import {
  MessageSquare,
  Phone,
  Mail,
  ShieldCheck,
  Calendar,
  Clock,
  Download,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function ContactSection() {
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectInterest, setProjectInterest] = useState(projects[0]?.name || "Imperial Heights");
  const [bhkConfig, setBhkConfig] = useState("3 & 3.5 BHK Premium Residences");
  const [preferredVisitTime, setPreferredVisitTime] = useState(
    "Tomorrow Morning (10:00 AM – 01:00 PM)"
  );
  const [isCustomTime, setIsCustomTime] = useState(false);
  const [customDate, setCustomDate] = useState("");
  const [customSlot, setCustomSlot] = useState("Morning (10:00 AM – 01:00 PM)");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedData, setSubmittedData] = useState<{
    leadId: string;
    brochureUrl: string;
    whatsappUrl: string;
    mailtoUrl: string;
    preferredVisitTime: string;
    project: string;
    name: string;
  } | null>(null);

  const quickSlots = [
    "Tomorrow Morning (10:00 AM – 01:00 PM)",
    "Tomorrow Afternoon (02:00 PM – 05:00 PM)",
    "This Saturday (11:00 AM – 03:00 PM)",
    "This Sunday (11:00 AM – 03:00 PM)",
  ];

  const handleSelectSlot = (slot: string) => {
    setIsCustomTime(false);
    setPreferredVisitTime(slot);
  };

  const validate = (): boolean => {
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg("Full name is required (minimum 2 characters).");
      return false;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return false;
    }
    if (!projectInterest) {
      setErrorMsg("Please choose a project.");
      return false;
    }
    const finalVisitTime = isCustomTime
      ? customDate
        ? `${customDate} • ${customSlot}`
        : "Pending Confirmation"
      : preferredVisitTime;

    if (!finalVisitTime) {
      setErrorMsg("Please select your preferred visit time.");
      return false;
    }
    setErrorMsg("");
    return true;
  };

  const handleSubmit = async (channel: "all" | "whatsapp" | "email" = "all") => {
    if (!validate()) return;

    setLoading(true);
    setErrorMsg("");

    const finalVisitTime = isCustomTime
      ? customDate
        ? `${customDate} • ${customSlot}`
        : "Pending Confirmation"
      : preferredVisitTime;

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          project: projectInterest,
          preferredVisitTime: finalVisitTime,
          email: email.trim(),
          config: bhkConfig,
          notes: message.trim(),
          channel,
          source: "homepage_contact_section",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit enquiry.");
      }

      setSubmittedData({
        leadId: data.leadId,
        brochureUrl: data.brochureUrl,
        whatsappUrl: data.whatsappUrl,
        mailtoUrl: data.mailtoUrl,
        preferredVisitTime: finalVisitTime,
        project: projectInterest,
        name: name.trim(),
      });

      if (channel === "whatsapp" && data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank");
      }
      if (channel === "email" && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  const getCalendarUrl = () => {
    if (!submittedData) return "#";
    const title = encodeURIComponent(`Private Site Visit: ${submittedData.project} (${site.companyName})`);
    const details = encodeURIComponent(
      `Private architectural walkthrough at ${site.companyName} site atelier.\nLead ID: ${submittedData.leadId}\nContact: ${site.phone}`
    );
    const location = encodeURIComponent(`${site.officeAddress.fullAddress}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  const currentProjectObj = projects.find((p) => p.name === projectInterest) || projects[0];

  return (
    <section
      id="contact"
      className="relative bg-[#F3EEE4] text-[#0A1628] py-14 lg:py-20 overflow-hidden blueprint-grid-ivory border-t border-[#0A1628]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A1628]/15 pb-4 font-mono text-[13px] text-[#0A1628]/60">
          <div className="flex items-center space-x-3">
            <span className="text-[#7A5A22] font-bold">SECTION 06</span>
            <span className="hidden sm:inline">{"//"}</span>
            <span className="tracking-widest uppercase">
              ENQUIRY FORM
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-[#7A5A22] font-semibold">BY APPOINTMENT ONLY</span>
            <span className="uppercase">{site.officeAddress.city} PRIVATE CLIENT ATELIER</span>
          </div>
        </div>

        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-8 mb-8">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[#7A5A22] uppercase block font-semibold">
              SCHEDULE PRIVATE ENGAGEMENT
            </span>
            <Reveal
              as="h2"
              delay={0.1}
              duration={0.9}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#0A1628] font-normal tracking-tight leading-[1.08]"
            >
              Experience the spatial poetry <br />
              <span className="italic font-light text-[#7A5A22]">in person</span>.
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#0A1628]/70 leading-relaxed font-light">
              Our principal architects host private viewings at our {site.officeAddress.city} Design Studio and on-site experience pavilions by confirmed appointment.
            </p>
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Form & Direct Actions (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] p-6 sm:p-10 relative">
            {submittedData ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#B8924A]/20 border border-[#B8924A] flex items-center justify-center text-[#7A5A22]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider font-semibold">
                    INQUIRY REGISTERED SUCCESSFULLY
                  </span>
                  <h3 className="font-serif text-3xl text-[#0A1628]">
                    Thank You, {submittedData.name}
                  </h3>
                  <p className="text-sm text-[#0A1628]/75 max-w-md mx-auto">
                    Your appointment request for <strong>{submittedData.project}</strong> ({submittedData.preferredVisitTime}) is recorded. Our relationship director will reach out shortly.
                  </p>
                </div>

                {/* Ticket Details */}
                <div className="p-3.5 bg-[#F3EEE4] border border-[#1F3A5F]/20 text-left font-mono text-xs space-y-1.5 max-w-md mx-auto">
                  <div className="flex justify-between items-center text-[#7A5A22] font-bold">
                    <span>REF: {submittedData.leadId}</span>
                    <span className="text-[#0A1628]/50">RERA: {site.reraNumber}</span>
                  </div>
                  <div>• Project: {submittedData.project}</div>
                  <div>• Preferred Time: {submittedData.preferredVisitTime}</div>
                  <div>• We&apos;ll call you shortly to confirm your visit.</div>
                </div>

                {/* Direct Actions: Brochure Download + WhatsApp + Calendar */}
                <div className="space-y-2.5 max-w-md mx-auto pt-2">
                  <a
                    href={`/api/brochure?project=${encodeURIComponent(submittedData.project)}`}
                    download
                    className="w-full py-3 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Official Architectural Brochure (PDF)</span>
                  </a>

                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all"
                  >
                    <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
                    <span>Open WhatsApp Confirmation Chat</span>
                  </a>

                  <a
                    href={getCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 border border-[#1F3A5F]/20 hover:border-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-colors bg-[#FAF7F2]"
                  >
                    <Calendar className="w-4 h-4 text-[#7A5A22]" />
                    <span>Add Scheduled Visit to Google Calendar</span>
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="font-mono text-xs text-[#7A5A22] hover:underline uppercase tracking-wider"
                  >
                    ← Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit("all");
                }}
                className="space-y-4"
              >
                {errorMsg && (
                  <div className="p-3 bg-red-100 border border-red-300 text-red-800 text-xs font-mono flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider block font-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      suppressHydrationWarning
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Rajesh Deshmukh"
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider block font-semibold">
                      Contact Mobile *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-2.5 bg-[#EDE7DC] border border-r-0 border-[#0A1628]/20 text-xs font-mono text-[#0A1628]/70">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        suppressHydrationWarning
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Project & Configuration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider block font-semibold">
                      Project of Interest *
                    </label>
                    <select
                      value={projectInterest}
                      onChange={(e) => setProjectInterest(e.target.value)}
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3 py-2.5 text-xs sm:text-sm text-[#0A1628] focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                    >
                      {projects.map((proj) => (
                        <option key={proj.id} value={proj.name}>
                          {proj.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider block font-semibold">
                      Preferred Configuration
                    </label>
                    <select
                      value={bhkConfig}
                      onChange={(e) => setBhkConfig(e.target.value)}
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3 py-2.5 text-xs sm:text-sm text-[#0A1628] focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                    >
                      <option>2 BHK Comfort Suite</option>
                      <option>3 &amp; 3.5 BHK Premium Residences</option>
                      <option>4 &amp; 4.5 BHK Sky Mansions</option>
                      <option>5 BHK Courtyard Villa</option>
                      <option>Custom Penthouse Duplex</option>
                    </select>
                  </div>
                </div>

                {/* PREFERRED VISIT TIME WINDOW */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="font-mono text-[13px] text-[#7A5A22] uppercase tracking-wider block font-semibold flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Preferred Visit Window *</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCustomTime(!isCustomTime)}
                      className="font-mono text-[13px] text-[#7A5A22] hover:underline"
                    >
                      {isCustomTime ? "← Back to quick slots" : "Pick another date →"}
                    </button>
                  </div>

                  {!isCustomTime ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {quickSlots.map((slot) => {
                        const isSelected = preferredVisitTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => handleSelectSlot(slot)}
                            className={`text-left p-2 border font-mono text-[13px] transition-all ${isSelected
                                ? "border-[#B8924A] bg-[#B8924A]/15 text-[#0A1628] font-bold"
                                : "border-[#0A1628]/15 bg-[#EDE7DC]/40 hover:border-[#B8924A]/50 text-[#0A1628]/80"
                              }`}
                          >
                            <div className="flex items-center space-x-1.5">
                              <span
                                className={`w-2 h-2 rounded-full ${isSelected ? "bg-[#B8924A]" : "bg-transparent border border-[#0A1628]/30"
                                  }`}
                              />
                              <span className="truncate">{slot}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-2.5 bg-[#EDE7DC]/50 border border-[#0A1628]/15">
                      <div>
                        <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase block mb-1">
                          Date
                        </label>
                        <input
                          type="date"
                          value={customDate}
                          suppressHydrationWarning
                          onChange={(e) => {
                            setCustomDate(e.target.value);
                            setPreferredVisitTime(`${e.target.value} • ${customSlot}`);
                          }}
                          className="w-full bg-[#FAF7F2] border border-[#0A1628]/20 px-2.5 py-1.5 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase block mb-1">
                          Time Slot
                        </label>
                        <select
                          value={customSlot}
                          onChange={(e) => {
                            setCustomSlot(e.target.value);
                            setPreferredVisitTime(`${customDate || "Date TBD"} • ${e.target.value}`);
                          }}
                          className="w-full bg-[#FAF7F2] border border-[#0A1628]/20 px-2.5 py-1.5 text-xs font-mono"
                        >
                          <option>Morning (10:00 AM – 01:00 PM)</option>
                          <option>Afternoon (01:00 PM – 04:00 PM)</option>
                          <option>Evening (04:00 PM – 07:00 PM)</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* Email Address (Optional) */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider block">
                    Email Address (Optional — To Receive Official Brochure &amp; Invite)
                  </label>
                  {mounted ? (
                    <input
                      type="email"
                      value={email}
                      suppressHydrationWarning
                      autoComplete="off"
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. rajesh@example.com"
                      className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                    />
                  ) : (
                    <div className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 px-3.5 py-2 text-sm h-[38px]" />
                  )}
                </div>

                {/* Questions / Inquiries */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase tracking-wider block">
                    Specific Architectural Inquiries (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Inquire about Vastu orientations, floor plans, price brackets, or possession schedules..."
                    className="w-full bg-[#EDE7DC]/70 border border-[#0A1628]/20 p-2.5 text-xs text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono resize-none"
                  />
                </div>

                {/* Form Buttons */}
                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                    data-cursor="SUBMIT"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{loading ? "Recording Enquiry..." : "Schedule Site Walkthrough & Submit"}</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleSubmit("whatsapp")}
                      className="py-2.5 px-3 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all"
                      data-cursor="WHATSAPP"
                    >
                      <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
                      <span>Send to WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleSubmit("email")}
                      className="py-2.5 px-3 bg-[#EDE7DC] hover:bg-[#E2D9CC] border border-[#0A1628]/20 text-[#0A1628] font-mono text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-colors"
                      data-cursor="EMAIL"
                    >
                      <Mail className="w-4 h-4 text-[#7A5A22]" />
                      <span>Send via Email</span>
                    </button>
                  </div>
                </div>

                {/* Privacy & RERA */}
                <div className="flex items-center space-x-2 font-mono text-[13px] text-[#0A1628]/60 pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#7A5A22]" />
                  <span>Strict client privacy. MahaRERA: {site.reraNumber}</span>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Office Locations, Direct Click-to-Call & Brochure Download (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Brochure Download Box */}
            <div className="border border-[#B8924A] shadow-[0_16px_40px_-20px_rgba(184,146,74,0.3)] bg-[#FAF7F2] p-6 space-y-3 relative">
              <span className="font-mono text-[9px] text-[#7A5A22] tracking-widest uppercase block font-semibold">
                DOWNLOAD BROCHURE
              </span>
              <h3 className="font-serif text-2xl text-[#0A1628] font-normal">
                {currentProjectObj.name} Brochure
              </h3>
              <p className="text-xs text-[#0A1628]/70 leading-relaxed font-light">
                Download the official architectural portfolio including high-resolution CAD floor plans, structural specifications, and MahaRERA compliance notes.
              </p>
              <div className="pt-2">
                <a
                  href={`/brochures/${currentProjectObj.id}-brochure.pdf`}
                  download
                  className="w-full py-3 px-4 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-sm"
                  data-cursor="BROCHURE"
                >
                  <Download className="w-4 h-4 text-[#D4AF67]" />
                  <span>Download {currentProjectObj.name} PDF</span>
                </a>
              </div>
            </div>

            {/* Direct Click-to-Call Box */}
            <div className="border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#EDE7DC] p-6 space-y-3 font-mono text-xs">
              <span className="font-mono text-[9px] text-[#7A5A22] tracking-widest uppercase block font-semibold">
                CALL US
              </span>
              <div className="font-serif text-2xl text-[#0A1628]">
                Talk to our sales team
              </div>
              <p className="text-xs text-[#0A1628]/70 font-sans font-light">
                Immediate answers on availability, floor plans, and VIP walkthrough slots.
              </p>
              <div className="pt-2 space-y-2">
                {/* Click-to-Call Button */}
                <a
                  href={getPhoneTel()}
                  className="w-full py-3 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-sm"
                  data-cursor="CALL"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now: {site.phoneDisplay}</span>
                </a>

                {/* Direct WhatsApp Concierge */}
                <a
                  href={getWhatsAppUrl(`Hello ${site.companyName}, I would like to speak to a senior sales advisor regarding your projects.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all"
                  data-cursor="WHATSAPP"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
                  <span>Direct WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Corporate Atelier Address */}
            <div className="border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#EDE7DC] p-6 relative">
              <span className="font-mono text-[9px] text-[#7A5A22] tracking-widest uppercase block">
                {site.officeAddress.title.toUpperCase()} {"//"} {site.officeAddress.city.toUpperCase()}
              </span>
              <h3 className="font-serif text-xl text-[#0A1628] font-medium mt-1">
                {site.companyName} Corporate Office
              </h3>
              <p className="text-xs text-[#0A1628]/75 font-light mt-2 leading-relaxed">
                {site.officeAddress.fullAddress}
              </p>
              <div className="mt-3 pt-3 border-t border-[#0A1628]/10 font-mono text-[13px] text-[#0A1628]/70 flex items-center justify-between">
                <span>LAT {site.officeAddress.coordinates}</span>
                <span className="text-[#7A5A22] font-semibold">{site.officeTimings.split("(")[0]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
