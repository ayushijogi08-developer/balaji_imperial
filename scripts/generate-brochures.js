const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const projects = require("../src/data/projects.json");
const site = require("../src/data/site.json");

function generateProjectHtml(p) {
  const amenitiesList = (p.amenities || [])
    .map((a) => `<li style="margin-bottom: 8px;">✦ ${a.replace("Sample ", "")}</li>`)
    .join("");

  const nearbyList = (p.nearbyPlaces || [])
    .map(
      (n) =>
        `<div style="display:flex; justify-content:space-between; padding: 6px 0; border-bottom: 1px dashed #cbd5e1; font-size: 11px;">
          <span>${n.place.replace("Sample ", "")}</span>
          <strong style="color: #7A5A22;">${n.distance}</strong>
        </div>`
    )
    .join("");

  const specsList = Object.entries(p.specs || {})
    .map(
      ([k, v]) =>
        `<div style="padding: 8px 12px; background: #FAF7F2; border: 1px solid #E2D9CC;">
          <div style="font-size: 9px; text-transform: uppercase; color: #7A5A22; letter-spacing: 0.1em; font-family: monospace;">${k}</div>
          <div style="font-size: 11px; font-weight: 600; color: #0A1628; margin-top: 2px;">${v}</div>
        </div>`
    )
    .join("");

  const floorplansList = (p.floorPlan || [])
    .map(
      (f, idx) =>
        `<div style="margin-top: 14px; padding: 12px; background: #FFFFFF; border: 1px solid #B8924A;">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid #EDE7DC; padding-bottom: 6px;">
            <strong style="font-size: 13px; color: #0A1628;">${f.type}</strong>
            <span style="font-size: 11px; font-family: monospace; color: #7A5A22; font-weight: 700;">${f.carpetArea} Carpet | ${f.superBuiltUp} Super Built-Up</span>
          </div>
          <div style="font-size: 10px; color: #555; margin-top: 6px; font-style: italic;">${f.description}</div>
          <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; font-size: 10px; font-family: monospace;">
            ${Object.entries(f.cadLayout || {})
              .map(
                ([room, dim]) =>
                  `<div style="background: #F3EEE4; padding: 4px 6px;">
                    <div style="color: #7A5A22; font-size: 8px; text-transform: uppercase;">${room}</div>
                    <div style="color: #0A1628; font-weight: bold;">${dim}</div>
                  </div>`
              )
              .join("")}
          </div>
        </div>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${p.name} - Official Architectural Dossier</title>
  <style>
    @page {
      size: A4;
      margin: 15mm 15mm 15mm 15mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #0A1628;
      background: #F3EEE4;
      margin: 0;
      padding: 0;
      line-height: 1.45;
    }
    .page {
      page-break-after: always;
      position: relative;
      box-sizing: border-box;
      min-height: 255mm;
    }
    .page:last-child {
      page-break-after: avoid;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0A1628;
      padding-bottom: 12px;
      margin-bottom: 20px;
    }
    .brand-title {
      font-size: 20px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #0A1628;
    }
    .brand-subtitle {
      font-size: 9px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #7A5A22;
      font-family: monospace;
      margin-top: 3px;
    }
    .meta-box {
      text-align: right;
      font-family: monospace;
      font-size: 9px;
      color: #555;
    }
    .project-hero {
      background: #0A1628;
      color: #F3EEE4;
      padding: 24px;
      border-left: 4px solid #B8924A;
      margin-bottom: 20px;
    }
    .project-name {
      font-size: 28px;
      font-weight: 400;
      letter-spacing: -0.01em;
      margin: 0 0 4px 0;
      color: #F3EEE4;
    }
    .project-tagline {
      font-size: 13px;
      color: #D4AF67;
      font-style: italic;
      margin-bottom: 14px;
    }
    .quick-specs {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      padding-top: 14px;
      border-top: 1px solid rgba(243, 238, 228, 0.2);
      font-family: monospace;
      font-size: 10px;
    }
    .section-title {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      font-family: monospace;
      color: #7A5A22;
      border-bottom: 1px solid #B8924A;
      padding-bottom: 4px;
      margin: 18px 0 10px 0;
      font-weight: 700;
    }
    .concept-box {
      font-size: 12px;
      color: #2b394e;
      background: #FAF7F2;
      padding: 14px;
      border: 1px solid #E2D9CC;
      line-height: 1.6;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .specs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .footer-bar {
      margin-top: 24px;
      padding-top: 12px;
      border-top: 1px solid #0A1628;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: monospace;
      font-size: 9px;
      color: #555;
    }
    .contact-cta {
      background: #FAF7F2;
      border: 2px solid #B8924A;
      padding: 16px;
      margin-top: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  </style>
</head>
<body>
  <!-- PAGE 1: Overview & Concept -->
  <div class="page">
    <div class="header">
      <div>
        <div class="brand-title">${site.companyName}</div>
        <div class="brand-subtitle">${site.descriptor}</div>
      </div>
      <div class="meta-box">
        <div>MAHARERA: <strong>${p.reraNumber || site.reraNumber}</strong></div>
        <div>COORDINATES: ${p.coordinates}</div>
        <div>DATE: NOVEMBER 2026</div>
      </div>
    </div>

    <div class="project-hero">
      <div style="font-family: monospace; font-size: 10px; color: #B8924A; text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 4px;">
        STATUS: ${p.status.toUpperCase()} • ${p.location}
      </div>
      <h1 class="project-name">${p.name}</h1>
      <div class="project-tagline">${p.tagline}</div>

      <div class="quick-specs">
        <div>
          <div style="color: #B8924A; font-size: 8px;">CONFIGURATION</div>
          <div style="font-weight: bold; color: #fff;">${p.bhkOptions}</div>
        </div>
        <div>
          <div style="color: #B8924A; font-size: 8px;">CARPET AREA</div>
          <div style="font-weight: bold; color: #fff;">${p.areaSqFt}</div>
        </div>
        <div>
          <div style="color: #B8924A; font-size: 8px;">PRICE BRACKET</div>
          <div style="font-weight: bold; color: #D4AF67;">${p.price}</div>
        </div>
        <div>
          <div style="color: #B8924A; font-size: 8px;">TARGET POSSESSION</div>
          <div style="font-weight: bold; color: #fff;">${p.possession}</div>
        </div>
      </div>
    </div>

    <div class="section-title">01 // ARCHITECTURAL CONCEPT & PHILOSOPHY</div>
    <div class="concept-box">
      <p style="margin: 0 0 8px 0;"><strong>${p.shortDescription}</strong></p>
      <p style="margin: 0; color: #475569;">${p.architecturalConcept}</p>
    </div>

    <div class="grid-2" style="margin-top: 14px;">
      <div>
        <div class="section-title">02 // SIGNATURE AMENITIES</div>
        <ul style="padding-left: 18px; margin: 0; font-size: 11px; color: #1e293b;">
          ${amenitiesList}
        </ul>
      </div>

      <div>
        <div class="section-title">03 // STRATEGIC CONNECTIVITY</div>
        <div style="background: #FAF7F2; padding: 10px 14px; border: 1px solid #E2D9CC;">
          ${nearbyList}
        </div>
      </div>
    </div>

    <div class="section-title" style="margin-top: 16px;">04 // TECHNICAL SPECIFICATIONS</div>
    <div class="specs-grid">
      ${specsList}
    </div>

    <div class="footer-bar">
      <span>BALAJI IMPERIAL ARCHITECTURAL PORTFOLIO</span>
      <span>PAGE 01 OF 02</span>
      <span>CONFIDENTIAL CLIENT DOSSIER</span>
    </div>
  </div>

  <!-- PAGE 2: CAD Floor Plans & Booking Concierge -->
  <div class="page">
    <div class="header">
      <div>
        <div class="brand-title">${p.name} // FLOOR PLANS & CAD BLUEPRINTS</div>
        <div class="brand-subtitle">APPROVED MUNICIPAL CAD LAYOUT • ZERO WASTAGE SANCTUARY</div>
      </div>
      <div class="meta-box">
        <div>FLOORS: ${p.floors}</div>
        <div>ELEVATION: ${p.elevation}</div>
      </div>
    </div>

    <div class="section-title">05 // RESIDENCE CONFIGURATIONS & DIMENSIONS</div>
    <div style="margin-bottom: 12px;">
      ${floorplansList}
    </div>

    <div class="section-title" style="margin-top: 20px;">06 // PRIVATE SITE VISIT & VIP CONCIERGE</div>
    <div class="contact-cta">
      <div>
        <div style="font-size: 16px; font-weight: 700; color: #0A1628;">Reserve Your Private Site Walkthrough</div>
        <div style="font-size: 11px; color: #555; margin-top: 4px;">
          Experience monolithic stone scale and acoustic glazing in person with our principal builders.
        </div>
        <div style="font-family: monospace; font-size: 11px; margin-top: 8px; color: #7A5A22;">
          📞 Direct Sales Desk: <strong>${site.phone}</strong> &nbsp;|&nbsp; 💬 WhatsApp: <strong>+${site.whatsappNumber}</strong>
        </div>
      </div>
      <div style="text-align: right; font-family: monospace; font-size: 10px;">
        <div style="background: #0A1628; color: #F3EEE4; padding: 8px 14px; font-weight: bold; letter-spacing: 0.1em; display: inline-block;">
          BY CONFIRMED APPOINTMENT
        </div>
      </div>
    </div>

    <div style="margin-top: 18px; padding: 12px; background: #EDE7DC; border: 1px solid #D4AF67; font-size: 10px; color: #334155;">
      <strong>MahaRERA Statutory Disclaimer:</strong> All project specifications, carpet areas, and dimensions correspond to municipal approvals under ${p.reraNumber || site.reraNumber}. Head Atelier: ${site.officeAddress.fullAddress}. Timings: ${site.officeTimings}.
    </div>

    <div class="footer-bar">
      <span>BALAJI IMPERIAL • MAHARASHTRA</span>
      <span>PAGE 02 OF 02</span>
      <span>RERA: ${p.reraNumber || site.reraNumber}</span>
    </div>
  </div>
</body>
</html>
  `;
}

function generateCorporateHtml() {
  const projectSummaries = projects
    .map(
      (p) => `
    <div style="padding: 10px; background: #FAF7F2; border: 1px solid #E2D9CC; margin-bottom: 8px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong style="font-size: 13px; color: #0A1628;">${p.name}</strong>
        <span style="font-family: monospace; font-size: 10px; color: #7A5A22; font-weight: bold;">${p.status.toUpperCase()} • ${p.price}</span>
      </div>
      <div style="font-size: 11px; color: #555; margin-top: 2px;">${p.location} | ${p.bhkOptions} | ${p.areaSqFt}</div>
      <div style="font-size: 10px; color: #777; margin-top: 3px; font-style: italic;">RERA: ${p.reraNumber}</div>
    </div>
  `
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${site.companyName} - Corporate Architectural Monograph</title>
  <style>
    @page { size: A4; margin: 15mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; background: #F3EEE4; color: #0A1628; line-height: 1.45; }
    .page { page-break-after: always; min-height: 255mm; }
    .page:last-child { page-break-after: avoid; }
    .header { border-bottom: 2px solid #0A1628; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <div style="font-size: 22px; font-weight: 800; letter-spacing: 0.12em;">${site.companyName}</div>
        <div style="font-size: 9px; letter-spacing: 0.16em; font-family: monospace; color: #7A5A22;">${site.tagline} • ${site.subTagline}</div>
      </div>
      <div style="text-align: right; font-family: monospace; font-size: 9px;">
        <div>ESTABLISHED: ${site.establishedYear}</div>
        <div>HEADQUARTERS: ${site.officeAddress.city}, ${site.state}</div>
      </div>
    </div>

    <div style="background: #0A1628; color: #F3EEE4; padding: 24px; border-left: 4px solid #B8924A; margin-bottom: 20px;">
      <h1 style="font-size: 26px; margin: 0 0 6px 0; font-weight: 400;">Master Architectural Portfolio</h1>
      <div style="font-size: 13px; color: #D4AF67; font-style: italic;">Over ${site.counters.yearsExperience} Years of Engineering Fidelity Across Maharashtra</div>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(243,238,228,0.2); font-family: monospace; font-size: 11px;">
        <div>DELIVERED: <strong>${site.counters.deliveredLandmarks}</strong></div>
        <div>SQUARE FEET: <strong>${site.counters.sqFtConstructed}</strong></div>
        <div>FAMILIES: <strong>${site.counters.happyFamilies}</strong></div>
        <div>ON-TIME RECORD: <strong>${site.counters.onTimeCompliance}</strong></div>
      </div>
    </div>

    <div style="font-family: monospace; font-size: 11px; color: #7A5A22; font-weight: bold; border-bottom: 1px solid #B8924A; padding-bottom: 4px; margin-bottom: 12px;">
      ACTIVE & COMPLETED RESIDENTIAL LANDMARKS
    </div>
    ${projectSummaries}

    <div style="margin-top: 20px; background: #FAF7F2; border: 2px solid #B8924A; padding: 14px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-weight: bold; font-size: 14px;">Book A Private Atelier Consultation</div>
        <div style="font-size: 11px; color: #555;">Call: ${site.phone} &nbsp;|&nbsp; WhatsApp: +${site.whatsappNumber} &nbsp;|&nbsp; Email: ${site.email}</div>
      </div>
      <div style="font-family: monospace; font-size: 10px; background: #0A1628; color: #F3EEE4; padding: 6px 12px;">
        MAHARERA: ${site.reraNumber}
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

async function main() {
  console.log("Generating architectural brochures for Balaji Imperial...");
  const brochuresDir = path.join(__dirname, "..", "public", "brochures");
  if (!fs.existsSync(brochuresDir)) {
    fs.mkdirSync(brochuresDir, { recursive: true });
  }

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();

  // 1. Corporate Monograph
  console.log("Generating corporate brochure...");
  const corporateHtml = generateCorporateHtml();
  await page.setContent(corporateHtml, { waitUntil: "domcontentloaded" });
  const corpPdfPath = path.join(brochuresDir, "balaji-imperial-corporate-brochure.pdf");
  await page.pdf({
    path: corpPdfPath,
    format: "A4",
    printBackground: true,
    margin: { top: "12mm", bottom: "12mm", left: "12mm", right: "12mm" },
  });
  console.log("Saved corporate brochure to:", corpPdfPath);

  // 2. Each Project Brochure
  for (const p of projects) {
    console.log(`Generating brochure for ${p.name}...`);
    const projectHtml = generateProjectHtml(p);
    await page.setContent(projectHtml, { waitUntil: "domcontentloaded" });
    const projectPdfPath = path.join(brochuresDir, `${p.id}-brochure.pdf`);
    await page.pdf({
      path: projectPdfPath,
      format: "A4",
      printBackground: true,
      margin: { top: "10mm", bottom: "10mm", left: "10mm", right: "10mm" },
    });
    console.log(`Saved ${p.id}-brochure.pdf (${(fs.statSync(projectPdfPath).size / 1024).toFixed(1)} KB)`);
  }

  await browser.close();
  console.log("All architectural brochures generated successfully!");
}

main().catch((err) => {
  console.error("Error generating brochures:", err);
  process.exit(1);
});
