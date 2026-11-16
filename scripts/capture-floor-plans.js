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

  console.log("Navigating to /floor-plans...");
  await page.goto("http://localhost:3000/floor-plans", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 1600)); // wait for stroke draw animation to settle

  await page.addStyleTag({
    content: `
      nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
      }
    `,
  });

  // 1. Blueprint View (Default state: Left list, Center blueprint, Right room inspect)
  console.log("Capturing 1. Blueprint View...");
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 600));
  await saveShot("floorplans_blueprint_view.png");

  // 2. Room Click (Click Master Bedroom Suite)
  console.log("Clicking Master Bedroom Suite...");
  await page.evaluate(() => {
    // Find room element corresponding to Master Bedroom
    const texts = Array.from(document.querySelectorAll("svg text"));
    const masterText = texts.find((t) => t.textContent && t.textContent.includes("MASTER BEDROOM"));
    if (masterText && masterText.parentElement) {
      masterText.parentElement.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });
  await new Promise((r) => setTimeout(r, 800));
  await saveShot("floorplans_room_click_inspect.png");

  // 3. Furnished View Toggle
  console.log("Toggling to Furnished View...");
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const furnishedBtn = buttons.find((b) => b.textContent && b.textContent.includes("Furnished View"));
    if (furnishedBtn) furnishedBtn.click();
  });
  await new Promise((r) => setTimeout(r, 1000));
  await saveShot("floorplans_furnished_view.png");

  // 4. Zoom & Pan State (Zoom In)
  console.log("Zooming into plan...");
  await page.evaluate(() => {
    const zoomInBtn = document.querySelector("button[title='Zoom In']");
    if (zoomInBtn) {
      zoomInBtn.click();
      zoomInBtn.click();
    }
  });
  await new Promise((r) => setTimeout(r, 800));
  await saveShot("floorplans_zoom_view.png");

  // 5. Mobile Phone Layout (390 x 844)
  console.log("Capturing Mobile Phone Viewport...");
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await mobilePage.goto("http://localhost:3000/floor-plans", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 1600));
  await mobilePage.addStyleTag({
    content: "nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] { display: none !important; }",
  });

  const saveMobileShot = async (name) => {
    const pubPath = path.join(publicDir, name);
    const artPath = path.join(artifactDir, name);
    await mobilePage.screenshot({ path: pubPath });
    await mobilePage.screenshot({ path: artPath });
    console.log(`Saved screenshot: ${name}`);
  };

  await saveMobileShot("floorplans_mobile_view.png");

  // Tap a room to open mobile bottom sheet
  await mobilePage.evaluate(() => {
    const btn = Array.from(document.querySelectorAll("button")).find(
      (b) => b.textContent && b.textContent.includes("View Photo & Specs")
    );
    if (btn) btn.click();
  });
  await new Promise((r) => setTimeout(r, 800));
  await saveMobileShot("floorplans_mobile_room_sheet.png");

  await mobilePage.close();
  await browser.close();
  console.log("All floor plan screenshots captured successfully!");
}

main().catch((err) => {
  console.error("Error capturing floor plan screenshots:", err);
  process.exit(1);
});
