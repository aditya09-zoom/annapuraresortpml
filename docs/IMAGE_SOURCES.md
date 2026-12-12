# Image Sources & Rights Tracking — Annapurna Resort by PML

This document tracks all reference image sources inspected, local assets discovered and optimized, usage permissions, and where each image is integrated across the website.

> **Rights Policy:** No external image is marked as verified for reuse unless permission has been explicitly verified. Images from third-party OTAs (MakeMyTrip, Agoda) are never hotlinked or copied without verified owner/platform authorization.

---

## 1. External Reference URLs Checked

| Source | URL | Inspection Status | Images Downloaded | Permission / Notes |
| --- | --- | --- | --- | --- |
| Existing Resort Website | `https://annapurnaresortbypml.in/#gallery` | Could not open in Chrome (`DevToolsActivePort` unavailable) | `0` | Requires direct owner-supplied originals or live browser inspection once Chrome remote debugging is active. |
| MakeMyTrip | `http://makemytrip.com/hotels/annapurna_resort_near_sea_beach-details-puri.html` | Could not open in Chrome (`DevToolsActivePort` unavailable) | `0` | Third-party OTA listing; requires explicit property owner / platform reuse authorization before copying any hosted media. |
| Agoda | `https://www.agoda.com/en-in/annapurna-resort/hotel/puri-in.html?cid=1844104&ds=ca3j2i3H7Z%2FCPi2c` | Could not open in Chrome (`DevToolsActivePort` unavailable) | `0` | Third-party OTA listing; requires explicit property owner / platform reuse authorization before copying any hosted media. |

---

## 2. Prepared Destination Folders (`public/images/resort/`)

All requested folders exist inside `public/images/resort/`:

- `public/images/resort/hero/`
- `public/images/resort/exterior/`
- `public/images/resort/rooms/`
- `public/images/resort/reception/`
- `public/images/resort/restaurant/`
- `public/images/resort/food/`
- `public/images/resort/facilities/`
- `public/images/resort/surroundings/`
- `public/images/resort/beach/`
- `public/images/resort/gallery/`

---

## 3. Genuine Resort Photos Integrated from Local Supply (`public/images/room/` → `public/images/resort/`)

| Image Filename | Original Source File | Image Category | Resolution / Format | Download / Optimization Status | Usage Permission / Verification Status | Website Sections Used |
| --- | --- | --- | --- | --- | --- | --- |
| `public/images/resort/exterior/resort-exterior-01.webp` | `public/images/room/images.jpg` | Exterior | `678x452` WebP (`51.6 KB`) | Converted & optimized locally | Genuine Annapurna Resort exterior photo supplied locally (owner confirmation recommended for high-res hero replacement) | Homepage Welcome (`#welcome`), Experience Card 1, Gallery Preview & `/gallery`, About Page Intro |
| `public/images/resort/rooms/resort-room-01.webp` | `public/images/room/images (9).jpg` | Rooms | `547x365` WebP (`19.0 KB`) | Converted & optimized locally | Genuine Annapurna Resort AC room photo supplied locally | Homepage About Showcase, Experience Card 2, Gallery Preview & `/gallery`, About Page Guest Experience |
| `public/images/resort/surroundings/resort-beach-view-01.webp` | `public/images/room/images (4).jpg` | Surroundings / Beach | `515x388` WebP (`42.1 KB`) | Converted & optimized locally | Genuine Puri Golden Beach view from resort supplied locally | Homepage About Showcase, Experience Card 4, Gallery Preview & `/gallery` |

### Unintegrated Files in `public/images/room/` (Skipped for Quality / Provenance)
- `images (6).jpg` (`294x171`) & `images (7).jpg` (`259x194`): Genuine room photos matching `images (9).jpg` style, skipped because pixel resolution is too small (low-res thumbnails) and would blur in cards; high-resolution originals needed from the owner.
- `images (1).jpg`, `images (2).jpg`, `images (3).jpg`, `images (5).jpg`, `images (8).jpg`: Skipped because visual inspection shows unverified third-party hotel interiors / rooftop pool scenes whose ownership and affiliation with Annapurna Resort by PML are unverified.

