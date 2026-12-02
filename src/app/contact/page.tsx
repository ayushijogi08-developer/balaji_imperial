"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Download,
  Calendar,
} from "lucide-react";
import { site, getPhoneTel, getEmailMailto } from "@/lib/site";
import { projects } from "@/lib/projects";
import HomeLoanCalculator from "@/components/HomeLoanCalculator";
import FooterMonumental from "@/components/FooterMonumental";

interface FormState {
  name: string;
  phone: string;
  email: string;
  project: string;
  config: string;
  preferredVisitTime: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  project?: string;
  preferredVisitTime?: string;
  message?: string;
}

// Reusable Floating Label Input
function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder = "",
  required = false,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isFloated = isFocused || Boolean(value && value.length > 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative pt-1.5">
      <div
        className={`relative border transition-all duration-200 bg-[#FBF8F2]/60 backdrop-blur-sm ${
          error
            ? "border-red-400/80 bg-red-950/20"
            : isFocused
            ? "border-[#B8924A] shadow-[0_0_15px_rgba(184,146,74,0.15)]"
            : "border-[#1F3A5F]/25 hover:border-[#1F3A5F]/30"
        }`}
      >
        {mounted ? (
          <input
            id={id}
            type={type}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e) => onChange(e.target.value)}
            placeholder={isFocused ? placeholder : ""}
            required={required}
            suppressHydrationWarning
            autoComplete="off"
            className="w-full bg-transparent px-3 pt-4 pb-1.5 text-sm text-[#0A1628] placeholder-[#F3EEE4]/30 focus:outline-none font-mono"
          />
        ) : (
          <div
            className="w-full bg-transparent px-3 pt-4 pb-1.5 text-sm font-mono h-[53px]"
            aria-hidden="true"
          />
        )}

        <label
          htmlFor={id}
          className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono tracking-wider uppercase select-none ${
            isFloated
              ? "top-1.5 text-xs text-[#7A5A22] font-semibold"
              : "top-4 text-xs text-[#0A1628]/60"
          }`}
        >
          {label} {required && <span className="text-[#7A5A22]">*</span>}
        </label>
      </div>

      {error && (
        <div className="flex items-center space-x-1 mt-1 text-[13px] font-mono text-red-400">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

// Reusable Floating Label Textarea
function FloatingTextarea({
  id,
  label,
  value,
  onChange,
  error,
  rows = 3,
  placeholder = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  rows?: number;
  placeholder?: string;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const isFloated = isFocused || Boolean(value && value.length > 0);

  return (
    <div className="relative pt-1.5">
      <div
        className={`relative border transition-all duration-200 bg-[#FBF8F2]/60 backdrop-blur-sm ${
          error
            ? "border-red-400/80 bg-red-950/20"
            : isFocused
            ? "border-[#B8924A] shadow-[0_0_15px_rgba(184,146,74,0.15)]"
            : "border-[#1F3A5F]/25 hover:border-[#1F3A5F]/30"
        }`}
      >
        <textarea
          id={id}
          rows={rows}
          value={value}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isFocused ? placeholder : ""}
          className="w-full bg-transparent px-4 pt-6 pb-2 text-sm sm:text-base text-[#0A1628] placeholder-[#F3EEE4]/30 focus:outline-none font-mono resize-none"
        />

        <label
          htmlFor={id}
          className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono tracking-wider uppercase select-none ${
            isFloated
              ? "top-1.5 text-xs text-[#7A5A22] font-semibold"
              : "top-4 text-xs text-[#0A1628]/60"
          }`}
        >
          {label}
        </label>
      </div>

      {error && (
        <div className="flex items-center space-x-1 mt-1 text-[13px] font-mono text-red-400">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    project: projects[0]?.name || "Imperial Heights",
    config: "3 BHK & 3.5 BHK Sky Suite",
    preferredVisitTime: "Tomorrow Morning (10:00 AM – 01:00 PM)",
    message: "",
  });

  const [isCustomTime, setIsCustomTime] = useState(false);
  const [customDate, setCustomDate] = useState("");
  const [customSlot, setCustomSlot] = useState("Morning (10:00 AM – 01:00 PM)");
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submittedType, setSubmittedType] = useState<"all" | "whatsapp" | "email" | null>(null);
  const [submittedLead, setSubmittedLead] = useState<{
    leadId: string;
    brochureUrl: string;
    whatsappUrl: string;
    mailtoUrl: string;
    project: string;
    preferredVisitTime: string;
    name: string;
  } | null>(null);

  const quickSlots = [
    "Tomorrow Morning (10:00 AM – 01:00 PM)",
    "Tomorrow Afternoon (02:00 PM – 05:00 PM)",
    "This Saturday (11:00 AM – 03:00 PM)",
    "This Sunday (11:00 AM – 03:00 PM)",
  ];

  // Validate form
  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formState.name.trim() || formState.name.trim().length < 2) {
      errs.name = "Full name is required (minimum 2 characters)";
    }

    const cleanPhone = formState.phone.replace(/[\s\-\+]/g, "");
    const phoneRegex = /^(?:91)?[6-9]\d{9}$/;
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      errs.phone = "Enter a valid 10-digit mobile number (e.g. 9876543210)";
    }

    const finalVisitTime = isCustomTime
      ? customDate
        ? `${customDate} • ${customSlot}`
        : ""
      : formState.preferredVisitTime;

    if (!finalVisitTime) {
      errs.preferredVisitTime = "Please select a preferred visit window";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const getEffectiveVisitTime = () => {
    return isCustomTime
      ? customDate
        ? `${customDate} • ${customSlot}`
        : "Pending Confirmation"
      : formState.preferredVisitTime;
  };

  // Dispatch enquiry to API (Google Sheet + local DB + WhatsApp / Email)
  const handleDispatch = async (channel: "all" | "whatsapp" | "email" = "all") => {
    if (!validate()) return;

    setLoading(true);
    const visitTime = getEffectiveVisitTime();

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name.trim(),
          phone: formState.phone.trim(),
          project: formState.project,
          preferredVisitTime: visitTime,
          email: formState.email.trim(),
          config: formState.config,
          notes: formState.message.trim(),
          channel,
          source: "contact_page_form",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit enquiry.");
      }

      setSubmittedLead({
        leadId: data.leadId,
        brochureUrl: data.brochureUrl,
        whatsappUrl: data.whatsappUrl,
        mailtoUrl: data.mailtoUrl,
        project: formState.project,
        preferredVisitTime: visitTime,
        name: formState.name.trim(),
      });
      setSubmittedType(channel);

      if (channel === "whatsapp" && data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank");
      }
      if (channel === "email" && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Error dispatching enquiry.");
    } finally {
      setLoading(false);
    }
  };

  const currentProjectObj =
    projects.find((p) => p.name === formState.project) || projects[0];

  const getCalendarUrl = () => {
    if (!submittedLead) return "#";
    const title = encodeURIComponent(`Site Walkthrough: ${submittedLead.project} (Balaji Imperial)`);
    const details = encodeURIComponent(
      `Private architectural walkthrough at Balaji Imperial site atelier.\nLead ID: ${submittedLead.leadId}\nContact: ${site.phone}`
    );
    const location = encodeURIComponent(`${site.officeAddress.fullAddress}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  return (
    <div className="relative bg-[#F3EEE4] text-[#0A1628] pt-[7.5rem] lg:pt-20 pb-6 selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* Top Architectural Datum Ruler */}
      <div className="w-full border-b border-[#1F3A5F]/20 py-2 px-4 sm:px-8 hidden items-center justify-between font-mono text-xs text-[#7A5A22]/70 uppercase tracking-[0.14em]">
        <span>CONTACT US</span>
        <span className="hidden md:inline">BY APPOINTMENT ONLY • MAHARERA: {site.reraNumber}</span>
        <span>LAT {site.officeAddress.coordinates}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 lg:pt-4">
        {/* Page Header */}
        <div className="border-b border-[#1F3A5F]/20 pb-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center space-x-2 font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BOOK A SITE VISIT</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-4xl text-[#0A1628] font-normal tracking-tight">
              Schedule Your Private <br />
              <span className="italic font-light text-[#7A5A22]">Architectural Walkthrough</span>
            </h1>
            <p className="hidden">
              Our principal builders host private consultations at our {site.officeAddress.city} Experience Atelier and on-site pavilions by appointment.
            </p>
          </div>
        </div>

        {/* SPLIT SCREEN LAYOUT: Left (Enquiry Form) / Right (Office Details & Google Map) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mt-4 sm:mt-5">
          
          {/* LEFT COLUMN: Enquiry Form with Animated Floating Labels & Validation (7 cols) */}
          <div className="lg:col-span-7 lg:col-start-1 border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-4 sm:p-6 relative">
            {/* CAD Corner Ticks */}
            <div className="hidden absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
            <div className="hidden absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
            <div className="hidden absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
            <div className="hidden absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

            {/* Header info */}
            <div className="flex items-center justify-between border-b border-[#1F3A5F]/25 pb-4 mb-6 font-mono text-xs">
              <span className="text-[#7A5A22] tracking-wider uppercase font-semibold">
                ENQUIRY FORM
              </span>
            </div>

            {submittedLead ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 mx-auto rounded-none border border-[#B8924A] bg-[#B8924A]/10 flex items-center justify-center text-[#7A5A22] shadow-[0_0_30px_rgba(184,146,74,0.3)]">
                  <CheckCircle2 className="w-8 h-8 text-[#7A5A22]" />
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-xs tracking-[0.16em] text-[#7A5A22] uppercase block font-semibold">
                    INQUIRY DISPATCHED SUCCESSFULLY
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#0A1628] font-normal">
                    Thank You, {submittedLead.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0A1628]/75 max-w-md mx-auto leading-relaxed pt-1">
                    Your site visit inquiry for <strong>{submittedLead.project}</strong> ({submittedLead.preferredVisitTime}) is recorded.
                  </p>
                </div>

                <div className="p-4 bg-[#F3EEE4] border border-[#1F3A5F]/25 max-w-md mx-auto font-mono text-xs text-[#0A1628]/80 text-left space-y-1.5">
                  <div className="text-[#7A5A22] font-semibold mb-2 flex justify-between">
                    <span>REF CODE: {submittedLead.leadId}</span>
                    <span className="text-[#0A1628]/50">RERA: {site.reraNumber}</span>
                  </div>
                  <div>• Project: {submittedLead.project}</div>
                  <div>• Preferred Window: {submittedLead.preferredVisitTime}</div>
                  <div>• Channel: {submittedType === "whatsapp" ? "WhatsApp Concierge" : submittedType === "email" ? "Corporate Email" : "Sales Desk"}</div>
                  <div>• We&apos;ll call you shortly to confirm your visit.</div>
                </div>

                {/* Next Actions: Brochure Download + WhatsApp + Calendar */}
                <div className="space-y-2.5 max-w-md mx-auto pt-2">
                  <a
                    href={`/api/brochure?project=${encodeURIComponent(submittedLead.project)}`}
                    download
                    className="w-full py-2.5 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Official Architectural Brochure (PDF)</span>
                  </a>

                  <a
                    href={submittedLead.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 w-full py-3 px-4 bg-[#25D366] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#22c35e] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open WhatsApp Confirmation Chat</span>
                  </a>

                  <a
                    href={getCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 w-full py-2.5 px-4 border border-[#1F3A5F]/25 text-[#0A1628] font-mono text-xs tracking-wider uppercase hover:border-[#B8924A] transition-colors bg-[#FAF7F2]"
                  >
                    <Calendar className="w-4 h-4 text-[#7A5A22]" />
                    <span>Add Scheduled Visit to Google Calendar</span>
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedLead(null);
                      setSubmittedType(null);
                    }}
                    className="px-6 py-2 border border-[#1F3A5F]/30 hover:border-[#B8924A] text-[#0A1628] font-mono text-xs tracking-wider uppercase transition-colors"
                  >
                    ← Send Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleDispatch("all");
                }}
                className="space-y-2.5"
              >
                {/* Name & Phone Fields with Animated Floating Labels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FloatingInput
                    id="client-name"
                    label="Full Name"
                    required
                    value={formState.name}
                    onChange={(val) => {
                      setFormState({ ...formState, name: val });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    error={errors.name}
                    placeholder="e.g. Dr. Rajesh Deshmukh"
                  />

                  <FloatingInput
                    id="client-phone"
                    label="Mobile Number"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(val) => {
                      setFormState({ ...formState, phone: val });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    error={errors.phone}
                    placeholder="e.g. 9876543210"
                  />
                </div>

                {/* Email Address (Optional) */}
                <FloatingInput
                  id="client-email"
                  label="Email (optional)"
                  type="email"
                  value={formState.email}
                  onChange={(val) => setFormState({ ...formState, email: val })}
                  placeholder="e.g. rajesh@example.com"
                />

                {/* Project & Configuration Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold">
                      Project of Interest *
                    </label>
                    <select
                      value={formState.project}
                      onChange={(e) => setFormState({ ...formState, project: e.target.value })}
                      className="w-full bg-[#FBF8F2]/90 border border-[#1F3A5F]/30 p-2.5 text-xs sm:text-sm text-[#0A1628] font-mono focus:outline-none focus:border-[#B8924A] transition-colors"
                    >
                      {projects.map((proj) => (
                        <option key={proj.id} value={proj.name} className="bg-[#F3EEE4] text-[#0A1628]">
                          {proj.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold">
                      Preferred Configuration
                    </label>
                    <select
                      value={formState.config}
                      onChange={(e) => setFormState({ ...formState, config: e.target.value })}
                      className="w-full bg-[#FBF8F2]/90 border border-[#1F3A5F]/30 p-2.5 text-xs sm:text-sm text-[#0A1628] font-mono focus:outline-none focus:border-[#B8924A] transition-colors"
                    >
                      <option className="bg-[#F3EEE4] text-[#0A1628]">2 BHK Comfort Suite</option>
                      <option className="bg-[#F3EEE4] text-[#0A1628]">3 &amp; 3.5 BHK Sky Suite</option>
                      <option className="bg-[#F3EEE4] text-[#0A1628]">4 &amp; 4.5 BHK Riverview Mansion</option>
                      <option className="bg-[#F3EEE4] text-[#0A1628]">5 BHK Signature Courtyard Villa</option>
                      <option className="bg-[#F3EEE4] text-[#0A1628]">Custom Penthouse Duplex</option>
                    </select>
                  </div>
                </div>

                {/* PREFERRED VISIT TIME WINDOW */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block font-semibold flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Visit Window *</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCustomTime(!isCustomTime)}
                      className="font-mono text-xs text-[#7A5A22] hover:underline whitespace-nowrap shrink-0 pl-2"
                    >
                      {isCustomTime ? "← Back to quick slots" : "Pick another date →"}
                    </button>
                  </div>

                  {!isCustomTime ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {quickSlots.map((slot) => {
                        const isSelected = formState.preferredVisitTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => {
                              setIsCustomTime(false);
                              setFormState({ ...formState, preferredVisitTime: slot });
                              if (errors.preferredVisitTime) setErrors({ ...errors, preferredVisitTime: undefined });
                            }}
                            className={`text-left p-2.5 border font-mono text-xs transition-all ${
                              isSelected
                                ? "border-[#B8924A] bg-[#B8924A]/15 text-[#0A1628] font-bold shadow-sm"
                                : "border-[#1F3A5F]/20 bg-[#F3EEE4]/60 hover:border-[#B8924A]/50 text-[#0A1628]/80"
                            }`}
                          >
                            <div className="flex items-center space-x-1.5">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  isSelected ? "bg-[#B8924A]" : "bg-transparent border border-[#0A1628]/30"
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
                          Select Date
                        </label>
                        <input
                          type="date"
                          value={customDate}
                          suppressHydrationWarning
                          onChange={(e) => {
                            setCustomDate(e.target.value);
                            setFormState({ ...formState, preferredVisitTime: `${e.target.value} • ${customSlot}` });
                          }}
                          className="w-full bg-[#FAF7F2] border border-[#1F3A5F]/20 px-2.5 py-1.5 text-xs font-mono"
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
                            setFormState({ ...formState, preferredVisitTime: `${customDate || "Date TBD"} • ${e.target.value}` });
                          }}
                          className="w-full bg-[#FAF7F2] border border-[#1F3A5F]/20 px-2.5 py-1.5 text-xs font-mono"
                        >
                          <option>Morning (10:00 AM – 01:00 PM)</option>
                          <option>Afternoon (01:00 PM – 04:00 PM)</option>
                          <option>Evening (04:00 PM – 07:00 PM)</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {errors.preferredVisitTime && (
                    <div className="flex items-center space-x-1 mt-1 text-[13px] font-mono text-red-500">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.preferredVisitTime}</span>
                    </div>
                  )}
                </div>

                {/* Message Field with Animated Floating Label */}
                <FloatingTextarea
                  id="client-message"
                  label="Questions or floor preferences (optional)"
                  rows={1}
                  value={formState.message}
                  onChange={(val) => setFormState({ ...formState, message: val })}
                  placeholder="Inquire about Vastu orientation, possession dates, floor levels, or payment milestones..."
                />

                {/* Submission Buttons */}
                <div className="pt-2 space-y-2.5">
                  {/* Primary Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(184,146,74,0.25)] disabled:opacity-50"
                    data-cursor="SUBMIT"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{loading ? "Recording Enquiry..." : "Schedule Site Walkthrough & Submit"}</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Secondary Button: WhatsApp Direct */}
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleDispatch("whatsapp")}
                      className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-sm"
                      data-cursor="WHATSAPP"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send to WhatsApp</span>
                    </button>

                    {/* Secondary Button: Email Direct */}
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleDispatch("email")}
                      className="w-full py-3 px-4 bg-[#EDE7DC] hover:bg-[#E2D9CC] border border-[#1F3A5F]/20 text-[#0A1628] font-mono text-xs tracking-wider uppercase font-semibold flex items-center justify-center space-x-2 transition-all"
                      data-cursor="EMAIL"
                    >
                      <Send className="w-4 h-4 text-[#7A5A22]" />
                      <span>Send via Email</span>
                    </button>
                  </div>

                  {/* Privacy & MahaRERA note */}
                  <div className="flex items-center justify-between text-xs font-mono text-[#0A1628]/50 pt-2 border-t border-[#1F3A5F]/20">
                    <span className="flex items-center space-x-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#7A5A22]" />
                      <span>Confidentiality guaranteed. No spam.</span>
                    </span>
                    <span>MahaRERA: {site.reraNumber}</span>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: Office Address, Phone, Timings, Google Map (5 cols) */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 space-y-6">
            
            {/* 1. Direct Brochure Download Card */}
            <div className="border border-[#B8924A] shadow-[0_16px_40px_-20px_rgba(184,146,74,0.3)] bg-[#FAF7F2] p-4 space-y-2 relative">
              <span className="font-mono text-[9px] text-[#7A5A22] tracking-widest uppercase block font-semibold">
                DOWNLOAD BROCHURE
              </span>
              <h3 className="font-serif text-2xl text-[#0A1628] font-normal">
                {currentProjectObj.name} Brochure
              </h3>
              <p className="text-xs text-[#0A1628]/70 leading-relaxed font-light">
                Directly download the official municipal CAD layouts, room dimensions, structural specifications, and MahaRERA compliance certificate.
              </p>
              <div className="pt-2 space-y-2">
                <a
                  href={`/brochures/${currentProjectObj.id}-brochure.pdf`}
                  download
                  className="w-full py-3 px-4 bg-[#0A1628] hover:bg-[#16243A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-sm"
                  data-cursor="BROCHURE"
                >
                  <Download className="w-4 h-4 text-[#D4AF67]" />
                  <span>Download {currentProjectObj.name} PDF</span>
                </a>

                <a
                  href="/brochures/balaji-imperial-corporate-brochure.pdf"
                  download
                  className="w-full py-2 px-3 border border-[#1F3A5F]/20 hover:border-[#B8924A] text-[#0A1628] font-mono text-[13px] tracking-wider uppercase flex items-center justify-center space-x-2 transition-colors bg-[#F3EEE4]"
                >
                  <Download className="w-3.5 h-3.5 text-[#7A5A22]" />
                  <span>Download Company Brochure</span>
                </a>
              </div>
            </div>

            {/* 2. Direct Click-to-Call Card */}
            <div className="border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#EDE7DC] p-4 space-y-2 font-mono text-xs">
              <span className="font-mono text-[9px] text-[#7A5A22] tracking-widest uppercase block font-semibold">
                CALL US
              </span>
              <div className="font-serif text-2xl text-[#0A1628]">
                Talk to our sales team
              </div>
              <p className="text-xs text-[#0A1628]/70 font-sans font-light">
                Immediate answers on availability, pricing, floor plans, and VIP walkthrough slots.
              </p>
              <div className="pt-2 space-y-2">
                <a
                  href={getPhoneTel()}
                  className="w-full py-3 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-sm"
                  data-cursor="CALL"
                >
                  <Phone className="w-4 h-4" />
                  <span>Mangesh Kalbande: {site.phoneDisplay}</span>
                </a>
                <a
                  href="tel:+917447570999"
                  className="w-full py-3 px-4 border border-[#1F3A5F]/30 hover:border-[#B8924A] bg-[#FAF7F2] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all"
                  data-cursor="CALL"
                >
                  <Phone className="w-4 h-4 text-[#7A5A22]" />
                  <span>Swarup Shinde: +91 74475 70999</span>
                </a>
              </div>
              <div className="pt-3 border-t border-[#1F3A5F]/20 text-xs font-mono text-[#0A1628]/75">
                <span className="text-[#7A5A22] uppercase tracking-wider block font-semibold">Legal Advisor</span>
                <span>Adv. Akshaya Vijay Kothale, LL.M.</span>
              </div>
            </div>

            {/* 3. Office Headquarters Address & Timings Card */}
            <div className="border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-4 relative space-y-3">
              <div className="flex items-center justify-between border-b border-[#1F3A5F]/25 pb-3 font-mono text-xs text-[#7A5A22]">
                <span className="uppercase tracking-wider font-semibold">
                  {site.officeAddress.title}
                </span>
                <span>{site.officeAddress.city.toUpperCase()}</span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                {/* Physical Address */}
                <div className="flex items-start space-x-3 text-[#0A1628]/85">
                  <MapPin className="w-4 h-4 text-[#7A5A22] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0A1628] block font-serif text-base font-normal">
                      {site.companyName} Corporate Atelier
                    </strong>
                    <div className="text-xs text-[#0A1628]/75 font-light pt-0.5">
                      {site.officeAddress.line1}, {site.officeAddress.line2}
                    </div>
                    <div className="text-xs text-[#0A1628]/75 font-light">
                      {site.officeAddress.city}, {site.officeAddress.state} — {site.officeAddress.pincode}
                    </div>
                    <div className="font-mono text-xs text-[#7A5A22] pt-1">
                      COORDINATES: {site.officeAddress.coordinates}
                    </div>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start space-x-3 text-[#0A1628]/85 pt-2 border-t border-[#1F3A5F]/20">
                  <Clock className="w-4 h-4 text-[#7A5A22] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-xs text-[#7A5A22] uppercase tracking-wider block">
                      STUDIO &amp; SITE HOURS
                    </span>
                    <span className="text-xs text-[#0A1628]/90 block pt-0.5 font-light">
                      {site.officeTimings}
                    </span>
                    <span className="font-mono text-xs text-[#0A1628]/50 block">
                      Sunday: Private client appointments by prior confirmation
                    </span>
                  </div>
                </div>

                {/* Telephony & Email Links */}
                <div className="space-y-2.5 pt-2 border-t border-[#1F3A5F]/20 font-mono text-xs">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-3.5 h-3.5 text-[#7A5A22]" />
                    <a
                      href={getPhoneTel()}
                      className="text-[#0A1628] hover:text-[#B8924A] transition-colors font-semibold"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-3.5 h-3.5 text-[#7A5A22]" />
                    <a
                      href={getEmailMailto()}
                      className="text-[#0A1628] hover:text-[#B8924A] transition-colors"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Secondary Office Liaison */}
              {site.secondaryOffice && (
                <div className="pt-4 border-t border-[#1F3A5F]/20 text-xs font-mono space-y-1">
                  <span className="text-[#7A5A22] text-xs tracking-wider uppercase block">
                    {site.secondaryOffice.title}
                  </span>
                  <div className="text-[#0A1628]/70 text-[13px]">
                    {site.secondaryOffice.fullAddress}
                  </div>
                  <div className="text-[#0A1628]/50 text-xs">
                    LAT: {site.secondaryOffice.coordinates}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 2. Embedded Google Map with CAD Styling */}
          <div className="lg:col-span-7 lg:col-start-1 border border-[#0A1628]/10 shadow-[0_24px_60px_-32px_rgba(10,22,40,0.28)] bg-[#FAF7F2] p-3 relative space-y-2">
            <div className="flex items-center justify-between font-mono text-xs text-[#7A5A22] px-1">
              <span>CAD GEODETIC MAP // LAT {site.officeAddress.coordinates}</span>
              <a
                href={site.officeAddress.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1 hover:text-[#D4AF67] underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>

            {/* Responsive Google Map Embed */}
            <div className="relative aspect-[16/8] w-full border border-[#1F3A5F]/25 overflow-hidden bg-[#F3EEE4]">
              <iframe
                title="Balaji Imperial Office Google Map"
                src="https://maps.google.com/maps?q=19.1383,77.3210&hl=en&z=14&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(95%)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Blueprint Crosshairs Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-8 h-8 rounded-full border border-[#B8924A]/80 flex items-center justify-center animate-pulse">
                  <div className="w-2 h-2 bg-[#B8924A] rounded-full" />
                </div>
              </div>

              <div className="absolute bottom-2 left-2 bg-[#F3EEE4]/90 border border-[#B8924A]/60 px-2 py-0.5 font-mono text-xs text-[#7A5A22] pointer-events-none">
                {site.officeAddress.city.toUpperCase()} ATELIER PIN
              </div>
            </div>
          </div>
        </div>

        {/* INTEGRATED HOME LOAN EMI CALCULATOR SECTION */}
        <section className="mt-12 pt-10 border-t border-[#1F3A5F]/20">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-6">
            <span className="font-mono text-xs text-[#7A5A22] tracking-[0.16em] uppercase font-semibold block">
              HOME LOAN
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#0A1628] font-normal tracking-tight">
              Home Loan EMI Calculator
            </h2>
            <p className="text-xs sm:text-sm text-[#0A1628]/70 font-light leading-relaxed">
              Check your monthly EMI. Change the loan amount, interest rate and number of years to see what fits your budget.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <HomeLoanCalculator />
          </div>
        </section>
      </div>

      {/* Monumental Footer */}
      <div className="mt-12">
        <FooterMonumental />
      </div>
    </div>
  );
}
