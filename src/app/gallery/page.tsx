import type { Metadata } from "next";
import Link from "next/link";
import { GALLERY_FAQS } from "@/data/resort";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryClient } from "@/components/sections/GalleryClient";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/common/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { RelatedArticles } from "@/components/seo/RelatedArticles";
import { getRelatedArticlesForTopic } from "@/lib/seo/internalLinks";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGallerySchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";

const gallerySeo = KEYWORD_MAP["/gallery"];

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery | Annapurna Resort by PML, Puri",
  description:
    "Explore photographs of Annapurna Resort by PML—our coastal exterior, clean AC guest rooms, courtyard pathways, and nearby Puri Golden Beach.",
  path: "/gallery",
  image: "/images/resort/exterior/resort-exterior-01.webp",
  imageAlt: "Exterior building and entrance of Annapurna Resort by PML in Puri",
  keywords: [gallerySeo.primaryKeyword, ...gallerySeo.secondaryKeywords],
});

export default function GalleryPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);
  const galleryPageSchema = buildWebPageSchema({
    path: "/gallery",
    type: "CollectionPage",
    name: "Resort & Coastal Photo Gallery | Annapurna Resort by PML",
    description:
      "Visual tour of Annapurna Resort by PML—exterior, AC guest rooms, courtyard grounds, and Puri Golden Beach surroundings.",
  });
  const imageGallerySchema = buildGallerySchema();
  const faqSchema = buildFaqSchema(GALLERY_FAQS);

  return (
    <>
      <JsonLd
        data={[galleryPageSchema, imageGallerySchema, breadcrumbSchema, faqSchema]}
      />

      {/* 1. Gallery Hero */}
      <PageHero
        eyebrow="Visual Tour"
        title="Resort & Coastal Gallery"
        description="A closer look at Annapurna Resort by PML—our welcoming Baliapanda courtyard, guest rooms, and the Golden Beach shoreline steps away."
        imageSrc="/images/gallery/gallery-hero-desktop.webp"
        mobileImageSrc="/images/gallery/gallery-hero-mobile.webp"
        imageAlt="Twilight courtyard verandah with coastal teal shutters, sandstone arches, and glowing lanterns at Annapurna Resort by PML in Puri"
        breadcrumbLabel="Gallery"
      />

      {/* 2. Introduction + 3. Image Gallery + 4. Category Filters + 5. Lightbox */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Inside & Around the Resort"
            title="Spaces Designed for a Calm Puri Stay"
            subtitle="Click any photograph to inspect it in full-screen lightbox view."
          />
          <GalleryClient />
        </div>
      </section>

      {/* 6. Guest Experience CTA */}
      <section className="py-14 bg-[var(--sand)] border-y border-[var(--sand-border)] text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-[var(--navy)]">
            Ready to Experience Puri in Person?
          </h2>
          <p className="mt-3 text-[var(--slate)] text-base sm:text-lg">
            Contact our 24-hour front desk to check room availability for your preferred travel dates.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Send Stay Enquiry
            </Link>
            <Link href="/about" className="btn-secondary-teal w-full sm:w-auto">
              Learn About Our Resort
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Gallery FAQ */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Gallery Questions"
            title="Frequently Asked Questions"
          />
          <FaqAccordion items={GALLERY_FAQS} />
        </div>
      </section>

      {/* 8. Related Travel Guides & Pages */}
      <RelatedArticles
        articles={getRelatedArticlesForTopic(["Puri Travel", "Stay Planning"])}
        bgSand={true}
      />
      <RelatedPages currentPath="/gallery" bgSand={false} />

      {/* 9. Final CTA */}
      <FinalCtaSection
        showContent
        imageSrc="/images/cta/gallery-cta.webp"
        imageAlt="Landscaped tropical resort garden pathway with swaying coconut palms at dusk at Annapurna Resort by PML"
        eyebrow="Annapurna Resort by PML"
        title="Plan Your Relaxing Stay in Puri"
        description="Experience warm hospitality just a 2–3 minute walk from Puri Sea Beach and minutes from Shree Jagannath Temple."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
