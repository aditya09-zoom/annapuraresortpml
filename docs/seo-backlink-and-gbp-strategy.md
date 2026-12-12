# External Backlink, Google Business Profile & Search Console Guide — Annapurna Resort by PML

> **Policy:** Never buy spammy links, use automated link-building tools, or modify external profiles without authorization. All recommendations below are white-hat, local-SEO, and editorial opportunities.

---

## 1. Legitimate Backlink & Citation Opportunities

| Website / Platform | Relevance | Opportunity Type | Suggested Approach | Target Page |
|---|---|---|---|---|
| **Google Business Profile** | Core Local SEO / Maps | Business Listing | Verify exact NAP, primary category (*Resort hotel* / *Hotel*), authentic exterior/room photos, and link to homepage & `/contact` | `/` & `/contact` |
| **Odisha Tourism / Puri Local Travel Portals** | High Geographical Relevance | Tourism Directory / Citation | Submit official property listing with accurate Baliapanda address & coordinates (`19.7902243, 85.8059492`) | `/` & `/things-to-do-in-puri` |
| **OTA & Verified Hospitality Profiles (MakeMyTrip, Goibibo, Justdial, TripAdvisor)** | Travel Intent & Trust | NAP Citation & Reviews | Ensure Name, Address (`118, Himmat Singh Park Lane...`), and Phone (`+91 90318 62064`) match the website identically | `/` & `/gallery` |
| **Odisha Culture & Travel Blogs** | Topical Authority | Editorial Mention / Resource Link | Pitch helpful original Puri itinerary or Golden Beach accessibility insights without keyword-stuffed anchor text | `/things-to-do-in-puri` & `/blog` |
| **Local Travel / Pilgrimage Guides** | Puri Pilgrimage Audience | Resource Mention | Share accurate Baliapanda-to-Jagannath-Temple transit tips for families | `/things-to-do-in-puri` |

---

## 2. Google Business Profile (GBP) Optimization Checklist
1. **Business Name:** `Annapurna Resort by PML` (exact match to signage and website).
2. **Primary Category:** Resort hotel / Hotel (verify best fit in GBP dashboard).
3. **Address:** `118, Himmat Singh Park Lane, Backside of Lighthouse, Near Prachi Chowk, Baliapanda Housing Board Colony, Puri, Odisha 752001, India`.
4. **Phone:** `+91 90318 62064` (match `RESORT_INFO.phone.primary`).
5. **Hours:** Open 24 hours (matches `24-Hour Front Desk & Guest Assistance`).
6. **Verified Attributes:** Wi-Fi, Air conditioning, 24-hour front desk, Power backup, CCTV in common areas, In-room dining.
7. **Original Photos:** Upload genuine exterior, reception, dining hall, AC room, and Golden Beach view photos from `public/images/resort/`.
8. **Genuine Reviews:** Encourage satisfied checkout guests to leave honest reviews on Google Maps; respond politely to every review.

---

## 3. Google Search Console, GA4 & Bing Setup Instructions
1. Copy `.env.example` to `.env.local` (never commit `.env.local`).
2. Add your public IDs:
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — from Google Search Console HTML meta tag verification.
   - `NEXT_PUBLIC_BING_VERIFICATION` — from Bing Webmaster Tools `msvalidate.01` meta tag.
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` (`G-...`) and/or `NEXT_PUBLIC_GTM_ID` (`GTM-...`).
3. After deploying to production (`https://annapurnaresortbypml.com`), submit `https://annapurnaresortbypml.com/sitemap.xml` inside Google Search Console and Bing Webmaster Tools, then run URL Inspection on `/`, `/about`, `/things-to-do-in-puri`, `/gallery`, `/blog`, and `/contact`.
4. Validate live JSON-LD with Google Rich Results Test and Schema Markup Validator once deployed.
