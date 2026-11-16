const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

const projects = [
  { id: "imperial-heights", name: "Imperial Heights" },
  { id: "imperial-residency", name: "Imperial Residency" },
  { id: "imperial-crown", name: "Imperial Crown" },
  { id: "imperial-villas", name: "Imperial Signature Villas" },
  { id: "imperial-heritage", name: "Imperial Heritage" },
  { id: "imperial-parkview", name: "Imperial Parkview" },
];

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  console.log("Launching headless Chrome to render architectural placeholder assets...");

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();

  const baseDir = path.join(__dirname, "..", "public", "images", "projects");

  for (const proj of projects) {
    const projDir = path.join(baseDir, proj.id);
    if (!fs.existsSync(projDir)) {
      fs.mkdirSync(projDir, { recursive: true });
    }

    const filesToGenerate = [
      {
        fileName: "hero.jpg",
        type: "jpeg",
        label: "HERO ARCHITECTURAL ELEVATION (SAMPLE)",
        dimensions: "1920 × 1080 PX • 16:9 RATIO",
        subtext: "Replace with: hero.jpg",
        isDark: true,
        width: 1440,
        height: 810,
      },
      {
        fileName: "exterior-1.jpg",
        type: "jpeg",
        label: "FACADE & VOLUMETRIC STUDY (SAMPLE)",
        dimensions: "1600 × 1000 PX • 16:10 RATIO",
        subtext: "Replace with: exterior-1.jpg",
        isDark: true,
        width: 1200,
        height: 750,
      },
      {
        fileName: "interior-living.jpg",
        type: "jpeg",
        label: "LIVING SALON & INTERIOR SPATIAL VIEW (SAMPLE)",
        dimensions: "1600 × 1000 PX • 16:10 RATIO",
        subtext: "Replace with: interior-living.jpg",
        isDark: false,
        width: 1200,
        height: 750,
      },
      {
        fileName: "floorplan-2bhk.png",
        type: "png",
        label: "CAD BLUEPRINT // 2 BHK COMFORT SUITE",
        dimensions: "1200 × 900 PX • ARCHITECTURAL CAD",
        subtext: "Replace with: floorplan-2bhk.png",
        isBlueprint: true,
        width: 1200,
        height: 900,
      },
      {
        fileName: "floorplan-3bhk.png",
        type: "png",
        label: "CAD BLUEPRINT // 3 BHK & 4 BHK SKY SUITE",
        dimensions: "1200 × 900 PX • ARCHITECTURAL CAD",
        subtext: "Replace with: floorplan-3bhk.png",
        isBlueprint: true,
        width: 1200,
        height: 900,
      },
    ];

    for (const item of filesToGenerate) {
      const targetPath = path.join(projDir, item.fileName);
      await page.setViewport({ width: item.width, height: item.height });

      let html = "";
      if (item.isBlueprint) {
        html = `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace; }
              body {
                width: ${item.width}px;
                height: ${item.height}px;
                background-color: #0A1628;
                background-image: 
                  linear-gradient(to right, rgba(31, 58, 95, 0.35) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(31, 58, 95, 0.35) 1px, transparent 1px);
                background-size: 40px 40px;
                color: #F3EEE4;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                padding: 40px;
                position: relative;
                overflow: hidden;
              }
              .border-frame {
                position: absolute;
                inset: 20px;
                border: 1px solid rgba(184, 146, 74, 0.4);
                pointer-events: none;
              }
              .header {
                display: flex;
                justify-content: space-between;
                border-bottom: 1px solid rgba(31, 58, 95, 0.8);
                padding-bottom: 15px;
                font-family: monospace;
                font-size: 13px;
                color: #B8924A;
                letter-spacing: 2px;
              }
              .cad-diagram {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 20px;
                margin: 30px 0;
              }
              .room-box {
                border: 2px dashed rgba(184, 146, 74, 0.7);
                background: rgba(14, 30, 54, 0.7);
                padding: 30px;
                text-align: center;
                min-width: 220px;
              }
              .room-title {
                font-size: 16px;
                font-weight: bold;
                color: #F3EEE4;
                margin-bottom: 8px;
              }
              .room-dim {
                font-family: monospace;
                font-size: 13px;
                color: #B8924A;
              }
              .notice-badge {
                text-align: center;
                background: rgba(184, 146, 74, 0.15);
                border: 1px solid #B8924A;
                padding: 12px 24px;
                align-self: center;
                border-radius: 2px;
              }
              .footer {
                display: flex;
                justify-content: space-between;
                border-top: 1px solid rgba(31, 58, 95, 0.8);
                padding-top: 15px;
                font-family: monospace;
                font-size: 12px;
                color: rgba(243, 238, 228, 0.6);
              }
            </style>
          </head>
          <body>
            <div class="border-frame"></div>
            <div class="header">
              <span>BALAJI IMPERIAL // ${proj.name.toUpperCase()}</span>
              <span>SCALE 1:100 • ARCHITECTURAL CAD</span>
            </div>
            <div class="cad-diagram">
              <div class="room-box">
                <div class="room-title">LIVING &amp; DINING SALON</div>
                <div class="room-dim">28'-0" × 18'-6"</div>
              </div>
              <div class="room-box">
                <div class="room-title">MASTER BED SUITE</div>
                <div class="room-dim">18'-0" × 14'-0"</div>
              </div>
              <div class="room-box">
                <div class="room-title">CHEF PREP KITCHEN</div>
                <div class="room-dim">14'-0" × 10'-6"</div>
              </div>
            </div>
            <div class="notice-badge">
              <div style="font-family: monospace; font-size: 13px; font-weight: bold; color: #B8924A; letter-spacing: 1.5px;">
                ${item.label}
              </div>
              <div style="font-size: 12px; color: #F3EEE4; margin-top: 4px;">
                ${item.subtext} (Auto-updates layout)
              </div>
            </div>
            <div class="footer">
              <span>FILE: /public/images/projects/${proj.id}/${item.fileName}</span>
              <span>${item.dimensions}</span>
            </div>
          </body>
          </html>
        `;
      } else {
        const bg = item.isDark ? "#0A1628" : "#EDE7DC";
        const gridColor = item.isDark ? "rgba(31, 58, 95, 0.3)" : "rgba(10, 22, 40, 0.08)";
        const textColor = item.isDark ? "#F3EEE4" : "#0A1628";
        const frameColor = item.isDark ? "#B8924A" : "#8C6A2E";

        html = `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, serif; }
              body {
                width: ${item.width}px;
                height: ${item.height}px;
                background-color: ${bg};
                background-image: 
                  linear-gradient(to right, ${gridColor} 1px, transparent 1px),
                  linear-gradient(to bottom, ${gridColor} 1px, transparent 1px);
                background-size: 48px 48px;
                color: ${textColor};
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                padding: 48px;
                position: relative;
                overflow: hidden;
              }
              .border-frame {
                position: absolute;
                inset: 24px;
                border: 1px solid ${frameColor}40;
                pointer-events: none;
              }
              .corner {
                position: absolute;
                width: 12px;
                height: 12px;
                border-color: ${frameColor};
              }
              .c-tl { top: 20px; left: 20px; border-top: 2px solid; border-left: 2px solid; }
              .c-tr { top: 20px; right: 20px; border-top: 2px solid; border-right: 2px solid; }
              .c-bl { bottom: 20px; left: 20px; border-bottom: 2px solid; border-left: 2px solid; }
              .c-br { bottom: 20px; right: 20px; border-bottom: 2px solid; border-right: 2px solid; }
              
              .top-meta {
                display: flex;
                justify-content: space-between;
                font-family: monospace;
                font-size: 13px;
                color: ${frameColor};
                letter-spacing: 2px;
                border-bottom: 1px solid ${frameColor}30;
                padding-bottom: 16px;
              }
              .center-block {
                text-align: center;
                max-width: 800px;
                margin: 0 auto;
              }
              .proj-title {
                font-size: 42px;
                font-weight: 300;
                letter-spacing: 1px;
                margin-bottom: 12px;
              }
              .item-badge {
                display: inline-block;
                padding: 10px 24px;
                border: 1px solid ${frameColor};
                background: ${item.isDark ? "rgba(184, 146, 74, 0.12)" : "rgba(140, 106, 46, 0.1)"};
                color: ${frameColor};
                font-family: monospace;
                font-size: 13px;
                letter-spacing: 2px;
                margin-bottom: 16px;
              }
              .replace-guide {
                font-family: monospace;
                font-size: 13px;
                color: ${textColor}aa;
                margin-top: 8px;
              }
              .bottom-meta {
                display: flex;
                justify-content: space-between;
                font-family: monospace;
                font-size: 12px;
                color: ${textColor}88;
                border-top: 1px solid ${frameColor}30;
                padding-top: 16px;
              }
            </style>
          </head>
          <body>
            <div class="border-frame"></div>
            <div class="corner c-tl"></div>
            <div class="corner c-tr"></div>
            <div class="corner c-bl"></div>
            <div class="corner c-br"></div>

            <div class="top-meta">
              <span>BALAJI IMPERIAL ARCHITECTURAL ARCHIVE</span>
              <span>${proj.name.toUpperCase()}</span>
            </div>

            <div class="center-block">
              <div class="proj-title">${proj.name}</div>
              <div class="item-badge">${item.label}</div>
              <div class="replace-guide">
                <strong>QUICK REPLACEMENT:</strong> Save your real project photo directly at:<br/>
                <code>/public/images/projects/${proj.id}/${item.fileName}</code>
              </div>
            </div>

            <div class="bottom-meta">
              <span>TARGET RESOLUTION: ${item.dimensions}</span>
              <span>PLACEHOLDER STATUS: READY TO REPLACE</span>
            </div>
          </body>
          </html>
        `;
      }

      await page.setContent(html, { waitUntil: "domcontentloaded" });
      if (item.type === "jpeg") {
        await page.screenshot({ path: targetPath, type: "jpeg", quality: 90 });
      } else {
        await page.screenshot({ path: targetPath, type: "png" });
      }
      console.log(`Generated: /public/images/projects/${proj.id}/${item.fileName}`);
    }
  }

  await browser.close();
  console.log("All 30 placeholder images generated successfully!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
