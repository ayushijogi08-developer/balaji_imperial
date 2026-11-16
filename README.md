# Balaji Imperial — Architectural Builder & Residences Website

> **"Blueprint meets luxury"** — A bespoke, award-level web experience for **Balaji Imperial**, an architectural builder and construction company based in Nanded, Maharashtra, India. Engineered to deliver the tactile refinement of an haute-couture architecture atelier rather than a generic real-estate portal.

---

## 🏛️ Design Philosophy & Palette

- **Palette**:
  - Deep Ink Navy (`#0A1628`): Monolithic foundation, representing permanence and tectonic weight.
  - Warm Architectural Ivory (`#F3EEE4`): Limestone and vellum tactile clarity.
  - Brass Gold (`#B8924A`): Refined metallic dimension lines, accents, and callouts.
  - Blueprint Blue (`#1F3A5F`): Delicate 1px structural grid lines, crosshairs, and datum markers.
- **Typography**:
  - Headings: *Cormorant Garamond* (light, italicized accents, tight architectural tracking).
  - Body: *Manrope* (legible, contemporary sans-serif engineered for digital screens).
  - Technical Notation: *JetBrains Mono* (coordinates, CAD room dimensions, MahaRERA tags, elevations).
- **Architectural Motifs**:
  - Precision dimension arrows (`12'-6"`, `28'-0"`).
  - Live coordinate badges (`[LAT 19.1383° N // LON 77.3210° E]`).
  - Subtle analog film grain texture across dark sections.
  - Blueprint-to-reality interactive crossfade transformations.

---

