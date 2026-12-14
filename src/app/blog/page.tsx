import type { Metadata } from "next";
import { BLOG_FAQS } from "@/data/blog";
import { PageHero } from "@/components/sections/PageHero";
import { BlogListClient } from "@/components/sections/BlogListClient";
import { DirectBookingBanner } from "@/components/sections/DirectBookingBanner";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/common/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";

const blogSeo = KEYWORD_MAP["/blog"];

export const metadata: Metadata = buildPageMetadata({
  title: "Puri Travel & Resort Blog | Annapurna Resort by PML",
  description:
    "Read practical travel guides, family stay tips, and local Puri insights from Annapurna Resort by PML in Baliapanda, Odisha.",
  path: "/blog",
  image: "/images/hero/annapurna-hero-3.webp",
  imageAlt: "Morning shoreline at Puri Golden Beach near Annapurna Resort by PML",
  keywords: [blogSeo.primaryKeyword, ...blogSeo.secondaryKeywords],
});

export default function BlogPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);
  const blogPageSchema = buildWebPageSchema({
    path: "/blog",
    type: "CollectionPage",
    name: "Puri Travel & Resort Blog | Annapurna Resort by PML",
    description:
      "Practical travel guides, Golden Beach walking tips, and Sri Jagannath Temple visit planning from Annapurna Resort by PML.",
  });
  const faqSchema = buildFaqSchema(BLOG_FAQS);

  return (
    <>
      <JsonLd data={[blogPageSchema, breadcrumbSchema, faqSchema]} />

      <PageHero
        eyebrow="Puri Travel Journal"
        title="Travel Guides & Stay Tips"
        description="Helpful insights for planning a relaxing beachside stay, family holiday, or temple visit in Puri, Odisha."
        imageSrc="/images/hero/annapurna-hero-3.webp"
        mobileImageSrc="/images/hero/annapurna-hero-3-mobile.webp"
        imageAlt="Morning shoreline at Puri Golden Beach near Annapurna Resort by PML"
        breadcrumbLabel="Blog"
      />

      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Latest Articles"
            title="Explore Puri Like a Local"
            subtitle="Verified local guidance around Baliapanda, Puri Sea Beach, and Sri Jagannath Temple."
          />
          <BlogListClient />
        </div>
      </section>

      <DirectBookingBanner />

      <section className="py-16 sm:py-24 bg-[var(--sand)] border-t border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Travel Questions"
            title="Blog & Stay Planning FAQ"
          />
          <FaqAccordion items={BLOG_FAQS} />
        </div>
      </section>

      <RelatedPages currentPath="/blog" bgSand={false} />

      <FinalCtaSection
        showContent
        imageSrc="/images/cta/blog-cta.webp"
        imageAlt="Palm-shaded coastal resort veranda with cane lounge seating overlooking tropical gardens in Puri"
        eyebrow="Annapurna Resort by PML"
        title="Plan Your Relaxing Stay in Puri"
        description="Experience warm hospitality just a 2–3 minute walk from Puri Sea Beach and minutes from Shree Jagannath Temple."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
