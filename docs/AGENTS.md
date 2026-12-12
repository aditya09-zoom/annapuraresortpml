# AGENTS.md — Instructions for Future AI Coding Agents

Read this file completely before modifying any file in this repository.

## 1. Project Identity & Purpose
- Property: Annapurna Resort by PML
- Domain: `https://annapurnaresortbypml.com`
- Location: 118, Himmat Singh Park Lane, Backside of Lighthouse, Near Prachi Chowk, Baliapanda Housing Board Colony, Puri, Odisha 752001, India
- Coordinates: `19.7902243, 85.8059492`
- Primary Phone / WhatsApp: `+91 90318 62064` (`919031862064`)
- Purpose: Complete 5-page mobile-first luxury-inspired hospitality website with strong local SEO, Google Maps integration, and direct WhatsApp/phone booking enquiries.

## 2. Business Information Handling (Strict Rules)
- Single Source of Truth: All NAP, coordinates, phone numbers, nearby attractions, and FAQs live in `src/data/resort.ts`.
- Never fabricate: Do NOT invent room rates, awards, certifications, history, emails, social media profiles, or fake guest reviews.
- NAP Consistency: Keep Business Name, Address, and Phone identical across UI, footer, and JSON-LD schema.

## 3. Architecture & Folder Structure
- `src/app/` — Next.js App Router (`page.tsx`, `about/page.tsx`, `gallery/page.tsx`, `blog/page.tsx`, `blog/[slug]/page.tsx`, `contact/page.tsx`, `sitemap.ts`, `robots.ts`, `layout.tsx`, `globals.css`).
- `src/components/layout/` — `Navbar.tsx`, `Footer.tsx`
- `src/components/sections/` — `HomeHero.tsx`, `PageHero.tsx`, `DirectBookingBanner.tsx`, `ContactMapSection.tsx`, `FinalCtaSection.tsx`, `GalleryClient.tsx`, `BlogListClient.tsx`, `ContactForm.tsx`
- `src/components/ui/` — `SectionHeading.tsx`, `FaqAccordion.tsx`
- `src/components/common/` — `FloatingWidgets.tsx`, `JsonLd.tsx`, `MotionPrimitives.tsx`
- `src/data/` — `resort.ts`, `blog.ts`
- `public/images/` — Local WebP images only.

## 4. Design System & Colour Palette
Defined in `src/app/globals.css`:
- `--navy: #0F2E45` (Navbar, headings, footer, main text)
- `--teal: #2F7F82` (Links, icons, secondary buttons, hover states)
- `--white: #FFFFFF` (Main backgrounds and cards)
- `--sand: #F4EBDD` (Highlight sections and alternate backgrounds)
- `--sand-border: #E8D9BF` (Card borders and dividers)
- `--coral: #E07A5F` (ONLY primary booking CTA buttons, paired with `--navy` text)
- `--jagannath-red: #9E2B25` (ONLY direct booking banner background, paired with white text and white button with red text)
- `--slate: #3A4F5E` (Secondary text and descriptions)
- No gradients anywhere.
- Only permitted image overlay: `rgba(15, 46, 69, 0.8)`.

## 5. Typography & Buttons
- Headings: `Cormorant Garamond` (`500`, `600`) via `--font-cormorant`.
- Body: `Inter` (`400`, `500`, `600`) via `--font-inter`.
- Buttons: `4px` border-radius, `14px 28px` padding, `600` weight, hover lift (`translateY(-2px)`).

## 6. Component & Accessibility Conventions
- Use native `<dialog>` with `showModal()` and `closedby="any"` (plus pointer-bounds click fallback for Safari) for the mobile navigation drawer and gallery lightbox.
- Use native `<details>`/`<summary>` for FAQ accordions.
- Never add `role="dialog"` or `aria-modal` to native `<dialog>`.
- Keep animations subtle and respect `prefers-reduced-motion` (`useReducedMotion()` in `MotionPrimitives.tsx` and `@media (prefers-reduced-motion: reduce)` in `globals.css`).

## 7. Image Guidelines
- Desktop hero (`public/images/hero-resort-desktop.webp`) and mobile hero (`public/images/hero-resort-mobile.webp`) MUST remain separate compositions (never crop desktop for mobile).
- Hero LCP images use `priority` and `fetchPriority="high"` without `loading="lazy"`.
- Below-the-fold images use `loading="lazy"`.
- Never hotlink unstable Google Maps image URLs; store all images locally in `public/images/`.

## 8. SEO, Widgets & Security
- Maintain `Resort`, `WebSite`, `BreadcrumbList`, `FAQPage`, and `Article` JSON-LD via `src/components/common/JsonLd.tsx`.
- Keep `FloatingWidgets.tsx` (WhatsApp green `#25D366` + Call `tel:`) fixed bottom-right without overlapping CTAs.
- Do NOT create `.env` files or expose credentials in client code.
- If Supabase or backend functionality is added later, preserve existing working routes and never fake form submissions.
- Do NOT push code to GitHub unless explicitly instructed by the user.

## 9. Documentation & Testing Checklist
- Update `docs/CHANGELOG.md` and relevant `/docs/` files whenever features, routes, or images change.
- Before concluding any task, verify:
  1. TypeScript check (`npx tsc --noEmit`) passes with 0 errors.
  2. All 5 main routes (`/`, `/about`, `/gallery`, `/blog`, `/contact`) and `/blog/[slug]` render HTTP 200 without runtime errors.
  3. All local images in `public/images/` load with no broken assets.
  4. Mobile (360px–768px) and desktop (1024px–1920px) layouts have no horizontal overflow.