## ⚡ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Smooth Motion & Physics**: [Lenis Smooth Scroll](https://github.com/darkroomengineering/lenis)
- **High-Performance Motion**: [GSAP 3 + ScrollTrigger](https://greensock.com/gsap/)
- **Page Transitions & Flip Layouts**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Image Pipeline**: Modern Next.js Image Optimization with WebP and AVIF formats.

---

## 📁 100% Data-Driven Architecture (Zero Hardcoding)

Every piece of text, phone number, WhatsApp concierge link, RERA registration, and project detail is completely decoupled into editable JSON files. The owner or site administrator can update or launch new residences without editing TypeScript or React components.

```
builder/
├── data/
│   ├── site.json          # Company credentials, contacts, counters, testimonials, founder story
│   └── projects.json      # All residences, pricing, CAD layouts, amenities, map coordinates
├── public/
│   └── images/
│       └── projects/
│           ├── imperial-heights/
│           ├── imperial-residency/
│           ├── imperial-crown/
│           └── ... (project image folders)
└── CONTENT_GUIDE.md       # Pre-launch step-by-step checklist
```

---

## 📝 How to Update Site Information (`data/site.json`)

Open [`data/site.json`](file:///c:/Users/Darshan%20Jogi/Downloads/builder/data/site.json) to configure global settings:

1. **Company & Contacts**:
   - `companyName`: Name of the firm (e.g. `"Balaji Imperial"`).
   - `phone`: Raw phone number with country code (`"+919876543210"`).
   - `phoneDisplay`: Formatted display phone (`"+91 98765 43210"`).
   - `whatsappNumber`: Phone number for direct WhatsApp messaging (`"919876543210"`).
   - `whatsappDefaultMessage`: Pre-filled text when a client taps the WhatsApp button.
   - `email`: Official email (`"concierge@balaji-imperial.sample.com"`).
2. **MahaRERA & Legal**:
   - `reraNumber`: State RERA registration code (e.g. `"P52400012345"`).
3. **Office Addresses & Coordinates**:
   - `officeAddress`: Physical office address, GPS coordinates, and Google Maps CID link.
4. **Animated Counter Numbers**:
   - `counters.yearsExperience`: `"24+"`
   - `counters.deliveredLandmarks`: `"18+"`
   - `counters.happyFamilies`: `"1,450+"`
   - `counters.sqFtConstructed`: `"2.4M"`
5. **Toggle Sample Notice**:
   - `showSampleNotice`: Set to `false` when deploying the live website with verified client details. This instantly hides the "Sample Architectural Showcase" badge in the footer.

---

## 🏗️ How to Add a New Project (`data/projects.json`)

To add a new apartment project, open [`data/projects.json`](file:///c:/Users/Darshan%20Jogi/Downloads/builder/data/projects.json) and add a new JSON object to the array:

```json
{
  "id": "imperial-solitaire",
  "name": "Imperial Solitaire",
  "tagline": "Private Sky Villas on VIP Road",
  "status": "Ongoing",
  "location": "VIP Road, Nanded",
  "city": "Nanded",
  "state": "Maharashtra",
  "coordinates": "19.1410° N, 77.3190° E",
  "elevation": "+365m MSL",
  "bhkOptions": "3 & 4 BHK Sky Villas",
  "areaSqFt": "2,150 - 3,400 sq.ft",
  "price": "₹1.45 Cr onwards",
  "reraNumber": "P52400098765",
  "possession": "December 2026",
  "floors": "G + 16 Floors",
  "shortDescription": "Sixteen storeys of monolithic limestone and acoustic double glazing overlooking green riverbeds.",
  "architecturalConcept": "Designed with passive bioclimatic cooling and double-height private sky terraces.",
  "amenities": [
    "Infinity Rooftop Pool",
    "Private Elevator Vestibule",
    "EV Fast-Charging Bays",
    "Biometric Smart Access",
    "Double-Height Entrance Lobby",
    "Solar Microgrid Backup"
  ],
  "nearbyPlaces": [
    { "place": "Airport Road Junction", "distance": "1.2 km (4 mins)" },
    { "place": "Dr. Shankarrao Chavan Medical College", "distance": "2.8 km (8 mins)" },
    { "place": "City Center Mall", "distance": "3.5 km (10 mins)" }
  ],
  "mapLocation": {
    "latitude": 19.1410,
    "longitude": 77.3190,
    "addressText": "Plot 42, VIP Road, Nanded, Maharashtra 431602"
  },
  "specs": {
    "ceilingHeight": "11'-6\" Clear Floor-to-Ceiling Volume",
    "structure": "Earthquake Resistant RCC Shear Wall Frame (Zone III Compliance)",
    "glazing": "Acoustic Double Laminated DGU Glass (Saint-Gobain / Equivalent)",
    "flooring": "Imported Statuario Italian Marble in Living & Dining",
    "fittings": "Grohe Concetto / Kohler Purist Brassware",
    "automation": "Schneider KNX Intelligent Home Automation with Scene Controls"
  },
  "images": [
    "/images/projects/imperial-solitaire/hero.jpg",
    "/images/projects/imperial-solitaire/exterior-1.jpg",
    "/images/projects/imperial-solitaire/interior-living.jpg"
  ],
  "interior": [
    "/images/projects/imperial-solitaire/interior-living.jpg"
  ],
  "floorPlan": [
    {
      "type": "3 BHK Sky Villa",
      "carpetArea": "1,620 sq.ft",
      "superBuiltUp": "2,150 sq.ft",
      "dimensionString": "1,620 sq.ft Carpet • 3 Bed, 3 Bath, Sky Terrace",
      "description": "Cross-ventilated floor plate featuring east-facing sunrise balconies and private staff quarters.",
      "image": "/images/projects/imperial-solitaire/floorplan-3bhk.png",
      "cadLayout": {
        "livingSalon": "28'-0\" x 18'-6\"",
        "masterSuite": "19'-0\" x 15'-0\"",
        "skyBalcony": "30'-0\" x 7'-0\"",
        "kitchenPrep": "15'-6\" x 11'-0\""
      }
    }
  ]
}
```

### Image Placement Rules
Create a folder inside `/public/images/projects/` with the project's `id`:
- `/public/images/projects/[project-id]/hero.jpg` (1920x1080 recommended)
- `/public/images/projects/[project-id]/exterior-1.jpg`
- `/public/images/projects/[project-id]/interior-living.jpg`
- `/public/images/projects/[project-id]/floorplan-3bhk.png`

The website automatically creates the dynamic `/projects/[project-id]` page, links it in the project directory, and integrates it into the interactive **Floor Plans Studio** (`/floor-plans`).

---

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000

# 4. Production build test
npm run build

# 5. Start production preview
npm run start
```

---

## 🌐 Deploying to Vercel

The project is built specifically for zero-configuration deployment on **Vercel**.

### Option A: Via GitHub (Recommended)
1. Push this repository to GitHub or GitLab.
2. Sign in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Next.js will be detected automatically:
   - **Framework Preset**: Next.js
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
5. Click **"Deploy"**. Your site will be live on a `*.vercel.app` URL within 90 seconds.

### Option B: Via Vercel CLI
```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

### Adding Your Custom Domain
1. In your Vercel Project Dashboard, navigate to **Settings > Domains**.
2. Enter your custom domain (e.g. `balaji-imperial.com` or `www.balaji-imperial.com`).
3. Add the DNS records in your domain registrar (GoDaddy, Namecheap, Google Domains):
   - **A Record**: `@` points to `76.76.21.21`
   - **CNAME Record**: `www` points to `cname.vercel-dns.com`
4. SSL certificates are provisioned automatically by Vercel.

---

## 🔍 SEO & Rich Snippets

- **OpenGraph & Twitter Cards**: Dynamic social sharing cards generated for home, projects, and floor plans.
- **Dynamic XML Sitemap**: Generated automatically at `/sitemap.xml` with all 6 projects, floor plans, and priority rankings.
- **Robots.txt**: Auto-generated at `/robots.txt`.
- **Schema.org JSON-LD**: Embedded `RealEstateAgent` and `GeneralContractor` structured data with office coordinates, Maharashtra coverage, MahaRERA tags, and contact links.

---

## ♿ Accessibility & Reduced-Motion

- Automatically honors `prefers-reduced-motion`: Disables smooth scroll hijacking in Lenis and hides the magnetic lag cursor.
- Mobile touch detection: Touchscreens automatically bypass desktop mouse drag cursor listeners in favor of native swipe gestures.
