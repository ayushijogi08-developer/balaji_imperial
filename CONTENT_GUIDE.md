# Balaji Imperial — Content & Go-Live Guide

This website is engineered so that **100% of all business content, contact information, project details, floor plans, and images can be updated without touching any code**.

All editable content lives in two data files and one asset directory:
1. **`/data/site.json`** — Company details, phone, WhatsApp, email, office address, counters, team, testimonials, and why choose us points.
2. **`/data/projects.json`** — Complete project portfolio, flats, sizes, pricing, amenities, nearby places, and CAD floor plan layouts.
3. **`/public/images/projects/[project-slug]/`** — Project photography and CAD blueprint images.

---

## Pre-Launch Checklist

- [ ] **1. Disable Sample Content Notice**: In `/data/site.json`, set `"showSampleNotice": false`.
- [ ] **2. Update Company Details**: Put real company name, tagline, RERA registration, and year.
- [ ] **3. Update Contact & WhatsApp**: Enter the real phone number and WhatsApp number (with country code `91` without `+` or spaces).
- [ ] **4. Update Office Address**: Change `officeAddress` and `secondaryOffice` to real physical locations.
- [ ] **5. Update Metrics & Counters**: Enter real numbers for delivered projects, families housed, and square feet built.
- [ ] **6. Replace Sample Projects**: Update `/data/projects.json` with real projects, configurations, prices, and amenities.
- [ ] **7. Drop In Real Project Photos**: Replace placeholder files in `/public/images/projects/[project-slug]/` with real photos using the exact same filenames.

---

## 1. Updating `/data/site.json`

