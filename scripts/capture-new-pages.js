const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  console.log("Launching Chrome to verify new pages...");

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });

  const screenshotsDir = path.join(__dirname, "..", "public", "screenshots");
  if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });

  const hideDevTools = async () => {
    await page.addStyleTag({
      content: `
        nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] {
          display: none !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }
      `,
    });
  };

  // 1. Gallery Page (/gallery)
  console.log("Capturing /gallery...");
  await page.goto("http://localhost:3000/gallery", { waitUntil: "networkidle2", timeout: 30000 });
  await hideDevTools();
  await new Promise((r) => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(screenshotsDir, "gallery_hero_all.png") });

  // Filter to Videos on Gallery
  const videoButton = await page.$("button::-p-text(VIDEOS)");
  if (videoButton) {
    await videoButton.click();
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(screenshotsDir, "gallery_filtered_videos.png") });
  }

  // Open Lightbox on first video
  const firstVideoCard = await page.$("[data-cursor='PLAY']");
  if (firstVideoCard) {
    await firstVideoCard.click();
    await new Promise((r) => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(screenshotsDir, "gallery_lightbox_video.png") });
    // Close lightbox
    await page.keyboard.press("Escape");
    await new Promise((r) => setTimeout(r, 500));
  }

  // 2. About Page (/about)
  console.log("Capturing /about...");
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle2", timeout: 30000 });
  await hideDevTools();
  await new Promise((r) => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(screenshotsDir, "about_founder_story.png") });

  // Scroll to Timeline
  await page.evaluate(() => {
    window.scrollTo({ top: 1200, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, "about_timeline.png") });

  // Scroll to Values & Team
  await page.evaluate(() => {
    window.scrollTo({ top: 2400, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, "about_values_team.png") });

  // Scroll to Certifications
  await page.evaluate(() => {
    window.scrollTo({ top: 3600, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, "about_certifications.png") });

  // 3. Contact Page (/contact)
  console.log("Capturing /contact...");
  await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle2", timeout: 30000 });
  await hideDevTools();
  await new Promise((r) => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(screenshotsDir, "contact_splitscreen.png") });

  // Scroll to EMI Calculator on Contact Page
  await page.evaluate(() => {
    window.scrollTo({ top: 900, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(screenshotsDir, "contact_emi_calculator.png") });

  // 4. Test Floating Widgets (EMI Drawer on /projects or /)
  console.log("Capturing Global Floating Widgets...");
  await page.goto("http://localhost:3000/projects", { waitUntil: "networkidle2", timeout: 30000 });
  await hideDevTools();
  await new Promise((r) => setTimeout(r, 1500));

  // Click floating EMI Calculator trigger
  const emiTrigger = await page.$("button[aria-label='Toggle Home Loan EMI Calculator']");
  if (emiTrigger) {
    await emiTrigger.click();
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(screenshotsDir, "floating_emi_widget_open.png") });
  }

  await browser.close();
  console.log("All screenshots captured successfully!");
}

main().catch(console.error);