---

## 4. Supporting High-Resolution Local Assets (`public/images/`)

| Image Filename | Image Category | Resolution / Format | Usage Permission / Verification Status | Website Sections Used |
| --- | --- | --- | --- | --- |
| `public/images/hero-resort-desktop.webp` | Hero (Desktop) | `1344x756` WebP | Generated coastal resort representation (used to avoid stretching `678px` photo across `1440px` desktop hero; replace once owner supplies high-res `>= 1344px` exterior photo) | Homepage Desktop Hero (`HomeHero`), Experience Card 6, Gallery, OpenGraph & JSON-LD, Blog Post 6 |
| `public/images/hero-resort-mobile.webp` | Hero (Mobile) | `756x1344` WebP | Generated coastal resort portrait representation | Homepage Mobile Hero (`HomeHero`) |
| `public/images/resort-cta.webp` | Exterior / CTA | `1344x756` WebP | Generated twilight coastal courtyard representation | `FinalCtaSection`, Contact Page Hero, Experience Card 5, Gallery, Blog Post 5 |
| `public/images/gallery/resort-exterior.webp` | Exterior | `1152x864` WebP | Generated coastal resort representation | Gallery Page Hero, `/gallery`, JSON-LD, Blog Post 1 |
| `public/images/gallery/resort-interior.webp` | Interiors | `1152x864` WebP | Generated room interior representation | `/gallery`, JSON-LD, Blog Post 4 |
| `public/images/gallery/resort-property.webp` | Property | `1152x864` WebP | Generated courtyard representation | About Page Hero, Experience Card 3, Gallery Preview & `/gallery`, Blog Post 3 |
| `public/images/gallery/resort-surroundings.webp` | Surroundings | `1152x864` WebP | Generated Golden Beach shoreline representation | Blog Page Hero, `/gallery`, Blog Post 2 |

---

## 5. Cinematic Hero Carousel Assets (`public/images/hero/`)

| Image Filename | Source / Visual Basis | Resolution / Format | Usage Status | Slide & Viewport |
| --- | --- | --- | --- | --- |
| `public/images/hero/annapurna-hero-1.webp` | Derived from `public/images/resort-cta.webp` (twilight coastal Odisha courtyard) | `1344x756` WebP (`181.2 KB`) | Active (`priority`, `fetchPriority="high"`) | Slide 1 Desktop (16:9) |
| `public/images/hero/annapurna-hero-1-mobile.webp` | Generated portrait exterior matching Slide 1 & `public/images/room/images.jpg` | `756x1344` WebP (`192.8 KB`) | Active (`priority`, `fetchPriority="high"`) | Slide 1 Mobile (9:16) |
| `public/images/hero/annapurna-hero-2.webp` | Generated widescreen bedroom modeled on `public/images/room/images (9).jpg` | `1344x756` WebP (`72.1 KB`) | Active (`lazy` until active) | Slide 2 Desktop (16:9) |
| `public/images/hero/annapurna-hero-2-mobile.webp` | Generated portrait bedroom matching Slide 2 | `756x1344` WebP (`98.8 KB`) | Active (`lazy` until active) | Slide 2 Mobile (9:16) |
| `public/images/hero/annapurna-hero-3.webp` | Derived from `public/images/gallery/resort-surroundings.webp` (Puri Golden Beach shoreline) | `1344x756` WebP (`92.5 KB`) | Active (`lazy` until active) | Slide 3 Desktop (16:9) |
| `public/images/hero/annapurna-hero-3-mobile.webp` | Generated golden-hour portrait shoreline matching Slide 3 & `public/images/room/images (4).jpg` | `756x1344` WebP (`192.7 KB`) | Active (`lazy` until active) | Slide 3 Mobile (9:16) |

*Note: Desktop Slide 1 and Slide 3 image-generation calls encountered an upstream HTTP 429 capacity limit, so existing high-resolution (`1344x756` / `1152x864`) coastal Odisha exterior and Puri Golden Beach assets from the project were optimized to `1344x756` WebP.*
