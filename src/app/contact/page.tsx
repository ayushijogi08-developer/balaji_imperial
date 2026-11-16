"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { site, getWhatsAppUrl, getPhoneTel, getEmailMailto } from "@/lib/site";
import { projects } from "@/lib/projects";
import HomeLoanCalculator from "@/components/HomeLoanCalculator";
import FooterMonumental from "@/components/FooterMonumental";

interface FormState {
  name: string;
  phone: string;
  email: string;
  project: string;
  config: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  project?: string;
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
  const [isFocused, setIsFocused] = useState(false);
  const isFloated = isFocused || Boolean(value && value.length > 0);

  return (
    <div className="relative pt-3">
      <div
        className={`relative border transition-all duration-200 bg-[#0E1E36]/60 backdrop-blur-sm ${
          error
            ? "border-red-400/80 bg-red-950/20"
            : isFocused
            ? "border-[#B8924A] shadow-[0_0_15px_rgba(184,146,74,0.15)]"
            : "border-[#1F3A5F]/60 hover:border-[#1F3A5F]"
        }`}
      >
        <input
          id={id}
          type={type}
          value={value}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isFocused ? placeholder : ""}
          required={required}
          className="w-full bg-transparent px-4 pt-5 pb-2 text-sm sm:text-base text-[#F3EEE4] placeholder-[#F3EEE4]/30 focus:outline-none font-mono"
        />

