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

  const saveShot = async (name) => {
    const pubPath = path.join(publicDir, name);
    const artPath = path.join(artifactDir, name);
    await page.screenshot({ path: pubPath });
    await page.screenshot({ path: artPath });
    console.log(`Saved screenshot: ${name}`);
  };

  // ==========================================
  // PART 1: PROJECTS LISTING (/projects)
  // ==========================================
  console.log("Navigating to /projects...");
  await page.goto("http://localhost:3000/projects", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 1200));

  // Hide Next.js dev overlay tools
  await page.addStyleTag({
    content: `
      nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
      }
    `,
  });

  // 1. Projects Listing Header & Masonry Top
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 600));
  await saveShot("projects_listing_all.png");

  // 2. Filter interaction: Click "Ongoing" filter tab
  console.log("Filtering by 'Ongoing'...");
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const ongoingBtn = buttons.find((b) => b.textContent && b.textContent.includes("Ongoing"));
    if (ongoingBtn) ongoingBtn.click();
  });
  await new Promise((r) => setTimeout(r, 1000));
  await saveShot("projects_listing_filtered_ongoing.png");

  // Reset to All
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const allBtn = buttons.find((b) => b.textContent && b.textContent.includes("All"));
    if (allBtn) allBtn.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  // ==========================================
  // PART 2: PROJECT DETAIL (/projects/imperial-heights)
  // ==========================================
  console.log("Navigating to /projects/imperial-heights...");
  await page.goto("http://localhost:3000/projects/imperial-heights", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 1200));

  await page.addStyleTag({
    content: `
      nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
      }
    `,
  });

  // 3. Project Detail Hero Viewport
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 800));
  await saveShot("project_detail_hero.png");

  // 4. Sticky Side Info Panel + Architecture Concept
  console.log("Capturing Sticky Side Panel & Overview...");
  await page.evaluate(() => {
    window.scrollTo({ top: 720, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 800));
  await saveShot("project_detail_sticky_specs.png");

  // 5. Flat Types Section & CAD Floor Plans
  console.log("Capturing Flat Types & CAD Floor Plans...");
  await page.evaluate(() => {
    const el = document.getElementById("floor-plans");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 800));
  await saveShot("project_detail_floorplans.png");

  // 6. Interior Gallery & Amenities
  console.log("Capturing Gallery & Amenities...");
  await page.evaluate(() => {
    window.scrollBy({ top: 850, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 800));
  await saveShot("project_detail_gallery_amenities.png");

  // 7. Map & Next Project Link
  console.log("Capturing Map & Next Project...");
  await page.evaluate(() => {
    window.scrollBy({ top: 900, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 800));
  await saveShot("project_detail_map_next.png");

  // 8. Open Lightbox Modal
  console.log("Opening Lightbox Modal...");
  await page.evaluate(() => {
    const galleryCard = document.querySelector("[data-cursor='EXPAND']");
    if (galleryCard) galleryCard.click();
  });
  await new Promise((r) => setTimeout(r, 1000));
  await saveShot("project_detail_lightbox.png");

  await browser.close();
  console.log("All project page screenshots captured successfully!");
}

main().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
