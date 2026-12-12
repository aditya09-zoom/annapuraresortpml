# Project Overview — Annapurna Resort by PML

## Business Overview
- Business Name: Annapurna Resort by PML
- Domain: https://annapurnaresortbypml.com
- Address: 118, Himmat Singh Park Lane, Backside of Lighthouse, Near Prachi Chowk, Baliapanda Housing Board Colony, Puri, Odisha 752001, India
- Primary Phone / WhatsApp: +91 90318 62064
- Coordinates: 19.7902243, 85.8059492
- Category: Coastal Resort & Accommodation in Puri, Odisha

## Website Purpose
Provide a mobile-first, luxury-inspired hospitality web presence for Annapurna Resort by PML that highlights its verified location near Puri Sea Beach (Golden Beach) and Sri Jagannath Temple, enables direct WhatsApp and phone enquiries, and establishes strong local SEO foundations.

## Target Visitors
- Families planning a coastal holiday in Puri
- Pilgrims visiting Sri Jagannath Temple (~2 km away)
- Couples and leisure travellers seeking quiet accommodation near Puri Golden Beach

## Five-Page Structure
1. Home (`/`): 15-section luxury editorial homepage with standardized 6-card (2×3) responsive grids:
   - Hero (`HomeHero`) with separate desktop/mobile photography and scroll indicator
   - Welcome to Annapurna Resort (centered heading + two-column editorial 16:10 showcase)
   - Resort Highlights (`Experience the Difference`, 6-card 2×3 grid)
   - About the Resort (editorial text + dual-photo showcase)
   - Stay Comforts & Room Amenities (6-card 2×3 grid)
   - Resort Experience / Facilities (6-card 2×3 `.resort-card` grid with category tags)
   - Gallery Preview (`HomeGalleryPreview` 6-card 2×3 interactive grid with native `<dialog>` lightbox)
   - Nearby Attractions & Landmarks (6-card 2×3 grid)
   - Why Choose Annapurna Resort (6-card 2×3 grid)
   - Location & Connectivity (`Find Us & Plan Your Visit` with Google Map)
   - Guest Impressions (`Experiences Worth Remembering`, 6-card 2×3 verified rating summary & Google Maps link)
   - Puri Travel Journal / Blog Preview (6-card 2×3 article grid linking to `/blog/[slug]`)
   - Direct Booking Banner (`#9E2B25` Jagannath Red)
   - Frequently Asked Questions (accessible `<details>` accordion)
   - Final CTA (`resort-cta.webp` background)
   - Footer (`Footer`)
2. About (`/about`): Page hero, resort introduction, honest hospitality approach, guest essentials, property & surroundings, nearby landmarks, About FAQ, and final CTA.
3. Gallery (`/gallery`): Page hero, category filters (`All`, `Exterior`, `Interiors`, `Property`, `Surroundings`), 4:3 editorial grid, native `<dialog>` lightbox with keyboard/backdrop dismissal, Gallery FAQ, and final CTA.
4. Blog (`/blog` & `/blog/[slug]`): Page hero, featured guide, category filters, 5 original Puri travel & stay planning articles, dynamic detail pages with `Article` + `BreadcrumbList` schema, and Blog FAQ.
5. Contact (`/contact`): Page hero, verified NAP contact panel, validated stay enquiry form with honeypot spam check and WhatsApp submission fallback, embedded Google Map, nearby landmarks, Contact FAQ, and final CTA.

## Tech Stack
- Framework: Next.js 15 (App Router) & React 19
- Language: TypeScript
- Styling: Tailwind CSS v4 + CSS custom properties in `src/app/globals.css`
- Animations: Framer Motion (with `useReducedMotion()` and CSS `prefers-reduced-motion` support)
- Icons: `react-icons`
