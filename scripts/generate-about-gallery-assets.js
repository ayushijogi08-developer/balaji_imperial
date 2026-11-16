const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  console.log("Generating About & Gallery assets...");

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();

  const aboutDir = path.join(__dirname, "..", "public", "images", "about");
  const galleryDir = path.join(__dirname, "..", "public", "images", "gallery");
  if (!fs.existsSync(aboutDir)) fs.mkdirSync(aboutDir, { recursive: true });
  if (!fs.existsSync(galleryDir)) fs.mkdirSync(galleryDir, { recursive: true });

  // 1. Founder Portrait (1200 x 1500)
  await page.setViewport({ width: 1000, height: 1250 });
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: "Georgia", serif; }
        body {
          width: 1000px;
          height: 1250px;
          background: radial-gradient(circle at 40% 30%, #172740 0%, #0A1628 65%, #050B14 100%);
          color: #F3EEE4;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 60px;
          position: relative;
          overflow: hidden;
        }
        .cad-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(to right, rgba(184, 146, 74, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(184, 146, 74, 0.08) 1px, transparent 1px);
          background-size: 50px 50px;
          pointer-events: none;
        }
        .circle-bg {
          position: absolute;
          top: 180px;
          left: 50%;
          transform: translateX(-50%);
          width: 580px;
          height: 580px;
          border-radius: 50%;
          border: 1px dashed rgba(184, 146, 74, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .inner-circle {
          width: 480px;
          height: 480px;
          border-radius: 50%;
          border: 1px solid rgba(184, 146, 74, 0.4);
        }
        .portrait-silhouette {
          position: absolute;
          top: 140px;
          left: 50%;
          transform: translateX(-50%);
          width: 520px;
          height: 680px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .monogram-badge {
          width: 130px;
          height: 130px;
          border: 2px solid #B8924A;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 64px;
          color: #F3EEE4;
          background: rgba(10, 22, 40, 0.85);
          box-shadow: 0 0 40px rgba(184, 146, 74, 0.25);
          position: relative;
        }
        .monogram-badge::after {
          content: "";
          position: absolute;
          inset: -6px;
          border: 1px dashed rgba(184, 146, 74, 0.4);
        }
        .header-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(31, 58, 95, 0.8);
          padding-bottom: 20px;
          font-family: monospace;
          font-size: 13px;
          color: #B8924A;
          letter-spacing: 3px;
        }
        .center-content {
          margin-top: 480px;
          text-align: center;
          position: relative;
          z-index: 10;
        }
        .founder-name {
          font-size: 42px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #F3EEE4;
          font-weight: 500;
        }
        .founder-role {
          font-family: monospace;
          font-size: 16px;
          color: #B8924A;
          letter-spacing: 4px;
          text-transform: uppercase;
          margin-top: 10px;
        }
        .quote-box {
          margin-top: 25px;
          padding: 24px 40px;
          background: rgba(14, 30, 54, 0.7);
          border: 1px solid rgba(184, 146, 74, 0.3);
          border-left: 3px solid #B8924A;
          max-width: 820px;
          margin-left: auto;
          margin-right: auto;
        }
        .quote-text {
          font-style: italic;
          font-size: 18px;
          line-height: 1.6;
          color: #F3EEE4;
          font-weight: 300;
        }
        .footer-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(31, 58, 95, 0.8);
          padding-top: 20px;
          font-family: monospace;
          font-size: 12px;
          color: rgba(243, 238, 228, 0.6);
          letter-spacing: 2px;
        }
      </style>
    </head>
    <body>
      <div class="cad-grid"></div>
      <div class="circle-bg">
        <div class="inner-circle"></div>
      </div>
      <div class="portrait-silhouette">
        <div class="monogram-badge">B</div>
        <div style="margin-top: 30px; font-family: monospace; font-size: 11px; letter-spacing: 5px; color: #B8924A; text-transform: uppercase;">
          FOUNDER // PRINCIPAL BUILDER
        </div>
      </div>

      <div class="header-bar">
        <span>ARCHITECTURAL LEADERSHIP ATELIER</span>
        <span>MAHARERA: P00000000000</span>
      </div>

      <div class="center-content">
        <h1 class="founder-name">Ar. Vikramaditya Balaji</h1>
        <div class="founder-role">Founder & Managing Director • 22+ Years</div>

        <div class="quote-box">
          <p class="quote-text">
            &ldquo;A home should not be an assembly of generic concrete slabs. It should be an enduring architectural sanctuary sculpted for generations with absolute blueprint fidelity.&rdquo;
          </p>
        </div>
      </div>

      <div class="footer-bar">
        <span>EST. 2004 • MAHARASHTRA</span>
        <span>COA ACCREDITED PRACTICE</span>
        <span>CAD REF: BIO-DIR-01</span>
      </div>
    </body>
    </html>
  `);
  await page.screenshot({ path: path.join(aboutDir, "founder-portrait.jpg"), type: "jpeg", quality: 90 });
  console.log("Generated founder-portrait.jpg");

  // 2. Walkthrough Video Thumbnails
  const videos = [
    {
      fileName: "walkthrough-heights.jpg",
      title: "Imperial Heights — Sky Residence & Horizon Deck Walkthrough",
      project: "IMPERIAL HEIGHTS",
      duration: "04:18",
      resolution: "4K UHD 60FPS",
      spec: "Post-Tensioned Slabs • Double Height Glazing",
    },
    {
      fileName: "walkthrough-residency.jpg",
      title: "Imperial Residency — Waterfront Grand Salon & River Balcony Tour",
      project: "IMPERIAL RESIDENCY",
      duration: "05:42",
      resolution: "4K UHD 60FPS",
      spec: "Cantilevered Decks • Italian Marble Flooring",
    },
    {
      fileName: "walkthrough-villas.jpg",
      title: "Imperial Signature Villas — Courtyard Living & Private Pool Sanctuary",
      project: "IMPERIAL VILLAS",
      duration: "03:55",
      resolution: "4K UHD 60FPS",
      spec: "Private Plunge Pool • Basalt Stone Enclave",
    },
    {
      fileName: "walkthrough-blueprint.jpg",
      title: "Engineering Integrity — From CAD Blueprint to Structural Reality",
      project: "STRUCTURAL CRAFT",
      duration: "06:12",
      resolution: "4K UHD 60FPS",
      spec: "M50 Grade Concrete • Zero Altered Carpet Area",
    },
  ];

  await page.setViewport({ width: 1280, height: 720 });

  for (const v of videos) {
    await page.setContent(`
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace; }
          body {
            width: 1280px;
            height: 720px;
            background: linear-gradient(135deg, #0A1628 0%, #0E1E36 50%, #050B14 100%);
            color: #F3EEE4;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 40px;
            position: relative;
            overflow: hidden;
          }
          .grid {
            position: absolute;
            inset: 0;
            background-image: 
              linear-gradient(to right, rgba(31, 58, 95, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(31, 58, 95, 0.4) 1px, transparent 1px);
            background-size: 40px 40px;
          }
          .play-btn {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90px;
            height: 90px;
            border-radius: 50%;
            border: 2px solid #B8924A;
            background: rgba(10, 22, 40, 0.85);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 35px rgba(184, 146, 74, 0.4);
          }
          .play-triangle {
            width: 0;
            height: 0;
            border-top: 14px solid transparent;
            border-bottom: 14px solid transparent;
            border-left: 22px solid #B8924A;
            margin-left: 5px;
          }
          .top-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-family: monospace;
            font-size: 13px;
            color: #B8924A;
            z-index: 2;
          }
          .badge {
            background: rgba(184, 146, 74, 0.15);
            border: 1px solid #B8924A;
            padding: 6px 14px;
            font-size: 11px;
            letter-spacing: 2px;
          }
          .bottom-row {
            z-index: 2;
            background: linear-gradient(to top, rgba(5, 11, 20, 0.95), transparent);
            padding-top: 40px;
          }
          .title {
            font-family: Georgia, serif;
            font-size: 28px;
            color: #F3EEE4;
            font-weight: 400;
          }
          .meta {
            margin-top: 8px;
            font-family: monospace;
            font-size: 12px;
            color: rgba(243, 238, 228, 0.7);
            letter-spacing: 1px;
            display: flex;
            gap: 20px;
          }
        </style>
      </head>
      <body>
        <div class="grid"></div>
        <div class="top-row">
          <span class="badge">${v.project} // ARCHITECTURAL FILM</span>
          <span class="badge">${v.resolution} • ${v.duration}</span>
        </div>
        <div class="play-btn">
          <div class="play-triangle"></div>
        </div>
        <div class="bottom-row">
          <h2 class="title">${v.title}</h2>
          <div class="meta">
            <span>SPEC: ${v.spec}</span>
            <span>CINEMATIC TOUR</span>
          </div>
        </div>
      </body>
      </html>
    `);
    await page.screenshot({ path: path.join(galleryDir, v.fileName), type: "jpeg", quality: 90 });
    console.log(`Generated ${v.fileName}`);
  }

  await browser.close();
  console.log("All asset generation complete.");
}

main().catch(console.error);
