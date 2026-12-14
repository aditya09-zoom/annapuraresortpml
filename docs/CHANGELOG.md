# Changelog — Annapurna Resort by PML

## 2026-12-14 — Google Site Verification & Google Tag Manager Integration
### Updated
- Added Google Search Console verification meta tag (`IO8UM7vRfbZ0U8HSZlBMxb3MbjMG2GtoHrchTHaFO3I`) and Google Tag Manager (`GTM-MDMTW9ZF`) + `dataLayer`/`gtag` scripts directly inside `src/app/layout.tsx` (and `index.html`) across all routes.
- Removed `.env.example` and environment variable indirection so tags are embedded directly.

## 2026-12-11 — Homepage UI Redesign & Component Polish
### Added
- Created `src/components/sections/HomeGalleryPreview.tsx` providing an interactive asymmetric gallery preview on the homepage with a native `<dialog>` lightbox (keyboard Left/Right/Escape, backdrop click, and link to `/gallery`).
- Added `StaggerContainer` and `StaggerItem` stagger animation primitives in `src/components/common/MotionPrimitives.tsx`.

### Updated
- Standardized `.resort-card` (`12px` radius, `1px solid var(--sand-border)`, soft shadow, `translateY(-5px)` hover lift, `--teal` hover border) and `6px` button radius with tap feedback and `:focus-visible` outlines in `src/app/globals.css`.
- Added subtle CSS Ken Burns animation (`.hero-ken-burns`) to `src/components/sections/HomeHero.tsx`, smooth native `<details>` accordion disclosure transitions to `src/components/ui/FaqAccordion.tsx`, and `@starting-style` `<dialog>` transitions in `src/app/globals.css` (all respecting `prefers-reduced-motion`).
- Redesigned `src/app/page.tsx` sections with varied editorial layouts: two-column Welcome section, staggered Highlights cards, dual-photo About showcase, categorized Experience cards (`src/data/resort.ts`), interactive Gallery Preview, and split editorial Why Choose Us section.
- Polished `src/components/sections/DirectBookingBanner.tsx` (added direct phone CTA alongside white `Book Direct` button), `src/components/sections/ContactMapSection.tsx`, and `src/components/sections/GalleryClient.tsx`.
- Updated `docs/DESIGN_SYSTEM.md`, `docs/PROJECT_OVERVIEW.md`, and `docs/CHANGELOG.md`.
- Regenerated `public/images/resort-cta.webp` (1344x756 WebP) with a twilight coastal Odisha courtyard & lantern pathway theme matching the `--navy` and `--sand` palette for `FinalCtaSection` and the Contact hero.
- - Expanded homepage card sections (`VERIFIED_HIGHLIGHTS`, `STAY_COMFORTS`, `RESORT_EXPERIENCES`, `GALLERY_ITEMS`, `NEARBY_ATTRACTIONS`, `WHY_CHOOSE_ITEMS`, `GUEST_IMPRESSIONS`, and `BLOG_POSTS`) to 6 cards each in standardized 2-row × 3-column (`lg:grid-cols-3`) grids, adding missing standard hospitality sections (Stay Comforts & Room Amenities, Nearby Attractions & Landmarks, and Puri Travel Guides preview) to `src/app/page.tsx`, and balanced `src/app/about/page.tsx` and `src/app/contact/page.tsx` to `lg:grid-cols-3`.
- Redesigned `Navbar.tsx` (3-column layout with centered brand crest, left drawer trigger + links, right Call + rectangular `Book Now` button), `HomeHero.tsx` (overlay-free upper-sky serif headline with italic accent, coral-dot bullet highlights, unobstructed resort photography below), and `FloatingWidgets.tsx` (elevated `z-50` floating Call Now + WhatsApp pill buttons).
- Created `public/images/resort/` category directories (`hero/`, `exterior/`, `rooms/`, `reception/`, `restaurant/`, `food/`, `facilities/`, `surroundings/`, `beach/`, `gallery/`) and `docs/IMAGE_SOURCES.md` tracking reference URLs, permission status, and active local assets.
- Converted and optimized 3 genuine local resort photos from `public/images/room/` into `public/images/resort/` (`exterior/resort-exterior-01.webp`, `rooms/resort-room-01.webp`, `surroundings/resort-beach-view-01.webp`) and integrated them into `src/data/resort.ts`, `src/app/page.tsx`, `src/app/about/page.tsx`, `HomeGalleryPreview.tsx`, and `/gallery`.
- Upgraded `GalleryClient.tsx` to a 2-column mobile / 3-column tablet-desktop responsive grid (`grid-cols-2 md:grid-cols-3`) with keyboard ArrowLeft/ArrowRight navigation in the native `<dialog>` lightbox.
- Implemented a 3-slide cinematic hero carousel in `HomeHero.tsx` (`HERO_SLIDES` in `src/data/resort.ts`, `@keyframes heroSlideZoom` & `heroDotProgress` in `src/app/globals.css`) with 6 optimized WebP slides in `public/images/hero/` (`annapurna-hero-1..3.webp` & `-mobile.webp`), `01 / 03` counter, animated progress dots, edge/mobile arrows, touch swipe, hover & hidden-tab pause, subtle desktop scroll parallax, and `prefers-reduced-motion` support.
- Upgraded `.resort-card` and `.resort-panel` (`18px` radius, 3-layer soft shadows, hover-only `-7px` lift, gradient border glow, and `1.05` image zoom inside `@media (hover: hover)`) in `src/app/globals.css` and applied consistently across inner pages.
- Implemented full SEO + AEO + GEO architecture: `src/data/seo/keywordMap.ts`, `src/data/seo/internalLinkMap.ts`, `src/lib/seo/metadata.ts`, `src/lib/seo/schema.ts`, `src/lib/seo/analytics.ts`, `src/components/seo/Analytics.tsx`, `src/components/seo/RelatedPages.tsx`, `src/components/seo/QuickFactsTable.tsx`, `src/app/not-found.tsx`, `public/llms.txt`, `public/llms-full.txt`, `.env.example`, and `README.md`.
- Enhanced `sitemap.ts`, `robots.ts`, `layout.tsx`, and all route pages (`/`, `/about`, `/gallery`, `/blog`, `/blog/[slug]`, `/contact`) with Open Graph, Twitter cards, JSON-LD (`Resort` + `LodgingBusiness`, `ImageGallery`, `BlogPosting`, `FAQPage`, `BreadcrumbList`), and fixed duplicate `<h1>` in `GalleryClient.tsx`.
- Updated the sitewide color system in `src/app/globals.css` and component RGBA tints to the **Premium Coastal Heritage** palette (`#12364A` Primary Navy, `#347F7A` Coastal Teal, `#F5EBDD` Warm Sand, `#FFFDF9` Ivory White page background, `#FFFFFF` card surfaces with `#E5D6C0` sand borders, `#D97852` Terracotta Coral booking buttons, `#53636A` Slate Grey body copy) without changing layout, images, animations, or functionality.

