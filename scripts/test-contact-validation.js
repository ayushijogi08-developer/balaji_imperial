const puppeteer = require("puppeteer-core");
const path = require("path");

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960 });

  await page.goto("http://127.0.0.1:3000/contact", { waitUntil: "networkidle2" });
  await page.waitForSelector("#client-name");

  // 1. Try submitting empty form to trigger validation
  console.log("Triggering validation error...");
  const waBtn = await page.$("button[data-cursor='WHATSAPP']");
  if (waBtn) {
    await waBtn.click();
    await new Promise((r) => setTimeout(r, 500));
    await page.screenshot({ path: path.join(__dirname, "..", "public", "screenshots", "contact_validation_errors.png") });
    console.log("Saved contact_validation_errors.png");
  }

  // 2. Fill form to test floating labels
  console.log("Filling inputs...");
  await page.type("#client-name", "Rajesh Deshmukh");
  await page.type("#client-phone", "9876543210");
  await page.type("#client-email", "rajesh.deshmukh@example.com");
  await page.type("#client-message", "Requesting site visit on Saturday at 11 AM.");

  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({ path: path.join(__dirname, "..", "public", "screenshots", "contact_form_filled.png") });
  console.log("Saved contact_form_filled.png");

  await browser.close();
  console.log("Test completed successfully.");
}

main().catch(console.error);
