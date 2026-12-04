"use client";

import React, { useState, useEffect } from "react";
import { useEnquiry } from "@/components/EnquiryContext";
import { site, getPhoneTel } from "@/lib/site";
import { projects } from "@/lib/projects";
import {
  X,
  Phone,
  MessageSquare,
  Send,
  Calendar,
  Clock,
  Download,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function EnquiryModal() {
  const { isOpen, options, closeEnquiryModal } = useEnquiry();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState(options.project || projects[0]?.name);
  const [config, setConfig] = useState("3 BHK Premium Residence");
  const [preferredVisitTime, setPreferredVisitTime] = useState(
    "Tomorrow Morning (10:00 AM – 01:00 PM)"
  );
  const [isCustomTime, setIsCustomTime] = useState(false);
  const [customDate, setCustomDate] = useState("");
  const [customSlot, setCustomSlot] = useState("Morning (10:00 AM – 01:00 PM)");
  const [notes, setNotes] = useState("");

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

  // Sync project & mode when options change
  useEffect(() => {
    if (options.project) {
      setProject(options.project);
    }
    setErrorMsg("");
    setSubmittedData(null);
  }, [options]);

  // Handle ESC key to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiryModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeEnquiryModal]);

  if (!isOpen) return null;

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
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return false;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return false;
    }
    if (!project) {
      setErrorMsg("Please select a project of interest.");
      return false;
    }
    const finalVisitTime = isCustomTime
      ? customDate
        ? `${customDate} • ${customSlot}`
        : "Pending Confirmation"
      : preferredVisitTime;

    if (!finalVisitTime) {
      setErrorMsg("Please select your preferred visit time window.");
      return false;
    }
    setErrorMsg("");
    return true;
  };

  const submitEnquiry = async (channel: "all" | "whatsapp" | "email" = "all") => {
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
          project,
          preferredVisitTime: finalVisitTime,
          email: email.trim(),
          config,
          notes: notes.trim(),
          channel,
          source: `modal_${options.mode || "visit"}`,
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
        project,
        name: name.trim(),
      });

      // Auto trigger download if in brochure mode
      if (options.mode === "brochure" && data.brochureUrl) {
        const link = document.createElement("a");
        link.href = data.brochureUrl;
        link.download = `${project.replace(/[^a-zA-Z0-9]/g, "-")}-Brochure.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      // If user specifically clicked WhatsApp
      if (channel === "whatsapp" && data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank");
      }

      // If user specifically clicked Email
      if (channel === "email" && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Network error. Please try calling directly.");
    } finally {
      setLoading(false);
    }
  };

  const getCalendarUrl = () => {
    if (!submittedData) return "#";
    const title = encodeURIComponent(`Private Site Visit: ${submittedData.project} (${site.companyName})`);
    const details = encodeURIComponent(
      `Private architectural walkthrough and floor plan consultation at ${site.companyName} site atelier.\nLead ID: ${submittedData.leadId}\nContact: ${site.phone}`
    );
    const location = encodeURIComponent(`${site.officeAddress.fullAddress}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[130] bg-[#0A1628]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] border border-[#B8924A]/40 text-[#0A1628] shadow-[0_25px_70px_rgba(10,22,40,0.45)] my-8 overflow-hidden">
        {/* CAD Blueprint Frame Accent Lines */}
        <div className="hidden absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
        <div className="hidden absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
        <div className="hidden absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
        <div className="hidden absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#1F3A5F]/20 bg-[#F3EEE4] font-mono text-xs">
          <div className="flex items-center space-x-2.5">
            <span className="w-2 h-2 rounded-full bg-[#B8924A] animate-pulse" />
            <span className="text-[#7A5A22] font-bold tracking-wider uppercase">
              {options.mode === "brochure"
                ? "INSTANT BROCHURE & CAD DISPATCH"
                : options.mode === "callback"
                  ? "VIP DIRECT CALL DISPATCH"
                  : "PRIVATE SITE WALKTHROUGH ENQUIRY"}
            </span>
          </div>

          <button
            onClick={closeEnquiryModal}
            className="p-1 border border-[#1F3A5F]/20 hover:border-[#B8924A] text-[#0A1628] hover:text-[#B8924A] transition-colors"
            aria-label="Close Enquiry Dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
          {submittedData ? (
            /* SUCCESS STATE */
            <div className="py-6 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#B8924A]/15 border border-[#B8924A] flex items-center justify-center text-[#7A5A22] shadow-[0_0_30px_rgba(184,146,74,0.3)]">
                <CheckCircle2 className="w-8 h-8 text-[#7A5A22]" />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs tracking-[0.2em] text-[#7A5A22] uppercase block font-semibold">
                  ENQUIRY CONFIRMED &amp; DISPATCHED
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-normal">
                  Thank You, {submittedData.name}
                </h3>
                <p className="text-sm text-[#0A1628]/75 max-w-md mx-auto leading-relaxed">
                  Your private visit request for <strong>{submittedData.project}</strong> has been assigned to our Private Client Director.
                </p>
              </div>

              {/* Lead Summary Ticket */}
              <div className="p-4 bg-[#F3EEE4] border border-[#1F3A5F]/20 text-left font-mono text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between items-center text-[#7A5A22] font-bold border-b border-[#1F3A5F]/15 pb-1.5">
                  <span>REF CODE: {submittedData.leadId}</span>
                  <span className="text-[#0A1628]/50">MahaRERA: {site.reraNumber}</span>
                </div>
                <div className="text-[#0A1628]/80">• Project: <strong>{submittedData.project}</strong></div>
                <div className="text-[#0A1628]/80">• Preferred Window: <strong>{submittedData.preferredVisitTime}</strong></div>
                <div className="text-[#0A1628]/80">• Destination: Google Sheet Ledger &amp; Atelier Desk</div>
              </div>

              {/* Next Action Buttons: Download PDF + WhatsApp + Calendar */}
              <div className="space-y-3 max-w-md mx-auto pt-2">
                {/* 1. Real Brochure Download Button */}
                <a
                  href={`/api/brochure?project=${encodeURIComponent(submittedData.project)}`}
                  download
                  className="w-full py-3.5 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(184,146,74,0.25)]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Official Architectural Brochure (PDF)</span>
                </a>

                {/* 2. Open WhatsApp */}
                <a
                  href={submittedData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF67]" />
                  <span>Open WhatsApp Confirmation Chat</span>
                </a>

                {/* 3. Add to Calendar */}
                <a
                  href={getCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 border border-[#1F3A5F]/20 hover:border-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-colors"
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
                  ← Submit another enquiry
                </button>
              </div>
            </div>
          ) : (
            /* FORM STATE */
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (options.mode === "brochure") submitEnquiry("all");
              }}
              className="space-y-5"
            >
              {/* Header Title & Pitch */}
              <div className="space-y-1">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#0A1628] font-normal">
                  {options.mode === "brochure"
                    ? "Download Complete CAD Brochure & Pricing"
                    : options.mode === "callback"
                      ? "Connect Directly with Principal Builders"
                      : "Experience The Sanctuary In Person"}
                </h2>
                <p className="text-xs sm:text-sm text-[#0A1628]/70 font-light">
                  {options.mode === "brochure"
                    ? "Receive official high-res CAD layouts, carpet areas, and MahaRERA documentation."
                    : "Confirm your appointment for a private walkthrough with our architectural directors."}
                </p>
              </div>

              {/* Error Message */}
              {errorMsg && (
                <div className="p-3 bg-red-100 border border-red-300 text-red-800 text-xs font-mono flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Name & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    suppressHydrationWarning
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Rajesh Deshmukh"
                    className="w-full bg-[#F3EEE4] border border-[#1F3A5F]/20 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold">
                    Mobile Number *
                  </label>
                  <div className="relative flex">
                    <span className="inline-flex items-center px-3 bg-[#EDE7DC] border border-r-0 border-[#1F3A5F]/20 text-xs font-mono text-[#0A1628]/70">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      suppressHydrationWarning
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full bg-[#F3EEE4] border border-[#1F3A5F]/20 px-3.5 py-2.5 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Project & Configuration Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold">
                    Project of Interest *
                  </label>
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full bg-[#F3EEE4] border border-[#1F3A5F]/20 px-3.5 py-2.5 text-xs sm:text-sm text-[#0A1628] focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} · {p.status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold">
                    Preferred Configuration
                  </label>
                  <select
                    value={config}
                    onChange={(e) => setConfig(e.target.value)}
                    className="w-full bg-[#F3EEE4] border border-[#1F3A5F]/20 px-3.5 py-2.5 text-xs sm:text-sm text-[#0A1628] focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                  >
                    <option>2 BHK Comfort Suite</option>
                    <option>3 BHK Premium Residence</option>
                    <option>4 BHK Riverview Sky Mansion</option>
                    <option>5 BHK Courtyard Villa</option>
                    <option>Penthouse Duplex</option>
                  </select>
                </div>
              </div>

              {/* PREFERRED VISIT TIME: Key Requirement */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Preferred Visit Window *</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsCustomTime(!isCustomTime)}
                    className="font-mono text-[13px] text-[#7A5A22] hover:underline"
                  >
                    {isCustomTime ? "← Quick Slots" : "Pick Specific Date →"}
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
                          className={`text-left p-2.5 border font-mono text-xs transition-all ${isSelected
                              ? "border-[#B8924A] bg-[#B8924A]/15 text-[#0A1628] font-bold shadow-sm"
                              : "border-[#1F3A5F]/15 bg-[#F3EEE4] hover:border-[#B8924A]/50 text-[#0A1628]/80"
                            }`}
                        >
                          <div className="flex items-center space-x-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${isSelected ? "bg-[#B8924A]" : "bg-transparent border border-[#0A1628]/30"
                                }`}
                            />
                            <span className="leading-snug">{slot}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-[#F3EEE4] border border-[#1F3A5F]/20">
                    <div>
                      <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase block mb-1">
                        Select Visit Date
                      </label>
                      <input
                        type="date"
                        value={customDate}
                        suppressHydrationWarning
                        onChange={(e) => {
                          setCustomDate(e.target.value);
                          setPreferredVisitTime(`${e.target.value} • ${customSlot}`);
                        }}
                        className="w-full bg-[#FAF7F2] border border-[#1F3A5F]/20 px-3 py-2 text-xs font-mono text-[#0A1628]"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[13px] text-[#0A1628]/70 uppercase block mb-1">
                        Select Time Window
                      </label>
                      <select
                        value={customSlot}
                        onChange={(e) => {
                          setCustomSlot(e.target.value);
                          setPreferredVisitTime(`${customDate || "Date TBD"} • ${e.target.value}`);
                        }}
                        className="w-full bg-[#FAF7F2] border border-[#1F3A5F]/20 px-3 py-2 text-xs font-mono text-[#0A1628]"
                      >
                        <option>Morning (10:00 AM – 01:00 PM)</option>
                        <option>Afternoon (01:00 PM – 04:00 PM)</option>
                        <option>Evening (04:00 PM – 07:00 PM)</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Email (Optional) */}
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-[#0A1628]/70 uppercase tracking-wider block">
                  Email Address (Optional — To Receive Digital Brochure Set)
                </label>
                <input
                  type="email"
                  value={email}
                  suppressHydrationWarning
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rajesh@example.com"
                  className="w-full bg-[#F3EEE4] border border-[#1F3A5F]/20 px-3.5 py-2 text-sm text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono"
                />
              </div>

              {/* Inquiries / Notes (Optional) */}
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-[#0A1628]/70 uppercase tracking-wider block">
                  Specific Architectural Questions / Vastu Requirements (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Inquire about high-rise floor availability, payment schedule, or parking slots..."
                  className="w-full bg-[#F3EEE4] border border-[#1F3A5F]/20 p-2.5 text-xs text-[#0A1628] placeholder-[#0A1628]/40 focus:outline-none focus:border-[#B8924A] transition-colors font-mono resize-none"
                />
              </div>

              {/* Submission Channels: Primary + WhatsApp + Email */}
              <div className="pt-2 space-y-3">
                {options.mode === "brochure" && (
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_4px_20px_rgba(184,146,74,0.3)] disabled:opacity-50"
                    data-cursor="SUBMIT"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>
                      {loading
                        ? "Recording Enquiry..."
                        : options.mode === "brochure"
                          ? "Submit & Unlock PDF Brochure Now"
                          : "Confirm Private Visit & Submit"}
                    </span>
                  </button>
                )}

                {/* Direct Alternative Channels: WhatsApp & Email Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => submitEnquiry("whatsapp")}
                    className="min-h-[48px] py-2.5 px-3 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_4px_20px_rgba(184,146,74,0.3)]"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => submitEnquiry("email")}
                    className="min-h-[48px] py-2.5 px-3 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-colors bg-[#F3EEE4]"
                  >
                    <Send className="w-4 h-4 text-[#7A5A22]" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </div>

              {/* CLICK-TO-CALL HIGHLIGHT IN MODAL */}
              <div className="pt-3 border-t border-[#1F3A5F]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center space-x-2 text-[#0A1628]/60">
                  <ShieldCheck className="w-4 h-4 text-[#7A5A22]" />
                  <span>MahaRERA: {site.reraNumber}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[#0A1628]/60">Prefer to call?</span>
                  <a
                    href={getPhoneTel()}
                    className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-[#F3EEE4] hover:bg-[#B8924A]/20 border border-[#B8924A] text-[#7A5A22] font-bold rounded-none transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{site.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
