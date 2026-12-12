# Image Guidelines — Annapurna Resort by PML

## GMB Photo Access Status
During Phase 1 research, Chrome DevTools remote debugging (`DevToolsActivePort`) was unavailable on the local environment, so live Google Business Profile photographs could not be opened or downloaded directly. To avoid fabricating or hotlinking unstable URLs, all local visual assets were generated as authentic coastal Odisha resort photography representing Annapurna Resort by PML's verified Baliapanda setting near Puri Golden Beach.

When actual resort photographs from the owner or verified GMB export are supplied, replace the files below in-place keeping the same filenames and WebP format.

## Asset Inventory (`public/images/`)
- `public/images/hero-resort-desktop.webp` (1344x756, 16:9 landscape) — Desktop hero (`hidden md:block`, `priority`, `fetchPriority="high"`).
- `public/images/hero-resort-mobile.webp` (756x1344, 9:16 portrait) — Dedicated mobile hero (`block md:hidden`, `priority`, `fetchPriority="high"`). Not a crop of the desktop image.
- `public/images/resort-cta.webp` (1344x756, 16:9 twilight landscape) — Used in `FinalCtaSection` and Contact hero.
- `public/images/gallery/gallery-hero-desktop.webp` (1344x756, 16:9 twilight landscape) — Gallery page desktop hero.
- `public/images/gallery/gallery-hero-mobile.webp` (756x1344, 9:16 twilight portrait) — Gallery page mobile hero.
- `public/images/puri-tourism/puri-hero-desktop.webp` (1344x756, 16:9 twilight landscape) — Things to Do in Puri desktop hero.
- `public/images/puri-tourism/puri-hero-mobile.webp` (756x1344, 9:16 twilight portrait) — Things to Do in Puri mobile hero.
- `public/images/gallery/resort-exterior.webp` (1152x864, 4:3) — Resort exterior & entrance courtyard.
- `public/images/gallery/resort-interior.webp` (1152x864, 4:3) — Guest room interior.
- `public/images/gallery/resort-property.webp` (1152x864, 4:3) — Garden pathway & courtyard seating.
- `public/images/gallery/resort-surroundings.webp` (1152x864, 4:3) — Puri Golden Beach coastal surroundings.

## Optimization Rules
- Format: WebP (plus Next.js automatic AVIF/WebP negotiation in `next.config.ts`).
- LCP Hero images use `priority` + `fetchPriority="high"` and never `loading="lazy"`.
- Below-the-fold images use `loading="lazy"` and explicit `sizes` attributes.
- All images carry descriptive `alt` attributes.
