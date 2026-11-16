const puppeteer = require("puppeteer-core");
const path = require("path");

async function main() {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });
  await page.goto("http://127.0.0.1:3000/about", { waitUntil: "networkidle2" });

  await page.addStyleTag({
    content: `
      nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] {
        display: none !important;
      }
    `,
  });

  // Scroll to Values section
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(text(),'Non-Negotiable Principles')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(__dirname, "..", "public", "screenshots", "about_section_values.png") });

  // Scroll to Team section
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(text(),'Masters of Spatial')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(__dirname, "..", "public", "screenshots", "about_section_team.png") });

  // Scroll to Certifications section
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(text(),'Verified Credentials')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(__dirname, "..", "public", "screenshots", "about_section_certifications.png") });

  await browser.close();
  console.log("Captured values, team, and certifications!");
}

main().catch(console.error);