### Unresolved Issues
- Live Google Business Profile photos and individual guest reviews could not be extracted via Chrome because Chrome DevTools remote debugging (`DevToolsActivePort`) was unavailable on the host machine. Existing local WebP imagery in `public/images/` remains active with no fabricated photos or testimonials.

## 2026-12-11 — Complete 13-Section Homepage Redesign
### Updated
- Redesigned `src/app/page.tsx` and `HomeHero.tsx`, `DirectBookingBanner.tsx`, `ContactMapSection.tsx`, and `FinalCtaSection.tsx` into the 13-section editorial hospitality layout.
- Added responsive `clamp()` heading typography in `src/app/globals.css`, standardized `8px` (`rounded-[8px]`) card borders, and added horizontally centered CTAs below every major homepage section.
- Upgraded Homepage Gallery Preview to an asymmetric editorial grid (1 featured 2x2 tile + 3 supporting tiles).
- Updated `docs/PROJECT_OVERVIEW.md`, `docs/DESIGN_SYSTEM.md`, and `docs/CHANGELOG.md`.

## 2026-12-11 — Initial Full Website Implementation
### Added
- Initialized Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 project (`package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`).
- Defined exact `:root` colour variables, `Cormorant Garamond` / `Inter` typography, button tokens, native `<dialog>` scroll-containment, and `prefers-reduced-motion` rules in `src/app/globals.css`.
- Created verified business data store (`src/data/resort.ts`) and 5-article Puri travel blog data (`src/data/blog.ts`).
- Built layout and shared components: `Navbar`, `Footer`, `FloatingWidgets`, `JsonLd`, `MotionPrimitives`, `SectionHeading`, `FaqAccordion`, `HomeHero`, `PageHero`, `DirectBookingBanner`, `ContactMapSection`, `FinalCtaSection`, `GalleryClient`, `BlogListClient`, and `ContactForm`.
- Implemented all 5 main pages (`/`, `/about`, `/gallery`, `/blog`, `/contact`) plus `/blog/[slug]`, `/sitemap.xml`, and `/robots.txt`.
- Generated and converted 7 local WebP assets in `public/images/` (`hero-resort-desktop.webp`, `hero-resort-mobile.webp`, `resort-cta.webp`, and 4 images in `public/images/gallery/`).
- Created full `/docs/` suite including `docs/AGENTS.md`.

### Known Limitations
- Live Google Business Profile photos and The Leela reference page could not be inspected in Chrome during implementation because Chrome DevTools remote debugging (`DevToolsActivePort`) was unavailable on the host machine. Verified business details were gathered via web search, and local coastal resort imagery was generated to represent the property without hotlinking external URLs.
