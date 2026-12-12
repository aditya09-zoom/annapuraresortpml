# SEO, AEO & GEO Strategy — Annapurna Resort by PML

## 1. Domain, Canonical Base & Technical SEO
- **Production URL:** `https://annapurnaresortbypml.com`
- **Metadata Architecture:** Centralized `buildPageMetadata` helper (`src/lib/seo/metadata.ts`) delivering unique `<title>`, `<meta name="description">`, `keywords`, canonical URL, Open Graph (`en_IN`, `1344x756` image), Twitter (`summary_large_image`), and `robots` directives across every indexable route.
- **Keyword Strategy:** Topic-segmented `KEYWORD_MAP` (`src/data/seo/keywordMap.ts`) separating transactional/local intent (`/`), amenities/commercial investigation (`/about`, `/gallery`), informational guides (`/blog`, `/blog/[slug]`), and navigational enquiries (`/contact`) to avoid keyword cannibalization.
- **Dynamic Sitemap & Robots:**
  - `src/app/sitemap.ts` (`/sitemap.xml`) outputs absolute URLs, accurate modification dates, and image URLs for all static routes and all 6 blog articles.
  - `src/app/robots.ts` (`/robots.txt`) allows crawling of all public pages/assets, disallows `/api/`, and specifies `host` and `sitemap`.
- **404 Handling:** `src/app/not-found.tsx` returns a branded `noindex` 404 experience with navigation back to core pages.

## 2. Structured Data (JSON-LD)
Centralized builders in `src/lib/seo/schema.ts` rendered via `src/components/common/JsonLd.tsx`:
- **Global (`src/app/layout.tsx`):** `["Resort", "LodgingBusiness"]` + `WebSite` schema with verified NAP, geo coordinates (`19.7902243, 85.8059492`), 24-hour opening hours, verified `amenityFeature` list, and `hasMap`.
- **Homepage (`/`):** `WebPage` + `FAQPage` (`HOME_FAQS`).
- **About (`/about`):** `AboutPage` + `BreadcrumbList` + `FAQPage` (`ABOUT_FAQS`).
- **Gallery (`/gallery`):** `CollectionPage` + `ImageGallery` (`ImageObject` list for all 9 gallery photos) + `BreadcrumbList` + `FAQPage` (`GALLERY_FAQS`).
- **Blog (`/blog` & `/blog/[slug]`):** `CollectionPage` + `FAQPage` on `/blog`; `BlogPosting` (with `datePublished`, `dateModified`, `author`, `publisher`, `image`) + `BreadcrumbList` on `/blog/[slug]`.
- **Contact (`/contact`):** `ContactPage` + `BreadcrumbList` + `FAQPage` (`CONTACT_FAQS`).

## 3. AEO, GEO & AI Discoverability
- **AEO (`QuickFactsTable.tsx` & `FaqAccordion.tsx`):** Direct-answer fact table (`<dl>`) on `/` and `/about` plus visible Q&A accordions paired with `FAQPage` JSON-LD across all pages.
- **GEO (`public/llms.txt` & `public/llms-full.txt`):** Standardized public Markdown summaries synced with `RESORT_INFO`, active pages, verified amenities, landmarks, FAQs, and `BLOG_POSTS` (with zero fabricated claims or private credentials).
- **Internal Linking Silos (`internalLinkMap.ts` & `RelatedPages.tsx`):** Cross-links core pages cleanly before `FinalCtaSection` and adds contextual internal links inside every blog detail article.

## 4. Analytics & Search Console Setup (`.env.example`)
Optional public environment variables supported in `layout.tsx` and `src/components/seo/Analytics.tsx`:
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` (GA4)
- `NEXT_PUBLIC_GTM_ID` (Google Tag Manager)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (Google Search Console HTML meta tag)
- `NEXT_PUBLIC_BING_VERIFICATION` (Bing Webmaster Tools `msvalidate.01` meta tag)

Non-PII conversion events (`phone_click`, `whatsapp_click`, `enquiry_submit`) are wired in `src/lib/seo/analytics.ts`.