Open [data/site.json](file:///c:/Users/Darshan%20Jogi/Downloads/builder/data/site.json). Below is the reference for every field:

| Field | Description | Current Sample Value | Real Example |
| :--- | :--- | :--- | :--- |
| `showSampleNotice` | Shows/hides the footer sample warning | `true` | Set to `false` when launching |
| `companyName` | Full legal or brand name | `"Balaji Imperial"` | `"Balaji Imperial Builders"` |
| `brandMonogram` | 1-letter monogram used in logo icon | `"B"` | `"B"` |
| `tagline` | Short brand motto | `"Blueprint Meets Luxury"` | `"Crafting Architectural Sanctuaries"` |
| `subTagline` | Secondary brand motto | `"Monumental sanctuaries in stone & light"` | `"Enduring Luxury Homes in Maharashtra"` |
| `establishedYear` | Year established | `"2004"` | `"2004"` |
| `state` | State of operation | `"Maharashtra"` | `"Maharashtra"` |
| `reraNumber` | Master builder MahaRERA ID | `"P00000000000"` | `"P52100049281"` |
| `phone` | Direct contact number | `"+91 98765 43210"` | `"+91 98220 12345"` |
| `phoneDisplay` | Formatted phone for display | `"+91 98765 43210"` | `"+91 (020) 2567 4400"` |
| `whatsappNumber` | Pure digits for wa.me link (no `+` or `-`) | `"919876543210"` | `"919822012345"` |
| `whatsappDefaultMessage`| Default greeting sent when clicking WhatsApp | `"Hello Balaji Imperial..."` | `"Hello Balaji Imperial, I'd like to book a site visit."` |
| `email` | Inquiries email | `"contact@sample-balaji-imperial.com"` | `"sales@balajiimperial.com"` |
| `officeAddress.title` | Primary office title | `"Headquarters & Experience Atelier"` | `"Corporate Atelier"` |
| `officeAddress.fullAddress` | Complete postal address | `"Sample Address, Nanded, Maharashtra 431601"` | Real physical address |
| `officeAddress.city` | City name | `"Nanded"` | `"Pune"` / `"Nanded"` |
| `officeAddress.coordinates` | Latitude / Longitude | `"19.1383° N, 77.3210° E"` | Actual GPS coordinates |
| `officeTimings` | Visiting hours | `"Monday to Saturday: 10:00 AM – 6:30 PM"` | Real working hours |
| `counters.yearsExperience` | Years in business | `"20+"` | `"22+"` |
| `counters.deliveredLandmarks` | Completed developments | `"25+"` | `"28+"` |
| `counters.happyFamilies` | Homeowners served | `"1,200+"` | `"1,840+"` |
| `counters.sqFtConstructed` | Total area built | `"3.5M+"` | `"4.2M+"` |
| `founder.name` | Founder name | `"Sample Founder & Managing Director"` | Real founder name |
| `founder.title` | Founder designation | `"Founder & Principal Builder"` | Real designation |
| `founder.quote` | Architectural manifesto quote | Architectural quote | Quote from leadership |
| `founder.story` | Short narrative on craftsmanship | Paragraph on company heritage | Real brand story |
| `testimonials` | Array of customer reviews | 3 sample homeowner quotes | Real customer feedback |
| `whyChooseUs` | 4 pillars of engineering quality | 4 architectural tenets | Real structural specifications |

---

## 2. Updating `/data/projects.json`

Open [data/projects.json](file:///c:/Users/Darshan%20Jogi/Downloads/builder/data/projects.json). Every project is an object with the following fields:

```json
{
  "id": "project-slug",                  // Unique identifier used in folder names (lowercase, hyphens)
  "name": "Imperial Heights",           // Project name displayed across site
  "tagline": "Sky Residences...",       // Architectural subtitle
  "status": "Ongoing",                  // "Ongoing" | "Upcoming" | "Completed"
  "location": "VIP Road, Nanded",       // Neighborhood / locality
  "city": "Nanded",                     // City
  "state": "Maharashtra",               // State
  "coordinates": "19.1425° N, 77.3190° E", // Latitude & Longitude
  "elevation": "+360m MSL",             // Site elevation
  "bhkOptions": "2, 3 & 4.5 BHK",       // Flat configurations
  "areaSqFt": "1,350 – 2,950 sq.ft",    // Carpet / super built-up range
  "price": "₹65 Lakhs onwards",         // Starting price or "Price on Request"
  "reraNumber": "MahaRERA: P521000...", // Project MahaRERA registration number
  "possession": "December 2026",        // Handover date or "Ready to Move"
  "floors": "22 Storeys • 2 Towers",    // Tower structure
  "shortDescription": "...",            // 2-3 sentence overview
  "architecturalConcept": "...",        // Structural and design narrative
  "amenities": [                        // Array of amenities
    "Biometric High-Speed Elevators",
    "Rooftop Infinity Horizon Pool"
  ],
  "nearbyPlaces": [                     // Neighborhood landmarks & travel times
    { "place": "City Hospital", "distance": "5 Mins (1.8 km)" },
    { "place": "Railway Station", "distance": "12 Mins (4.5 km)" }
  ],
  "specs": {                            // Structural specifications table
    "ceilingHeight": "11'-0\" Clear Height",
    "structure": "Earthquake Resistant RCC Shear Wall",
    "glazing": "Double-Glazed Acoustic Glass",
    "flooring": "Italian Botticino Marble",
    "fittings": "German Chrome Brassware",
    "automation": "Smart Biometric Video Door Phone"
  },
  "images": [                           // Array of 4 photo paths
    "/images/projects/project-slug/hero.jpg",
    "/images/projects/project-slug/exterior-1.jpg",
    "/images/projects/project-slug/interior-living.jpg",
    "/images/projects/project-slug/floorplan-3bhk.png"
  ],
  "floorPlan": [                        // Interactive CAD floor plans
    {
      "type": "3 BHK Premium Residence",
      "carpetArea": "1,680 sq.ft",
      "superBuiltUp": "2,180 sq.ft",
      "dimensionString": "52'-0\" x 42'-0\"",
      "description": "Cross-ventilated living-dining room with continuous deck...",
      "image": "/images/projects/project-slug/floorplan-3bhk.png",
      "cadLayout": {
        "livingSalon": "26'-0\" x 17'-6\"",
        "masterSuite": "18'-0\" x 14'-0\"",
        "skyBalcony": "28'-0\" x 6'-6\"",
        "kitchenPrep": "14'-0\" x 10'-6\""
      }
    }
  ]
}
```

---

## 3. Image Replacement Guide

All images are loaded locally from `/public/images/projects/[project-slug]/`.

### Recommended Dimensions:
- **`hero.jpg`**: `1920 × 1080 px` (Aspect ratio 16:9, landscape, high-res facade/exterior)
- **`exterior-1.jpg`**: `1600 × 1000 px` (Aspect ratio 16:10, landscape, angle or aerial view)
- **`interior-living.jpg`**: `1600 × 1000 px` (Aspect ratio 16:10, interior living/dining salon)
- **`floorplan-2bhk.png`**: `1200 × 900 px` (CAD drawing or 2D floor plan layout)
- **`floorplan-3bhk.png`**: `1200 × 900 px` (CAD drawing or 2D floor plan layout)

### How to replace:
1. Copy your photograph or render.
2. Rename it to match the filename (e.g. `hero.jpg`).
3. Paste it into `public/images/projects/[project-slug]/`, overwriting the existing placeholder.
4. Refresh your browser — the website will immediately show your new photo!

---

## 4. Disabling the Sample Content Notice

In [data/site.json](file:///c:/Users/Darshan Jogi/Downloads/builder/data/site.json), change line:
```json
"showSampleNotice": true
```
to:
```json
"showSampleNotice": false
```
The yellow notice banner in the footer will automatically disappear.
