// Downloads free-to-use REAL photographs (Unsplash License) into the exact filenames the
// website already uses, so no code or JSON needs to change.
//
//   node scripts/fetch-stock-photos.mjs          # download everything
//   node scripts/fetch-stock-photos.mjs --dry    # just print what it would download
//
// Your original placeholder images are copied to public/images/_placeholder-backup first.
// These are TEMPORARY stand-ins: they are NOT your buildings. Replace them with your real
// project photos (same filenames) before launch.

import { mkdir, writeFile, copyFile, access } from "node:fs/promises";
import path from "node:path";

const DRY = process.argv.includes("--dry");
const IMG = path.join(process.cwd(), "public", "images");
const BACKUP = path.join(IMG, "_placeholder-backup");
const BASE = "https://images.unsplash.com/";

// Verified "Free to use under the Unsplash License" photos.
// To use a different photo: open it on unsplash.com, right-click the picture -> copy image
// address, and paste the part that looks like  photo-1234567890123-abcdef123456  below.
const PHOTOS = {
  towerDouble:    "photo-1545324418-cc1a3fa10c00", // Full modern residential building with balconies & trees
  towerSoaring:   "photo-1567496898669-ee935f5f647a", // Sleek modern residential tower with balconies
  buildingModern: "photo-1574362848149-11496d93a7c7", // Contemporary botanical apartment community with trees & garden
  villaPool:      "photo-1600596542815-ffad4c1539a9", // Full modern luxury architectural villa with swimming pool
  buildingHeritage: "photo-1545324418-cc1a3fa10c00", // Full modern multi-storey residential building with balconies
  estateParkview: "photo-1600585154340-be6161a56a0c", // Contemporary botanical residence with lush green garden & tree
  facadeGrid:     "photo-1763403030697-de26bfa86d0c", // balcony pattern, close facade
  livingRoom:     "photo-1600607687939-ce8a6c25118c", // luxury living room with wood ceiling
};

// [photo, focalX, focalY, zoom]
const SLOTS = {
  "imperial-heights":   { hero: ["towerDouble", .5, .5, 1],       ext: ["towerSoaring", .5, .5, 1],   int: ["livingRoom", .5, .5, 1] },
  "imperial-residency": { hero: ["towerSoaring", .5, .55, 1],     ext: ["towerDouble", .5, .5, 1],    int: ["livingRoom", .2, .5, 1.35] },
  "imperial-crown":     { hero: ["buildingModern", .5, .48, 1],   ext: ["facadeGrid", .5, .5, 1],     int: ["livingRoom", .8, .5, 1.35] },
  "imperial-villas":    { hero: ["villaPool", .5, .5, 1],         ext: ["villaPool", .5, .5, 1.2],    int: ["livingRoom", .5, .6, 1.7] },
  "imperial-heritage":  { hero: ["buildingHeritage", .5, .5, 1],  ext: ["buildingModern", .5, .5, 1], int: ["livingRoom", .5, .35, 1.5] },
  "imperial-parkview":  { hero: ["estateParkview", .5, .5, 1],    ext: ["buildingHeritage", .5, .5, 1], int: ["livingRoom", .6, .6, 1.3] },
};
const FILES = { hero: ["hero.jpg", 1920, 1080], ext: ["exterior-1.jpg", 1600, 1000], int: ["interior-living.jpg", 1600, 1000] };
// gallery video thumbnails reuse project heroes
const GALLERY = {
  "walkthrough-heights.jpg":   ["imperial-heights", "hero"],
  "walkthrough-residency.jpg": ["imperial-residency", "hero"],
  "walkthrough-villas.jpg":    ["imperial-villas", "hero"],
};

const url = ([key, fx, fy, fz], w, h) =>
  `${BASE}${PHOTOS[key]}?auto=format&fit=crop&crop=focalpoint&fp-x=${fx}&fp-y=${fy}&fp-z=${fz}&w=${w}&h=${h}&q=82&fm=jpg`;

const exists = (p) => access(p).then(() => true, () => false);

async function backup(file) {
  const rel = path.relative(IMG, file);
  const dest = path.join(BACKUP, rel);
  if ((await exists(file)) && !(await exists(dest))) {
    await mkdir(path.dirname(dest), { recursive: true });
    await copyFile(file, dest);
  }
}

async function download(u, file) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0 (balaji-imperial-dev)" } });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 10_000) throw new Error("file too small (" + buf.length + " bytes)");
      await mkdir(path.dirname(file), { recursive: true });
      await backup(file);
      await writeFile(file, buf);
      return buf.length;
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise((r) => setTimeout(r, 800 * attempt));
    }
  }
}

const jobs = [];
for (const [id, slots] of Object.entries(SLOTS)) {
  for (const [slot, [name, w, h]] of Object.entries(FILES)) {
    jobs.push({ file: path.join(IMG, "projects", id, name), u: url(slots[slot], w, h) });
  }
}
for (const [name, [id, slot]] of Object.entries(GALLERY)) {
  jobs.push({ file: path.join(IMG, "gallery", name), u: url(SLOTS[id][slot], 1280, 720) });
}

let ok = 0, fail = 0;
for (const j of jobs) {
  const rel = path.relative(process.cwd(), j.file);
  if (DRY) { console.log(rel, "\n   ", j.u); continue; }
  try {
    const n = await download(j.u, j.file);
    ok++;
    console.log("OK  ", rel, Math.round(n / 1024) + " KB");
  } catch (e) {
    fail++;
    console.log("FAIL", rel, "-", e.message);
  }
}
if (!DRY) {
  console.log(`\nDone: ${ok} downloaded, ${fail} failed.`);
  console.log("Originals are saved in public/images/_placeholder-backup. Restart `npm run dev` if it is running.");
  if (fail) process.exitCode = 1;
}
