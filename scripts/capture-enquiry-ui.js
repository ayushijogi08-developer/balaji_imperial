const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const screenshotsDir = path.join(__dirname, "..", "public", "screenshots");

async function main() {
  console.log("Starting visual verification screenshots...");
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();

  // 1. Desktop Homepage & Contact Section
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3005", { waitUntil: "networkidle0", timeout: 15000 });
  await new Promise((r) => setTimeout(r, 1000));

  // Scroll to contact section
  await page.evaluate(() => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({
    path: path.join(screenshotsDir, "enquiry_homepage_section.png"),
    fullPage: false,
  });
  console.log("Captured enquiry_homepage_section.png");

  // 2. Open Enquiry Modal
  await page.evaluate(() => {
    // Click 'Book Visit' in navbar
    const buttons = Array.from(document.querySelectorAll("button"));
    const bookBtn = buttons.find((b) => b.textContent && b.textContent.includes("Book Visit"));
    if (bookBtn) bookBtn.click();
  });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({
    path: path.join(screenshotsDir, "enquiry_modal_desktop.png"),
    fullPage: false,
  });
  console.log("Captured enquiry_modal_desktop.png");

  // 3. Mobile View with MobileQuickBar
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3005", { waitUntil: "networkidle0", timeout: 15000 });
  await page.evaluate(() => window.scrollBy(0, 500));
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({
    path: path.join(screenshotsDir, "enquiry_mobile_quickbar.png"),
    fullPage: false,
  });
  console.log("Captured enquiry_mobile_quickbar.png");

  // 4. Contact Page Desktop
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3005/contact", { waitUntil: "networkidle0", timeout: 15000 });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({
    path: path.join(screenshotsDir, "enquiry_contact_page.png"),
    fullPage: false,
  });
  console.log("Captured enquiry_contact_page.png");

  await browser.close();
  console.log("Visual verification complete!");
}

main().catch((err) => {
  console.error("Error in screenshots:", err);
  process.exit(1);
});
