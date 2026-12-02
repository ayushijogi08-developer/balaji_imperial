import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { site, getWhatsAppUrl } from "@/lib/site";
import { projects } from "@/lib/projects";

interface EnquiryPayload {
  name: string;
  phone: string;
  project: string;
  preferredVisitTime: string;
  email?: string;
  config?: string;
  notes?: string;
  channel?: "sheet" | "whatsapp" | "email" | "all";
  source?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: EnquiryPayload = await req.json();

    const {
      name,
      phone,
      project,
      preferredVisitTime,
      email = "",
      config = "3 BHK Premium Residence",
      notes = "",
      channel = "all",
      source = "website_enquiry_form",
    } = body;

    // Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const cleanPhone = phone ? phone.replace(/[^0-9+]/g, "") : "";
    if (!cleanPhone || cleanPhone.length < 9) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid mobile number (e.g. +91 98765 43210)." },
        { status: 400 }
      );
    }

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Please select a project of interest." },
        { status: 400 }
      );
    }

    if (!preferredVisitTime) {
      return NextResponse.json(
        { success: false, error: "Please choose your preferred visit time." },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();
    const leadId = `LEAD-${Date.now().toString().slice(-6)}`;

    // Resolve matching project for brochure
    const matchedProject = projects.find(
      (p) =>
        p.name.toLowerCase() === project.toLowerCase() ||
        project.toLowerCase().includes(p.name.toLowerCase()) ||
        p.id.toLowerCase() === project.toLowerCase()
    );

    const brochureSlug = matchedProject ? matchedProject.id : "balaji-imperial-corporate";
    const brochureUrl = `/brochures/${brochureSlug}-brochure.pdf`;

    // Construct structured WhatsApp dispatch text
    const whatsappText =
      `*🏛️ ${site.companyName.toUpperCase()} — VIP SITE VISIT ENQUIRY*\n` +
      `───────────────────────\n` +
      `*Lead Ref:* ${leadId}\n` +
      `*Name:* ${name.trim()}\n` +
      `*Phone:* ${phone.trim()}\n` +
      `*Project:* ${project}\n` +
      `*Preferred Visit Window:* ${preferredVisitTime}\n` +
      `*Configuration:* ${config}\n` +
      (email ? `*Email:* ${email.trim()}\n` : "") +
      (notes ? `*Inquiries/Notes:* ${notes.trim()}\n` : "") +
      `*Source:* ${source}\n` +
      `───────────────────────\n` +
      `Please confirm my architectural consultation slot and send the official CAD floor plans & brochure.`;

    const whatsappUrl = getWhatsAppUrl(whatsappText);

    // Construct mailto link
    const emailSubject = encodeURIComponent(
      `[${leadId}] VIP Site Visit Request: ${project} - ${name.trim()}`
    );
    const emailBody = encodeURIComponent(
      `Hello ${site.companyName} Private Client Services,\n\n` +
      `A new private site walkthrough request has been placed with the following details:\n\n` +
      `• Lead Reference: ${leadId}\n` +
      `• Full Name: ${name.trim()}\n` +
      `• Mobile Number: ${phone.trim()}\n` +
      `• Project of Interest: ${project}\n` +
      `• Preferred Visit Window: ${preferredVisitTime}\n` +
      `• Configuration: ${config}\n` +
      (email ? `• Client Email: ${email.trim()}\n` : "") +
      (notes ? `• Specific Questions: ${notes.trim()}\n` : "") +
      `• Lead Source: ${source}\n` +
      `• Registered At: ${timestamp}\n\n` +
      `Please arrange the site relationship director and send official CAD floor plans.\n\n` +
      `Best regards,\n${name.trim()}`
    );
    const mailtoUrl = `mailto:${site.email}?subject=${emailSubject}&body=${emailBody}`;

    // Record lead in local server JSON database
    const leadRecord = {
      leadId,
      timestamp,
      name: name.trim(),
      phone: phone.trim(),
      project,
      preferredVisitTime,
      email: email.trim(),
      config,
      notes: notes.trim(),
      channel,
      source,
      brochureUrl,
      status: "New Inquiry",
      googleSheetStatus: "pending",
    };

    try {
      const dataDir = path.join(process.cwd(), "data");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const dataFilePath = path.join(dataDir, "enquiries.json");
      let list = [];
      if (fs.existsSync(dataFilePath)) {
        try {
          const raw = fs.readFileSync(dataFilePath, "utf-8");
          list = JSON.parse(raw);
        } catch {
          list = [];
        }
      }
      list.unshift(leadRecord);
      fs.writeFileSync(dataFilePath, JSON.stringify(list, null, 2), "utf-8");
    } catch (saveErr) {
      console.warn("Failed to write lead to local json:", saveErr);
    }

    // Google Sheet Webhook integration
    let googleSheetStatus = "not_configured";
    const googleSheetWebhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

    if (googleSheetWebhookUrl) {
      try {
        const sheetResponse = await fetch(googleSheetWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadRecord),
        });
        if (sheetResponse.ok) {
          googleSheetStatus = "dispatched_to_google_sheet";
        } else {
          googleSheetStatus = `webhook_returned_status_${sheetResponse.status}`;
        }
      } catch (err: unknown) {
        googleSheetStatus = `webhook_error: ${err instanceof Error ? err.message : String(err)}`;
      }
    } else {
      googleSheetStatus = "logged_to_local_ledger (configure GOOGLE_SHEET_WEBHOOK_URL in .env.local to stream live)";
    }

    return NextResponse.json({
      success: true,
      leadId,
      message: `Enquiry successfully registered for ${project}. Our Client Director will contact you to confirm your visit for ${preferredVisitTime}.`,
      brochureUrl,
      whatsappUrl,
      mailtoUrl,
      googleSheetStatus,
      lead: leadRecord,
    });
  } catch (error: unknown) {
    console.error("Enquiry API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Internal Server Error processing enquiry.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const dataFilePath = path.join(process.cwd(), "data", "enquiries.json");
    let list = [];
    if (fs.existsSync(dataFilePath)) {
      const raw = fs.readFileSync(dataFilePath, "utf-8");
      list = JSON.parse(raw);
    }

    return NextResponse.json({
      totalEnquiries: list.length,
      latestEnquiries: list.slice(0, 10),
      googleSheetConfigured: Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL),
    });
  } catch (error: unknown) {
    return NextResponse.json({ totalEnquiries: 0, error: error instanceof Error ? error.message : String(error) });
  }
}
