# Realistic images pack — Balaji Imperial

No code or JSON changes are needed. Everything uses the same filenames your site already loads.

## Install (2 minutes)
1. Extract this zip into your project root (the folder that has `package.json`). Choose "merge" / "replace files".
   This replaces the 7 floor-plan drawings and the blueprint gallery image.
2. Download real photographs (needs internet):
   ```
   node scripts/fetch-stock-photos.mjs
   ```
   Your old cartoon placeholders are backed up in `public/images/_placeholder-backup/`.
3. Restart `npm run dev` and hard-refresh the browser (Ctrl+Shift+R).

## What you get
- **Floor plans (7 files)** — architect-style drawings (walls, doors, windows, furniture, dimension lines,
  title block, room schedule) generated from the sizes in `projects.json`, so each plan matches its listing.
- **Blueprint image** for the gallery page (`public/images/gallery/walkthrough-blueprint.jpg`).
- **Photo downloader** — 21 real photos: tower exteriors, a villa with pool, a living room.
  Only 6 distinct photos are used (cropped differently), so some repeat across projects.

## Important before launch
- These photos are **stand-ins, not your buildings**. Real-estate advertising rules (and RERA) expect
  buyers to see the actual project. Replace with your own photos/renders using the same filenames:
  `hero.jpg`, `exterior-1.jpg`, `interior-living.jpg`, `floorplan-*.png` in `public/images/projects/<project-id>/`.
- Photos come from Unsplash (free to use, no attribution required, but not exclusive to you).
- Floor plans are marked "NOT TO SCALE • FOR ILLUSTRATION". Replace with your architect's drawings when ready.

## Use different photos
Open `scripts/fetch-stock-photos.mjs`, edit the `PHOTOS` list (paste another Unsplash photo id), run it again.
Only use photos marked "Free to use under the Unsplash License" (not the ones with the Unsplash+ badge).

## Regenerate floor plans after editing sizes in projects.json
```
pip install pillow
python scripts/generate-floorplans.py src/data/projects.json public/images
```
