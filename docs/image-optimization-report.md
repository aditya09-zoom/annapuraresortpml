# Image Optimization, Lazy Loading & Delivery Audit Report

**Website:** Annapurna Resort by PML (`https://annapurnaresortbypml.com`)  
**Framework:** Next.js `15.5.29` (`next/image` with AVIF & WebP negotiation)  
**Audit Date:** 2026-12-12  

---

## Executive Summary

| Metric | Value |
|---|---:|
| Total images inspected (`public/images/`) | 49 |
| Images compressed / resized on disk | 24 |
| Compact images preserved untouched | 25 |
| Original total size | 5,396,769 bytes (5.15 MB) |
| Optimized total size | 3,741,971 bytes (3.57 MB) |
| Total on-disk bandwidth saved | 1,654,798 bytes (**30.7%**) |
| Broken / 404 image references in `src/` | 0 (45/45 active paths verified) |
| External remote images / Supabase Storage | None (100% local static assets in `public/images/`) |
| Originals backed up | `assets/image-backups/` (24 original files preserved outside `public/`) |

---

## Architecture & Delivery Enhancements

1. **Reusable Skeleton & Fallback Component ([OptimizedImage.tsx](file:///d:/zoom-digital/annapurana-resort/annapuraresortpml/src/components/ui/OptimizedImage.tsx))**:
   - Displays a warm-sand shimmer placeholder (`.image-skeleton-shimmer` in `src/app/globals.css`, honoring `prefers-reduced-motion`) while below-the-fold images load.
   - Smoothly fades loaded images in (`opacity-0` → `opacity-100`) and clears the skeleton immediately for already-cached images via `img.complete && img.naturalWidth > 0`.
   - Enforces single-hop error fallback to `/images/resort/exterior/resort-exterior-01.webp` so broken images never leave an infinite loading state.
2. **Next.js Image & CDN Caching ([next.config.ts](file:///d:/zoom-digital/annapurana-resort/annapuraresortpml/next.config.ts))**:
   - Configured `formats: ["image/avif", "image/webp"]`, responsive `deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920]`, `imageSizes: [16, 32, 48, 64, 96, 128, 256, 384]`, and `minimumCacheTTL: 2592000` (30 days).
   - Added `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` header for `/images/:path*`.
3. **Lazy Loading & LCP Protection**:
   - **Above-the-fold hero / article LCP**: Kept `priority` and `fetchPriority="high"` on `HomeHero` slide 0 (`annapurna-hero-1*.webp`), `PageHero`, and `/blog/[slug]` featured image; slides 2 and 3 in `HomeHero` remain lazy-loaded.
   - **Below-the-fold**: Added missing `loading="lazy"` on room cards in `src/app/page.tsx` and `src/app/room-prices/page.tsx`, and rolled out `OptimizedImage` (`loading="lazy"`) across `/`, `/about`, `/room-prices`, `/things-to-do-in-puri`, `HomeGalleryPreview`, `GalleryClient`, `AboutGalleryGrid`, `BlogListClient`, `DirectBookingBanner`, and `FinalCtaSection`.
4. **Gallery Thumbnail vs. Lightbox Split**:
   - Grid thumbnails load at `quality={75}` with `sizes="(max-width: 768px) 50vw, 33vw"`.
   - Full-view lightbox images (`quality={90}`, `sizes="92vw"`) mount and download only when the user opens a photo in `<dialog>`.

---

## Complete Image Inventory (49 Files)

| Image Path (`public/images/...`) | Orig Size | Opt Size | Saved | Orig Dims | Opt Dims | Format (Runtime) | Status | Used In |
|---|---:|---:|---:|---:|---:|---|---|---|
| `about/about-gallery-01.webp` | 68.5 KB | 68.5 KB | 0.0% | 1200×900 | 1200×900 | WebP (AVIF/WebP) | Kept original | `AboutGalleryGrid` (`/about`) |
| `about/about-gallery-02.webp` | 225.5 KB | 130.5 KB | 42.1% | 1200×900 | 1080×810 | WebP (AVIF/WebP) | Optimized | `AboutGalleryGrid` (`/about`) |
| `about/about-hero.webp` | 337.7 KB | 170.6 KB | 49.5% | 1920×1080 | 1440×810 | WebP (AVIF/WebP) | Optimized | `/about` hero & OG metadata |
| `about/hospitality-experience.webp` | 78.6 KB | 78.6 KB | 0.0% | 1200×900 | 1200×900 | WebP (AVIF/WebP) | Kept original | `/about` hospitality section |
| `about/property-overview.webp` | 259.4 KB | 156.2 KB | 39.8% | 1200×900 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/about` property section |
| `about/resort-story.webp` | 262.8 KB | 154.6 KB | 41.2% | 1200×800 | 1080×720 | WebP (AVIF/WebP) | Optimized | `/about` story section |
| `contact/contact-cta.webp` | 283.4 KB | 140.6 KB | 50.4% | 1920×1080 | 1440×810 | WebP (AVIF/WebP) | Optimized | `/contact` CTA & metadata |
| `direct-booking-banner.webp` | 346.7 KB | 142.8 KB | 58.8% | 1920×1080 | 1440×810 | WebP (AVIF/WebP) | Optimized | `DirectBookingBanner` (`/`, `/blog`) |
| `gallery/gallery-hero-desktop.webp` | 201.7 KB | 176.0 KB | 12.7% | 1344×756 | 1344×756 | WebP (AVIF/WebP) | Optimized | `/gallery` desktop hero |
| `gallery/gallery-hero-mobile.webp` | 149.6 KB | 127.5 KB | 14.8% | 756×1344 | 756×1344 | WebP (AVIF/WebP) | Optimized | `/gallery` mobile hero |
| `gallery/resort-exterior.webp` | 222.2 KB | 120.8 KB | 45.6% | 1152×864 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/gallery`, `AboutGalleryGrid`, `/blog`, `/` |
| `gallery/resort-interior.webp` | 86.2 KB | 44.4 KB | 48.6% | 1152×864 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/room-prices` hero, `/gallery`, `/blog`, `/about` |
| `gallery/resort-property.webp` | 329.9 KB | 190.0 KB | 42.4% | 1152×864 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/about`, `/gallery`, `/blog`, `/` |
| `gallery/resort-surroundings.webp` | 115.8 KB | 52.4 KB | 54.7% | 1152×864 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/blog` hero, `/things-to-do-in-puri`, `/gallery`, `/` |
| `hero-resort-desktop.webp` | 211.4 KB | 187.3 KB | 11.4% | 1344×756 | 1344×756 | WebP (AVIF/WebP) | Optimized | `/contact` hero, `/gallery`, `/about`, `/blog` |
| `hero/annapurna-hero-1.webp` | 177.0 KB | 157.0 KB | 11.3% | 1344×756 | 1344×756 | WebP (AVIF/WebP) | Optimized | `HomeHero` slide 1 (LCP desktop), OG metadata |
| `hero/annapurna-hero-1-mobile.webp` | 188.3 KB | 159.8 KB | 15.1% | 756×1344 | 756×1344 | WebP (AVIF/WebP) | Optimized | `HomeHero` slide 1 (LCP mobile) |
| `hero/annapurna-hero-2.webp` | 70.4 KB | 70.4 KB | 0.0% | 1344×756 | 1344×756 | WebP (AVIF/WebP) | Kept original | `HomeHero` slide 2 (desktop, lazy) |
| `hero/annapurna-hero-2-mobile.webp` | 96.5 KB | 75.3 KB | 21.9% | 756×1344 | 756×1344 | WebP (AVIF/WebP) | Optimized | `HomeHero` slide 2 (mobile, lazy) |
| `hero/annapurna-hero-3.webp` | 90.3 KB | 73.6 KB | 18.5% | 1344×756 | 1344×756 | WebP (AVIF/WebP) | Optimized | `HomeHero` slide 3 (desktop, lazy) |
| `hero/annapurna-hero-3-mobile.webp` | 188.2 KB | 157.3 KB | 16.4% | 756×1344 | 756×1344 | WebP (AVIF/WebP) | Optimized | `HomeHero` slide 3 (mobile, lazy) |
| `puri-tourism/golden-beach.webp` | 121.5 KB | 62.0 KB | 49.0% | 1200×900 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/`, `/about`, `/things-to-do-in-puri` |
| `puri-tourism/jagannath-temple.webp` | 130.3 KB | 69.4 KB | 46.7% | 1200×900 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/`, `/about`, `/things-to-do-in-puri` |
| `puri-tourism/puri-hero-desktop.webp` | 108.5 KB | 91.9 KB | 15.3% | 1344×756 | 1344×756 | WebP (AVIF/WebP) | Optimized | `/things-to-do-in-puri` desktop hero |
| `puri-tourism/puri-hero-mobile.webp` | 110.7 KB | 89.9 KB | 18.8% | 756×1344 | 756×1344 | WebP (AVIF/WebP) | Optimized | `/things-to-do-in-puri` mobile hero |
| `puri-tourism/puri-lighthouse.webp` | 156.9 KB | 80.5 KB | 48.7% | 1200×900 | 1080×810 | WebP (AVIF/WebP) | Optimized | `/`, `/about`, `/things-to-do-in-puri` |
| `resort-cta.webp` | 181.3 KB | 155.5 KB | 14.3% | 1344×756 | 1344×756 | WebP (AVIF/WebP) | Optimized | `FinalCtaSection`, `/blog`, `/gallery`, `/` |
| `resort/exterior/resort-exterior-01.webp` | 50.4 KB | 50.4 KB | 0.0% | 678×452 | 678×452 | WebP (AVIF/WebP) | Kept original | `/`, `/about`, `/gallery`, `/things-to-do-in-puri`, fallback |
| `resort/rooms/030e08d6-c106-468e-9ef0-8f99b4c0daf0.webp` | 11.9 KB | 11.9 KB | 0.0% | 480×336 | 480×336 | WebP (AVIF/WebP) | Kept original | `/`, `/room-prices`, `/gallery` |
| `resort/rooms/0e917b91-14a6-436e-a8b2-c265ab2eb20d.avif` | 53.3 KB | 53.3 KB | 0.0% | 540×405 | 540×405 | AVIF (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/202008141231082860-b86c03f4-3dc0-440c-85f6-f9dad5b05213.webp` | 9.4 KB | 9.4 KB | 0.0% | 540×360 | 540×360 | WebP (AVIF/WebP) | Kept original | `/`, `/room-prices`, `/gallery` |
| `resort/rooms/3d8e9ca0-75d2-4249-91f0-04172d74f3e1.webp` | 30.9 KB | 30.9 KB | 0.0% | 540×720 | 540×720 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/4b0fbac2dd8111eaaa8e0242ac110002.webp` | 6.4 KB | 6.4 KB | 0.0% | 540×425 | 540×425 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/4f230fe8ddfd11ea902d0242ac110002 (1).webp` | 34.7 KB | 34.7 KB | 0.0% | 540×405 | 540×405 | WebP | Kept original | Legacy unused file (preserved per policy) |
| `resort/rooms/4f230fe8ddfd11ea902d0242ac110002.webp` | 5.1 KB | 5.1 KB | 0.0% | 252×160 | 252×160 | WebP | Kept original | Legacy unused file (preserved per policy) |
| `resort/rooms/552e654addfd11eaa59e0242ac110003.webp` | 31.1 KB | 31.1 KB | 0.0% | 540×354 | 540×354 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/93e2f195-12a2-41d8-97a6-a125562cea49.webp` | 12.0 KB | 12.0 KB | 0.0% | 540×405 | 540×405 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/9767a278-ce9c-4593-a12b-9700b48818e1.webp` | 24.1 KB | 24.1 KB | 0.0% | 540×405 | 540×405 | WebP (AVIF/WebP) | Kept original | `/` Our Story & Hospitality, `/gallery` |
| `resort/rooms/a0af7af9-9880-481d-acbd-aeaa43dc7df7.webp` | 10.4 KB | 10.4 KB | 0.0% | 540×405 | 540×405 | WebP (AVIF/WebP) | Kept original | `/gallery`, `roomPrices.ts` |
| `resort/rooms/a8d5a8f5-10f9-48a0-82e5-a0c9ede2e731.webp` | 6.1 KB | 6.1 KB | 0.0% | 540×360 | 540×360 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/c3d4c8ae-ad4d-42eb-b0de-651312726e2a.avif` | 39.2 KB | 39.2 KB | 0.0% | 540×405 | 540×405 | AVIF (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/c429422c-42d1-42a1-95b5-0f5a53ada755.avif` | 34.1 KB | 34.1 KB | 0.0% | 540×405 | 540×405 | AVIF (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/c49e6a9e-1779-462a-810b-9f301762ce6c.webp` | 12.6 KB | 12.6 KB | 0.0% | 540×405 | 540×405 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/d666de4d-96c0-4802-bf24-bc6a411f942a.webp` | 9.6 KB | 9.6 KB | 0.0% | 540×405 | 540×405 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/dfff0a42-be1d-4913-8a6f-bf678dfdf78f.webp` | 12.7 KB | 12.7 KB | 0.0% | 540×405 | 540×405 | WebP (AVIF/WebP) | Kept original | `/gallery` |
| `resort/rooms/download.jpg` | 3.4 KB | 3.4 KB | 0.0% | 255×156 | 255×156 | JPEG | Kept original | Legacy unused file (preserved per policy) |
| `resort/rooms/resort-room-01.webp` | 18.5 KB | 18.5 KB | 0.0% | 547×365 | 547×365 | WebP (AVIF/WebP) | Kept original | `/`, `/about`, `/room-prices`, `/gallery` |
| `resort/rooms/unnamed.jpg` | 13.8 KB | 13.8 KB | 0.0% | 255×156 | 255×156 | JPEG | Kept original | Legacy unused file (preserved per policy) |
| `resort/surroundings/resort-beach-view-01.webp` | 41.1 KB | 41.1 KB | 0.0% | 515×388 | 515×388 | WebP (AVIF/WebP) | Kept original | `/`, `/about`, `/things-to-do-in-puri`, `/gallery` |

---

## Verification Notes
- Verified `0` missing or broken `/images/...` references across all `.ts` / `.tsx` files (`45/45` active paths exist on disk).
- Verified `npx tsc --noEmit` exits with code `0`.
- Per project rules, `npm run build` and `git push` were not executed after these image optimizations.
- Live Lighthouse / DevTools Core Web Vitals measurements across responsive viewports (`360px`–`1440px`) should be recorded in Chrome DevTools on the running local/deployed site.
