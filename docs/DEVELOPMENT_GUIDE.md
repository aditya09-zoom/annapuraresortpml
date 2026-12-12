# Development Guide — Annapurna Resort by PML

## Architecture & Folder Structure
```text
annapurnaresortbypml/
  docs/                  # Project, design, SEO, image, and agent documentation
  public/images/         # Local WebP assets (hero desktop/mobile, CTA, gallery/)
  src/
    app/                 # Next.js App Router pages, layout, sitemap, robots, globals.css
      about/page.tsx
      gallery/page.tsx
      blog/page.tsx
      blog/[slug]/page.tsx
      contact/page.tsx
    components/
      common/            # FloatingWidgets, JsonLd, MotionPrimitives
      layout/            # Navbar, Footer
      sections/          # HomeHero, PageHero, DirectBookingBanner, ContactMapSection, FinalCtaSection, GalleryClient, BlogListClient, ContactForm
      ui/                # SectionHeading, FaqAccordion
    data/
      resort.ts          # Verified business NAP, coordinates, highlights, FAQs, gallery metadata
      blog.ts            # Structured Puri travel & resort blog articles
```

## Setup & Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`.

## Dependencies
- `next` (`^15.2.0`), `react` (`^19.0.0`), `react-dom` (`^19.0.0`)
- `framer-motion` (`^12.0.0`)
- `react-icons` (`^5.5.0`)
- `tailwindcss` (`^4.0.0`), `@tailwindcss/postcss` (`^4.0.0`), `typescript` (`^5.7.0`)

## Routing & Data Management
- Static routes: `/`, `/about`, `/gallery`, `/blog`, `/contact`
- Dynamic route: `/blog/[slug]` with `generateStaticParams()` reading from `src/data/blog.ts`.
- All resort NAP, phone numbers, coordinates, and FAQs live in `src/data/resort.ts`. Update this single file to keep all pages and JSON-LD synchronized.
- No `.env` file is required or used.