        <label
          htmlFor={id}
          className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono tracking-wider uppercase select-none ${
            isFloated
              ? "top-1.5 text-[9px] text-[#B8924A] font-semibold"
              : "top-4 text-xs text-[#F3EEE4]/60"
          }`}
        >
          {label} {required && <span className="text-[#B8924A]">*</span>}
        </label>
      </div>

      {error && (
        <div className="flex items-center space-x-1 mt-1 text-[11px] font-mono text-red-400">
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
    <div className="relative pt-3">
      <div
        className={`relative border transition-all duration-200 bg-[#0E1E36]/60 backdrop-blur-sm ${
          error
            ? "border-red-400/80 bg-red-950/20"
            : isFocused
            ? "border-[#B8924A] shadow-[0_0_15px_rgba(184,146,74,0.15)]"
            : "border-[#1F3A5F]/60 hover:border-[#1F3A5F]"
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
          className="w-full bg-transparent px-4 pt-6 pb-2 text-sm sm:text-base text-[#F3EEE4] placeholder-[#F3EEE4]/30 focus:outline-none font-mono resize-none"
        />

        <label
          htmlFor={id}
          className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono tracking-wider uppercase select-none ${
            isFloated
              ? "top-1.5 text-[9px] text-[#B8924A] font-semibold"
              : "top-4 text-xs text-[#F3EEE4]/60"
          }`}
        >
          {label}
        </label>
      </div>

      {error && (
        <div className="flex items-center space-x-1 mt-1 text-[11px] font-mono text-red-400">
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
    project: projects[0]?.name || "Imperial Heights (Sample)",
    config: "3 BHK & 3.5 BHK Sky Suite",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedType, setSubmittedType] = useState<"whatsapp" | "email" | null>(null);

  // Validate form
  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formState.name.trim() || formState.name.trim().length < 2) {
      errs.name = "Full name is required (minimum 2 characters)";
    }

    const cleanPhone = formState.phone.replace(/[\s\-\+]/g, "");
    // Check for valid Indian phone number (10 digits, starts with 6, 7, 8, or 9)
    const phoneRegex = /^(?:91)?[6-9]\d{9}$/;
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      errs.phone = "Enter a valid 10-digit mobile number (e.g. 9876543210)";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Build inquiry text
  const buildInquiryText = (): string => {
    return (
      `Hello ${site.companyName},\n\n` +
      `I am requesting a private architectural consultation & site walkthrough.\n\n` +
      `• Name: ${formState.name}\n` +
      `• Phone: ${formState.phone}\n` +
      `• Project: ${formState.project}\n` +
      `• Preferred Configuration: ${formState.config}\n` +
      (formState.email ? `• Email: ${formState.email}\n` : "") +
      (formState.message ? `• Inquiries: ${formState.message}\n` : "") +
      `\nPlease contact me with official CAD floor plans, brochure, and private site visit slots.`
    );
  };

  // Send to WhatsApp
  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildInquiryText();
    const url = getWhatsAppUrl(message);
    window.open(url, "_blank");
    setSubmittedType("whatsapp");
  };

  // Send to Email
  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      `Private VIP Inquiry: ${formState.project} (${formState.name})`
    );
    const body = encodeURIComponent(buildInquiryText());
    const mailtoUrl = `mailto:${site.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
    setSubmittedType("email");
  };

  return (
    <div className="relative min-h-screen bg-[#0A1628] text-[#F3EEE4] pt-24 sm:pt-28 pb-16 blueprint-grid-dark grain-overlay selection:bg-[#B8924A] selection:text-[#0A1628]">
      {/* Top Architectural Datum Ruler */}
      <div className="w-full border-b border-[#1F3A5F]/40 py-2 px-4 sm:px-8 flex items-center justify-between font-mono text-[9px] text-[#B8924A]/70 uppercase tracking-widest">
        <span>ARCHITECTURAL CONCIERGE // CONFIDENTIAL DISPATCH</span>
        <span className="hidden md:inline">BY APPOINTMENT ONLY • MAHARERA: {site.reraNumber}</span>
        <span>LAT {site.officeAddress.coordinates}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Page Header */}
        <div className="border-b border-[#1F3A5F]/40 pb-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center space-x-2 font-mono text-xs text-[#B8924A] tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PRIVATE RESIDENTIAL CONCIERGE</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#F3EEE4] font-normal tracking-tight">
              Schedule Your Private <br />
              <span className="italic font-light text-[#B8924A]">Architectural Walkthrough</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#F3EEE4]/70 font-light leading-relaxed pt-2">
              Our principal builders host private consultations at our {site.officeAddress.city} Experience Atelier and on-site pavilions by appointment.
            </p>
          </div>
        </div>

        {/* SPLIT SCREEN LAYOUT: Left (Enquiry Form) / Right (Office Details & Google Map) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mt-12 sm:mt-16">
          
          {/* LEFT COLUMN: Enquiry Form with Animated Floating Labels & Validation (7 cols) */}
          <div className="lg:col-span-7 border border-[#1F3A5F]/70 bg-[#0E1E36]/40 p-6 sm:p-10 backdrop-blur-md relative shadow-2xl">
            {/* CAD Corner Ticks */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#B8924A]" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#B8924A]" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#B8924A]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#B8924A]" />

            {/* Header info */}
            <div className="flex items-center justify-between border-b border-[#1F3A5F]/50 pb-4 mb-8 font-mono text-xs">
              <span className="text-[#B8924A] tracking-wider uppercase font-semibold">
                CONFIDENTIAL ENQUIRY FORM
              </span>
              <span className="text-[#F3EEE4]/50 text-[10px]">
                DISPATCH TO WHATSAPP &amp; EMAIL
              </span>
            </div>

            {submittedType ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 mx-auto rounded-none border border-[#B8924A] bg-[#B8924A]/10 flex items-center justify-center text-[#B8924A] shadow-[0_0_30px_rgba(184,146,74,0.3)]">
                  <CheckCircle2 className="w-8 h-8 text-[#B8924A]" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#B8924A] uppercase block">
                    INQUIRY DISPATCHED SUCCESSFULLY
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#F3EEE4] font-normal">
                    Thank You, {formState.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F3EEE4]/75 max-w-md mx-auto leading-relaxed pt-1">
                    Your inquiry for <strong>{formState.project}</strong> has been received by our Private Client Director. We will contact you within 4 business hours.
                  </p>
                </div>

                <div className="p-4 bg-[#0A1628] border border-[#1F3A5F]/60 max-w-md mx-auto font-mono text-xs text-[#F3EEE4]/80 text-left space-y-1.5">
                  <div className="text-[#B8924A] font-semibold mb-2">DISPATCH REFERENCE // REF-{Date.now().toString().slice(-6)}</div>
                  <div>• Project: {formState.project}</div>
                  <div>• Phone: {formState.phone}</div>
                  <div>• Configuration: {formState.config}</div>
                  <div>• Channel: {submittedType === "whatsapp" ? "WhatsApp Concierge" : "Corporate Email"}</div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => setSubmittedType(null)}
                    className="px-6 py-2.5 border border-[#1F3A5F] hover:border-[#B8924A] text-[#F3EEE4] font-mono text-xs tracking-wider uppercase transition-colors"
                  >
                    Edit / Send Another Request
                  </button>

                  <a
                    href={getWhatsAppUrl(`Hello Balaji Imperial, following up on my inquiry for ${formState.project}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 px-6 py-2.5 bg-[#25D366] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#22c35e] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            ) : (
              <form className="space-y-5">
                {/* Name & Phone Fields with Animated Floating Labels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  label="Email Address (Optional)"
                  type="email"
                  value={formState.email}
                  onChange={(val) => setFormState({ ...formState, email: val })}
                  placeholder="e.g. rajesh@example.com"
                />

                {/* Project & Configuration Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-[#B8924A] uppercase tracking-wider block">
                      Project of Interest *
                    </label>
                    <select
                      value={formState.project}
                      onChange={(e) => setFormState({ ...formState, project: e.target.value })}
                      className="w-full bg-[#0E1E36]/90 border border-[#1F3A5F]/70 p-3 text-xs sm:text-sm text-[#F3EEE4] font-mono focus:outline-none focus:border-[#B8924A] transition-colors"
                    >
                      {projects.map((proj) => (
                        <option key={proj.id} value={proj.name} className="bg-[#0A1628] text-[#F3EEE4]">
                          {proj.name} ({proj.status})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-[#B8924A] uppercase tracking-wider block">
                      Preferred Configuration
                    </label>
                    <select
                      value={formState.config}
                      onChange={(e) => setFormState({ ...formState, config: e.target.value })}
                      className="w-full bg-[#0E1E36]/90 border border-[#1F3A5F]/70 p-3 text-xs sm:text-sm text-[#F3EEE4] font-mono focus:outline-none focus:border-[#B8924A] transition-colors"
                    >
                      <option className="bg-[#0A1628] text-[#F3EEE4]">2 BHK Comfort Suite</option>
                      <option className="bg-[#0A1628] text-[#F3EEE4]">3 &amp; 3.5 BHK Sky Suite</option>
                      <option className="bg-[#0A1628] text-[#F3EEE4]">4 &amp; 4.5 BHK Riverview Mansion</option>
                      <option className="bg-[#0A1628] text-[#F3EEE4]">5 BHK Signature Courtyard Villa</option>
                      <option className="bg-[#0A1628] text-[#F3EEE4]">Custom Penthouse Duplex</option>
                    </select>
                  </div>
                </div>

                {/* Message Field with Animated Floating Label */}
                <FloatingTextarea
                  id="client-message"
                  label="Architectural Questions or Preferred Visit Date"
                  rows={3}
                  value={formState.message}
                  onChange={(val) => setFormState({ ...formState, message: val })}
                  placeholder="Inquire about Vastu orientation, possession dates, floor levels, or payment milestones..."
                />

                {/* Dual Dispatch Buttons: WhatsApp & Email */}
                <div className="pt-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Primary Button: WhatsApp Direct */}
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(37,211,102,0.25)]"
                      data-cursor="WHATSAPP"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </button>

                    {/* Secondary Button: Email Direct */}
                    <button
                      type="button"
                      onClick={handleSendEmail}
                      className="w-full py-3.5 px-4 bg-[#B8924A] hover:bg-[#D4AF67] text-[#0A1628] font-mono text-xs tracking-wider uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(184,146,74,0.25)]"
                      data-cursor="EMAIL"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send via Email</span>
                    </button>
                  </div>

                  {/* Privacy & MahaRERA note */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#F3EEE4]/50 pt-2 border-t border-[#1F3A5F]/40">
                    <span className="flex items-center space-x-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#B8924A]" />
                      <span>Confidentiality guaranteed. No spam.</span>
                    </span>
                    <span>MahaRERA: {site.reraNumber}</span>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: Office Address, Phone, Timings, Google Map (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* 1. Office Headquarters Address & Timings Card */}
            <div className="border border-[#1F3A5F]/70 bg-[#0E1E36]/40 p-6 sm:p-7 backdrop-blur-md relative space-y-5">
              <div className="flex items-center justify-between border-b border-[#1F3A5F]/50 pb-3 font-mono text-xs text-[#B8924A]">
                <span className="uppercase tracking-wider font-semibold">
                  {site.officeAddress.title}
                </span>
                <span>{site.officeAddress.city.toUpperCase()}</span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                {/* Physical Address */}
                <div className="flex items-start space-x-3 text-[#F3EEE4]/85">
                  <MapPin className="w-4 h-4 text-[#B8924A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#F3EEE4] block font-serif text-base font-normal">
                      {site.companyName} Corporate Atelier
                    </strong>
                    <div className="text-xs text-[#F3EEE4]/75 font-light pt-0.5">
                      {site.officeAddress.line1}, {site.officeAddress.line2}
                    </div>
                    <div className="text-xs text-[#F3EEE4]/75 font-light">
                      {site.officeAddress.city}, {site.officeAddress.state} — {site.officeAddress.pincode}
                    </div>
                    <div className="font-mono text-[10px] text-[#B8924A] pt-1">
                      COORDINATES: {site.officeAddress.coordinates}
                    </div>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start space-x-3 text-[#F3EEE4]/85 pt-2 border-t border-[#1F3A5F]/40">
                  <Clock className="w-4 h-4 text-[#B8924A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[10px] text-[#B8924A] uppercase tracking-wider block">
                      STUDIO &amp; SITE HOURS
                    </span>
                    <span className="text-xs text-[#F3EEE4]/90 block pt-0.5 font-light">
                      {site.officeTimings}
                    </span>
                    <span className="font-mono text-[10px] text-[#F3EEE4]/50 block">
                      Sunday: Private client appointments by prior confirmation
                    </span>
                  </div>
                </div>

                {/* Telephony & Email Links */}
                <div className="space-y-2.5 pt-2 border-t border-[#1F3A5F]/40 font-mono text-xs">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-3.5 h-3.5 text-[#B8924A]" />
                    <a
                      href={getPhoneTel()}
                      className="text-[#F3EEE4] hover:text-[#B8924A] transition-colors font-semibold"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-3.5 h-3.5 text-[#B8924A]" />
                    <a
                      href={getEmailMailto()}
                      className="text-[#F3EEE4] hover:text-[#B8924A] transition-colors"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Secondary Office Liaison */}
              {site.secondaryOffice && (
                <div className="pt-4 border-t border-[#1F3A5F]/40 text-xs font-mono space-y-1">
                  <span className="text-[#B8924A] text-[10px] tracking-wider uppercase block">
                    {site.secondaryOffice.title}
                  </span>
                  <div className="text-[#F3EEE4]/70 text-[11px]">
                    {site.secondaryOffice.fullAddress}
                  </div>
                  <div className="text-[#F3EEE4]/50 text-[10px]">
                    LAT: {site.secondaryOffice.coordinates}
                  </div>
                </div>
              )}
            </div>

            {/* 2. Embedded Google Map with CAD Styling */}
            <div className="border border-[#1F3A5F]/70 bg-[#0E1E36]/50 p-3 relative space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#B8924A] px-1">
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
              <div className="relative aspect-[16/10] w-full border border-[#1F3A5F]/60 overflow-hidden bg-[#0A1628]">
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

                <div className="absolute bottom-2 left-2 bg-[#0A1628]/90 border border-[#B8924A]/60 px-2 py-0.5 font-mono text-[9px] text-[#B8924A] pointer-events-none">
                  {site.officeAddress.city.toUpperCase()} ATELIER PIN
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* INTEGRATED HOME LOAN EMI CALCULATOR SECTION */}
        <section className="mt-24 pt-16 border-t border-[#1F3A5F]/40">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="font-mono text-xs text-[#B8924A] tracking-[0.25em] uppercase font-semibold block">
              FINANCIAL ARCHITECTURE
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#F3EEE4] font-normal tracking-tight">
              Home Loan EMI Calculator
            </h2>
            <p className="text-xs sm:text-sm text-[#F3EEE4]/70 font-light leading-relaxed">
              Plan your investment with precision. Adjust loan amount, tenure and interest rates with real-time animated amortization calculations.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <HomeLoanCalculator />
          </div>
        </section>
      </div>

      {/* Monumental Footer */}
      <div className="mt-24">
        <FooterMonumental />
      </div>
    </div>
  );
}
