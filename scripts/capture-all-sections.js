const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  console.log("Launching Chrome from:", chromePath);

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const artifactDir =
    "C:\\Users\\Darshan Jogi\\.gemini\\antigravity\\brain\\de95c35e-5770-468c-babe-5484fe571f03";
  const publicDir = path.join(__dirname, "..", "public", "screenshots");

  if (!fs.existsSync(artifactDir)) fs.mkdirSync(artifactDir, { recursive: true });
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });

  // Capture Preloader during letter reveal & SVG draw
  console.log("Navigating to capture preloader...");
  page.goto("http://localhost:3000").catch(() => {});
  await new Promise((r) => setTimeout(r, 1400)); // during letters reveal and building draw

  const saveShot = async (name) => {
    const pubPath = path.join(publicDir, name);
    const artPath = path.join(artifactDir, name);
    await page.screenshot({ path: pubPath });
    await page.screenshot({ path: artPath });
    console.log(`Saved screenshot: ${name}`);
  };

  await saveShot("section_01_preloader.png");

  // Wait for preloader curtain wipe to complete (total duration ~2.8s)
  console.log("Waiting for preloader to dismiss...");
  await new Promise((r) => setTimeout(r, 2600));

  // Hide dev overlay tools
  await page.addStyleTag({
    content: `
      nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
      }
    `,
  });

  // 2. Hero Section
  console.log("Capturing Hero...");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await new Promise((r) => setTimeout(r, 1200));
  await saveShot("section_02_hero.png");

  // 3. Numbers Strip
  console.log("Capturing Numbers Strip...");
  await page.evaluate(() => {
    const el = document.getElementById("numbers");
    if (el) el.scrollIntoView({ block: "center", behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 2200)); // wait for count up ease
  await saveShot("section_03_numbers.png");

  // 4. Blueprint to Reality
  console.log("Capturing Blueprint to Reality...");
  await page.evaluate(() => {
    const el = document.getElementById("blueprint-to-reality");
    if (el) {
      el.scrollIntoView({ block: "start", behavior: "instant" });
      window.scrollBy({ top: 350, behavior: "instant" });
    }
  });
  await new Promise((r) => setTimeout(r, 1400));
  await saveShot("section_04_blueprint_to_reality.png");

  // 5. Featured Horizontal Projects
  console.log("Capturing Featured Projects...");
  await page.evaluate(() => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveShot("section_05_featured_projects.png");

  // 6. Why Balaji Section
  console.log("Capturing Why Balaji Section...");
  await page.evaluate(() => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveShot("section_06_why_balaji.png");

  // 7. Testimonials Marquee
  console.log("Capturing Testimonials Marquee...");
  await page.evaluate(() => {
    const el = document.getElementById("testimonials");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveShot("section_07_testimonials.png");

  // 8. CTA Section
  console.log("Capturing CTA Section...");
  await page.evaluate(() => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveShot("section_08_cta_magnetic.png");

  // 9. Monumental Footer
  console.log("Capturing Monumental Footer...");
  await page.evaluate(() => {
    const el = document.querySelector("footer");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveShot("section_09_monumental_footer.png");

  // 10. Interactive Project Dossier Modal
  console.log("Capturing Project Dossier CAD Modal...");
  await page.evaluate(() => {
    const card = document.querySelector("#projects [data-cursor='VIEW']");
    if (card) card.click();
  });
  await new Promise((r) => setTimeout(r, 1500));
  await saveShot("section_modal_cad_dossier.png");

  // Close modal
  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 600));

  // 11. Full Page Screenshot
  console.log("Capturing Full Page...");
  const fullPub = path.join(publicDir, "balaji_fullpage.png");
  const fullArt = path.join(artifactDir, "balaji_fullpage.png");
  await page.screenshot({ path: fullPub, fullPage: true });
  await page.screenshot({ path: fullArt, fullPage: true });
  console.log("Saved full page screenshot");

  await browser.close();
  console.log("All screenshots successfully captured and saved!");
}

main().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
