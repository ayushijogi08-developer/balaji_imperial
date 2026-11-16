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

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });

  console.log("Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", {
    waitUntil: "networkidle2",
    timeout: 30000,
  });

  // Inject CSS to hide Next.js dev tools watermark
  await page.addStyleTag({
    content: `
      nextjs-portal, [data-nextjs-dev-tools-button], [data-nextjs-toast] {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
      }
    `,
  });

  await new Promise((r) => setTimeout(r, 1500));

  const artifactDir =
    "C:\\Users\\Darshan Jogi\\.gemini\\antigravity\\brain\\de95c35e-5770-468c-babe-5484fe571f03";
  const publicDir = path.join(__dirname, "..", "public");

  if (!fs.existsSync(artifactDir)) {
    fs.mkdirSync(artifactDir, { recursive: true });
  }

  async function saveScreenshot(name, selector) {
    if (selector) {
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (el) el.scrollIntoView();
      }, selector);
      await new Promise((r) => setTimeout(r, 1000));
    }
    const publicPath = path.join(publicDir, name);
    const artifactPath = path.join(artifactDir, name);
    await page.screenshot({ path: publicPath });
    await page.screenshot({ path: artifactPath });
    console.log(`Saved screenshot ${name} to public and artifact dirs`);
  }

  // 1. Hero
  await saveScreenshot("balaji_hero.png", null);

  // 2. Philosophy
  await saveScreenshot("balaji_philosophy.png", "#about");

  // 3. Projects Showcase
  await saveScreenshot("balaji_projects.png", "#projects");

  // 4. Floor Plans Studio
  await saveScreenshot("balaji_floorplans.png", "#floor-plans");

  // 5. Contact & Footer with Sample Notice
  await saveScreenshot("balaji_footer.png", "footer");

  // 6. Full page
  const fullPublic = path.join(publicDir, "balaji_fullpage.png");
  const fullArtifact = path.join(artifactDir, "balaji_fullpage.png");
  await page.screenshot({ path: fullPublic, fullPage: true });
  await page.screenshot({ path: fullArtifact, fullPage: true });
  console.log("Saved full page screenshot");

  await browser.close();
  console.log("All updated screenshots captured successfully!");
}

main().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
