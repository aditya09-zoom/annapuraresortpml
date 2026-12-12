# Annapurna Resort by PML

Official Next.js website for Annapurna Resort by PML, a coastal resort and accommodation property located in Baliapanda Housing Board Colony, Puri, Odisha—a 2–3 minute walk from Puri Sea Beach (Golden Beach) and roughly 2 km from Sri Jagannath Temple.

---

## Property Details

- Name: Annapurna Resort by PML
- Address: 118, Himmat Singh Park Lane, Backside of Lighthouse, Near Prachi Chowk,      Baliapanda Housing Board Colony, Puri, Odisha 752001, India
- Coordinates: `19.7902243, 85.8059492`
- Phone / WhatsApp: `+91 90318 62064`
- Hours: 24-Hour Front Desk & Guest Assistance
- Production Domain: `https://annapurnaresortbypml.com`

---

## Tech Stack

- Framework: Next.js 15 (App Router) & React 19
- Language: TypeScript (`^5.7.0`)
- Styling: Tailwind CSS v4 + CSS custom properties in `src/app/globals.css`
- Typography: `Cormorant Garamond` (headings) & `Inter` (body) via `next/font/google`
- Animations: Framer Motion (`^12.0.0`) + CSS keyframes respecting `prefers-reduced-motion`
- Icons: `react-icons` (`^5.5.0`)

---

## Pages & Features

- `/` (Homepage):
  - 3-Slide Cinematic Hero Carousel (`HomeHero`): Desktop (`16:9`) and mobile (`9:16`) compositions, 8s auto-rotation with subtle zoom (`1` → `1.05`), animated pagination progress bar, `01 / 03` counter, keyboard/swipe navigation, pause on hover/hidden tab, and subtle desktop scroll parallax.
  - 2×3 Card Sections: Resort Highlights, Stay Comforts & Room Amenities, Resort Experiences, Interactive Gallery Preview (native `<dialog>` lightbox), Nearby Attractions & Landmarks, Why Choose Annapurna Resort, Verified Guest Impressions, and Puri Travel Guides.
  - Location & Connectivity (`ContactMapSection`): Verified contact details, embedded Google Map, and directions CTA.
  - FAQ (`FaqAccordion`): Accessible native `<details>`/`<summary>` accordion.
  - Final Booking CTA (`FinalCtaSection`) & Floating Call / WhatsApp Widget (`FloatingWidgets`).
- `/about`: Property overview, verified guest essentials, why-choose highlights, nearby landmarks, and About FAQs.
- `/gallery`: Category filterable photo gallery (`All`, `Exterior`, `Interiors`, `Property`, `Surroundings`) with a responsive 2-column mobile / 3-column desktop grid and native `<dialog>` lightbox with keyboard navigation.
- `/blog` & `/blog/[slug]`: 6 original Puri travel & stay planning guides with category filtering and `Article` + `BreadcrumbList` JSON-LD schema.
- `/contact`: Verified NAP contact panel, stay enquiry form (`ContactForm`) with validation and WhatsApp handoff, Google Map, and Contact FAQs.
- SEO: `Resort`, `WebSite`, `FAQPage`, `BreadcrumbList`, and `Article` JSON-LD (`JsonLd`), plus dynamic `/sitemap.xml` and `/robots.txt`.

---

## Design System & Brand Palette

Defined in `src/app/globals.css`:

| Token | Hex | Usage |
| --- | --- | --- |
| `--navy` | `#12364A` | Navbar text (scrolled), headings, footer, primary text, layered shadow tints |
| `--teal` | `#347F7A` | Links, icons, secondary outline buttons, hover accents |
| `--white` | `#FFFDF9` | Ivory White primary page background and light text on dark surfaces |
| `--card` | `#FFFFFF` | Pure white card and panel surfaces with `--sand-border` borders |
| `--sand` | `#F5EBDD` | Warm Sand alternating section backgrounds and subtle highlight panels |
| `--sand-border` | `#E5D6C0` | Subtle sand-colored card borders and dividers |
| `--coral` | `#D97852` | Terracotta Coral primary booking and enquiry buttons |
| `--jagannath-red` | `#9E2B25` | Direct booking banner accent |
| `--slate` | `#53636A` | Slate Grey secondary body copy and muted metadata |

All cards (`.resort-card`, `.resort-panel`) share `18px` rounded corners, layered shadows, hover-only lifts/zooms (`@media (hover: hover)`), and full `prefers-reduced-motion` fallbacks.

---

## Project Structure

```text
├── docs/
│   ├── AGENTS.md              # Agent & business data guidelines
│   ├── CHANGELOG.md           # Chronological project history
│   ├── DESIGN_SYSTEM.md       # Colours, typography, card & button rules
│   ├── DEVELOPMENT_GUIDE.md   # Local setup & conventions
│   ├── IMAGE_GUIDELINES.md    # Image optimization & hero specs
│   ├── IMAGE_SOURCES.md       # Asset inventory & rights tracking
│   ├── PROJECT_OVERVIEW.md    # Architecture & page breakdown
│   └── SEO_STRATEGY.md        # Metadata, JSON-LD & Search Console checklist
├── public/images/
│   ├── hero/                  # Desktop (1344x756) & mobile (756x1344) hero WebP slides
│   ├── resort/                # Genuine local resort photos (exterior, rooms, surroundings)
│   ├── gallery/               # Local coastal resort WebP imagery
│   ├── hero-resort-desktop.webp
│   └── resort-cta.webp        # Twilight courtyard Final CTA image
└── src/
    ├── app/                   # Next.js App Router pages, layout, globals.css, robots, sitemap
    ├── components/
    │   ├── common/            # FloatingWidgets, JsonLd, MotionPrimitives
    │   ├── layout/            # Navbar, Footer
    │   ├── sections/          # HomeHero, HomeGalleryPreview, GalleryClient, ContactForm, etc.
    │   └── ui/                # SectionHeading, FaqAccordion
    └── data/
        ├── resort.ts          # Single source of truth for verified NAP, highlights, gallery, FAQs
        └── blog.ts            # Puri travel guide articles & Blog FAQs
```

---

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
3. Type-check, lint, or build for production:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   npm run start
   ```
