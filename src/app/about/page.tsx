import type { Metadata } from "next";
import Link from "next/link";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  FaArrowRight,
  FaBed,
  FaCheckCircle,
  FaClock,
  FaCompass,
  FaDirections,
  FaExternalLinkAlt,
  FaHome,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShieldAlt,
  FaTv,
  FaUmbrellaBeach,
  FaUserFriends,
  FaUtensils,
  FaWhatsapp,
  FaWifi,
} from "react-icons/fa";
import {
  ABOUT_FAQS,
  NEARBY_ATTRACTIONS,
  RESORT_INFO,
  WHY_CHOOSE_ITEMS,
} from "@/data/resort";
import { PURI_EXPLORE_ATTRACTIONS } from "@/data/puriTourism";
import { PageHero } from "@/components/sections/PageHero";
import { AboutGalleryGrid } from "@/components/sections/AboutGalleryGrid";
import { GuestImpressionsSlider } from "@/components/sections/GuestImpressionsSlider";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { JsonLd } from "@/components/common/JsonLd";
import { QuickFactsTable } from "@/components/seo/QuickFactsTable";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { RelatedArticles } from "@/components/seo/RelatedArticles";
import { getRelatedArticlesForTopic } from "@/lib/seo/internalLinks";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";

const aboutSeo = KEYWORD_MAP["/about"];

export const metadata: Metadata = buildPageMetadata({
  title: "About Annapurna Resort by PML | Puri Coastal Stay",
  description:
    "Learn about Annapurna Resort by PML in Baliapanda, Puri, Odisha—our coastal location behind the Puri Lighthouse, guest amenities, and warm hospitality.",
  path: "/about",
  image: "/images/about/about-hero.webp",
  imageAlt: "Coastal courtyard and veranda ambiance at Annapurna Resort by PML in Puri",
  keywords: [aboutSeo.primaryKeyword, ...aboutSeo.secondaryKeywords],
});

const WHY_ICONS = [
  FaUmbrellaBeach,
  FaUserFriends,
  FaWifi,
  FaCompass,
  FaHome,
  FaPhoneAlt,
];

const HOSPITALITY_ESSENTIALS = [
  {
    icon: FaClock,
    title: "24-Hour Front Desk & Lobby Support",
    detail: "Attentive assistance for arrivals, departures, and local Puri guidance.",
  },
  {
    icon: FaUtensils,
    title: "In-Room Dining & Food Availability",
    detail: "Convenient meal options delivered cleanly to your room.",
  },
  {
    icon: FaWifi,
    title: "Wi-Fi, Power Backup & CCTV Surveillance",
    detail: "Dependable connectivity and common-area security round the clock.",
  },
  {
    icon: FaTv,
    title: "TV, Electric Kettle & Hot-Water Geyser",
    detail: "Everyday practical conveniences ready inside every guest room.",
  },
] as const;

const GUEST_COMMITMENTS = [
  {
    icon: FaBed,
    tag: "Rooms",
    title: "Clean & Well-Kept Rooms",
    description:
      "Freshly prepared crisp linens, AC and Non-AC choices, and practical everyday amenities suited for families and pilgrims.",
  },
  {
    icon: FaClock,
    tag: "Service",
    title: "24-Hour Front Desk Care",
    description:
      "Polite, approachable lobby support available day and night for smooth check-ins and local travel queries.",
  },
  {
    icon: FaShieldAlt,
    tag: "Safety",
    title: "Peaceful & Secure Setting",
    description:
      "Quiet residential Baliapanda surroundings supported by common-area CCTV monitoring and reliable power backup.",
  },
  {
    icon: FaPhoneAlt,
    tag: "Transparency",
    title: "Direct Front Desk Support",
    description:
      "Connect directly with our Puri team by phone or WhatsApp for clear availability and arrival directions.",
  },
] as const;

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);
  const aboutPageSchema = buildWebPageSchema({
    path: "/about",
    type: "AboutPage",
    name: "About Annapurna Resort by PML",
    description:
      "Coastal hospitality in Baliapanda Housing Board Colony, Puri—steps from Puri Golden Beach and ~2 km from Sri Jagannath Temple.",
  });
  const faqSchema = buildFaqSchema(ABOUT_FAQS);

  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;

  return (
    <>
      <JsonLd data={[aboutPageSchema, breadcrumbSchema, faqSchema]} />

      {/* 1. About Hero */}
      <PageHero
        eyebrow="About Annapurna Resort"
        title="A Place to Relax, Connect & Feel at Home"
        description="A calm, welcoming coastal stay in Baliapanda Housing Board Colony—steps from Puri Golden Beach and ~2 km from Sri Jagannath Temple."
        imageSrc="/images/about/about-hero.webp"
        imageAlt="Warm coastal courtyard and shaded veranda atmosphere at Annapurna Resort by PML in Baliapanda, Puri"
        breadcrumbLabel="About Us"
      />

      {/* 2. Our Story & Introduction */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="relative aspect-[3/2] rounded-[16px] overflow-hidden border border-[var(--sand-border)] shadow-[0_14px_36px_rgba(15,76,92,0.08)] group">
                <OptimizedImage
                  src="/images/about/resort-story.webp"
                  alt="Sunlit coastal resort entrance pathway and warm veranda atmosphere in Baliapanda, Puri"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.84)] to-transparent px-5 py-4"
                  aria-hidden="true"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sand)]">
                    Baliapanda &bull; Behind Puri Lighthouse
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                    Our Story &bull; Coastal Hospitality
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[var(--navy)] leading-tight">
                  Our Story: Comfort Moments from the Bay of Bengal
                </h2>

                <div className="mt-5 space-y-4 text-[var(--slate)] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  <p>
                    Located at {RESORT_INFO.address.full}, {RESORT_INFO.name} welcomes families, couples, pilgrims, and leisure travellers looking for an unhurried stay near Puri Sea Beach.
                  </p>
                  <p className="text-base">
                    Our setting behind the Puri Lighthouse offers peaceful surroundings away from heavy street noise while keeping the beach just 100–200 metres from our doorstep.
                  </p>
                </div>

                {/* Verified Distance & Service Highlights */}
                <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3 text-center">
                  <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] px-2 py-3 sm:px-3 sm:py-3.5">
                    <p className="font-[family-name:var(--font-cormorant)] text-lg sm:text-2xl font-semibold text-[var(--navy)]">
                      100–200 m
                    </p>
                    <p className="text-[10px] sm:text-xs text-[var(--slate)] mt-0.5">
                      Golden Beach
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] px-2 py-3 sm:px-3 sm:py-3.5">
                    <p className="font-[family-name:var(--font-cormorant)] text-lg sm:text-2xl font-semibold text-[var(--navy)]">
                      ~2 km
                    </p>
                    <p className="text-[10px] sm:text-xs text-[var(--slate)] mt-0.5">
                      Jagannath Temple
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] px-2 py-3 sm:px-3 sm:py-3.5">
                    <p className="font-[family-name:var(--font-cormorant)] text-lg sm:text-2xl font-semibold text-[var(--navy)]">
                      24 Hours
                    </p>
                    <p className="text-[10px] sm:text-xs text-[var(--slate)] mt-0.5">
                      Front Desk
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto lg:mx-0">
                  <Link href="/gallery" className="btn-primary w-full sm:w-auto group">
                    <span>Explore Photo Gallery</span>
                    <FaArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link href="/contact" className="btn-secondary-teal w-full sm:w-auto">
                    Contact Front Desk
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Our Approach & Quick Resort Summary */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="Honest Hospitality in the Heart of Baliapanda"
              subtitle="We focus on what matters most to Puri travellers: clean rooms, courteous round-the-clock service, and effortless access to both the sea beach and Sri Jagannath Temple."
            />
            <p className="text-[var(--slate)] text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              Every stay at Annapurna Resort by PML is supported by a dedicated 24-hour front desk, reliable power backup, Wi-Fi connectivity, CCTV security, and convenient food and in-room dining options—ensuring families and solo visitors alike feel looked after from arrival to departure.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 text-left">
              <QuickFactsTable bgWhite />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Our Hospitality & Guest Experience */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)] mb-3">
                  Our Hospitality &bull; Guest Experience
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--navy)]">
                  Thoughtful Essentials for Every Stay
                </h2>
                <p className="mt-5 text-[var(--slate)] text-base sm:text-lg leading-relaxed">
                  Our rooms are furnished with practical everyday conveniences including television, electric kettle, geyser, and clean linens so you can settle in comfortably after a morning by the ocean or a temple visit.
                </p>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                  {HOSPITALITY_ESSENTIALS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.title}
                        className="rounded-[14px] bg-[var(--sand)] border border-[var(--sand-border)] p-4 flex items-start gap-3.5 group transition-colors duration-300 hover:border-[rgba(15,76,92,0.5)]"
                      >
                        <span className="w-10 h-10 rounded-[10px] bg-[var(--white)] border border-[var(--sand-border)] text-[var(--teal)] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)]">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[var(--navy)] leading-snug">
                            {item.title}
                          </p>
                          <p className="text-xs text-[var(--slate)] mt-1 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto lg:mx-0">
                  <Link href="/gallery" className="btn-secondary-teal w-full sm:w-auto group">
                    <span>Explore Resort Photos</span>
                    <FaArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link href="/contact" className="btn-primary w-full sm:w-auto">
                    Enquire About Rooms
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                {/* Genuine AC Guest Room Photograph */}
                <div className="sm:col-span-12 resort-card relative aspect-[16/10] group">
                  <OptimizedImage
                    src="/images/resort/rooms/resort-room-01.webp"
                    alt="Actual AC guest room interior with double bed and crisp bedding at Annapurna Resort by PML"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.86)] to-transparent px-5 py-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--sand)]">
                      Genuine Property Photograph
                    </p>
                    <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)]">
                      Clean AC Guest Rooms &amp; Crisp Bedding
                    </p>
                  </div>
                </div>

                {/* Supporting Hospitality Detail Image */}
                <div className="sm:col-span-7 resort-card relative aspect-[4/3] group">
                  <OptimizedImage
                    src="/images/about/hospitality-experience.webp"
                    alt="In-room electric kettle tea tray and fresh towels beside sunlit coastal window"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 30vw"
                    className="object-cover"
                  />
                </div>

                {/* Compact Verified Room Comfort Summary */}
                <div className="sm:col-span-5 resort-panel !bg-[var(--sand)] p-5 flex flex-col justify-center">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                    Room Comforts
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-[var(--navy)]">
                    <li className="flex items-center gap-2">
                      <FaCheckCircle className="w-3.5 h-3.5 text-[var(--teal)] shrink-0" aria-hidden="true" />
                      <span>AC &amp; Non-AC stays</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FaCheckCircle className="w-3.5 h-3.5 text-[var(--teal)] shrink-0" aria-hidden="true" />
                      <span>Electric kettle &amp; TV</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FaCheckCircle className="w-3.5 h-3.5 text-[var(--teal)] shrink-0" aria-hidden="true" />
                      <span>Hot-water geyser</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FaCheckCircle className="w-3.5 h-3.5 text-[var(--teal)] shrink-0" aria-hidden="true" />
                      <span>In-room dining</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Annapurna Resort */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Stay With Us"
            title="Why Choose Annapurna Resort"
            subtitle="Quiet residential coastal charm paired with immediate access to Puri's landmarks and 24-hour guest support."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div className="resort-card p-7 h-full flex flex-col justify-between group">
                    <div>
                      <div className="w-12 h-12 rounded-full bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] mb-5 transition-all duration-300 group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)] group-hover:scale-110">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-semibold text-[var(--navy)]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm text-[var(--slate)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[var(--sand-border)] flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">
                      <span>Verified Resort Feature</span>
                      <FaCheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. Our Property / Resort Overview */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Property"
            title="Inside Annapurna Resort by PML"
            subtitle="Set along Himmat Singh Park Lane behind the Puri Lighthouse—designed for calm family holidays and temple pilgrimages."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Large Genuine Exterior + 2 Supporting Property Photos */}
            <Reveal direction="left" className="lg:col-span-7">
              <div className="space-y-4">
                <div className="resort-card relative aspect-[16/10] group">
                  <OptimizedImage
                    src="/images/resort/exterior/resort-exterior-01.webp"
                    alt="Actual building exterior and Annapurna Resort entrance sign on Himmat Singh Park Lane, Puri"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.88)] via-[rgba(15,76,92,0.35)] to-transparent px-5 py-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-[rgba(250,245,236,0.16)] border border-[rgba(228,241,242,0.34)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--sand)]">
                      Actual Property Exterior
                    </span>
                    <p className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-semibold text-[var(--white)] mt-1">
                      Annapurna Resort by PML &bull; Baliapanda
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="resort-card relative aspect-[4/3] group">
                    <OptimizedImage
                      src="/images/about/property-overview.webp"
                      alt="Coastal balconies and shaded ground veranda surrounded by palms and greenery"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 50vw, 28vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.84)] to-transparent px-4 py-3">
                      <p className="text-xs font-semibold text-[var(--white)]">
                        Breezy Balconies &amp; Veranda
                      </p>
                    </div>
                  </div>

                  <div className="resort-card relative aspect-[4/3] group">
                    <OptimizedImage
                      src="/images/gallery/resort-property.webp"
                      alt="Relaxed courtyard pathways and outdoor seating at Annapurna Resort by PML"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 50vw, 28vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.84)] to-transparent px-4 py-3">
                      <p className="text-xs font-semibold text-[var(--white)]">
                        Tranquil Courtyard Seating
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Property Overview Editorial Panel */}
            <Reveal direction="right" className="lg:col-span-5">
              <div className="resort-panel !bg-[var(--sand)] p-7 sm:p-9 space-y-5 text-center lg:text-left">
                <span className="inline-block px-3 py-1 rounded-[4px] bg-[var(--white)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                  Resort Overview
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--navy)] leading-snug">
                  A Calm Residential Base in Coastal Puri
                </h3>
                <p className="text-[var(--slate)] text-base leading-relaxed">
                  Tucked inside Baliapanda Housing Board Colony near Prachi Chowk, our property combines easy road access with the quiet comfort of a coastal neighbourhood.
                </p>
                <p className="text-[var(--slate)] text-base leading-relaxed">
                  Whether you are visiting Puri for sunrise walks along Golden Beach or family darshan at Sri Jagannath Temple, every essential comfort—from clean AC and Non-AC rooms to backup power and 24-hour front desk support—is right at hand.
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-[var(--sand-border)] text-sm text-[var(--navy)] text-left">
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>2–3 minute walk (100–200 m) to Puri Sea Beach</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>AC &amp; Non-AC rooms with TV, geyser &amp; kettle</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>Wi-Fi, power backup &amp; common-area CCTV</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>Food &amp; in-room dining available for guests</span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3">
                  <Link href="/contact" className="btn-primary group">
                    <span>Check Availability</span>
                    <FaArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Gallery Preview */}
      <AboutGalleryGrid />

      {/* 8. Our Commitment to Guests */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Commitment"
            title="Our Commitment to Every Guest"
            subtitle="Consistent everyday care, clear communication, and reliable essentials from check-in to departure."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GUEST_COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div className="resort-card !bg-[var(--sand)] p-6 sm:p-7 h-full flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="w-11 h-11 rounded-[10px] bg-[var(--white)] border border-[var(--sand-border)] text-[var(--teal)] flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)] group-hover:scale-105">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--white)] border border-[var(--sand-border)] text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[var(--navy)]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. Location & Accessibility */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Location & Accessibility"
            title="Close to Puri's Beaches & Sacred Landmarks"
            subtitle="Easy walking distance to Puri Golden Beach and quick local transit to Sri Jagannath Temple."
          />

          {/* Verified Address + Surroundings Photo + Embedded Google Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="h-full resort-panel !bg-[var(--white)] flex flex-col justify-between">
                <div>
                  {/* Supporting Surroundings Photograph */}
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--sand-border)] group">
                    <OptimizedImage
                      src="/images/resort/surroundings/resort-beach-view-01.webp"
                      alt="Actual coastal view toward Puri Golden Beach from Annapurna Resort by PML"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.82)] to-transparent px-5 py-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--sand)]">
                        Surroundings &bull; 100–200 m to Sea Beach
                      </p>
                    </div>
                  </div>

                  <ul className="p-6 sm:p-7 space-y-4 text-[var(--slate)]">
                    <li className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 mt-0.5">
                        <FaMapMarkerAlt className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                          Verified Address
                        </p>
                        <p className="text-sm mt-1 leading-relaxed">
                          {RESORT_INFO.address.full}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 mt-0.5">
                        <FaPhoneAlt className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                          24-Hour Front Desk
                        </p>
                        <a
                          href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                          className="text-sm font-semibold text-[var(--teal)] hover:underline mt-0.5 inline-block"
                        >
                          {RESORT_INFO.phone.primary}
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[var(--sand-border)] bg-[var(--white)] flex flex-wrap gap-3">
                  <a
                    href={RESORT_INFO.googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 min-w-[160px]"
                  >
                    <FaDirections className="w-4 h-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-teal flex-1 min-w-[140px]"
                  >
                    <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-7">
              <div className="h-full resort-panel !bg-[var(--white)] flex flex-col">
                <div className="px-5 py-3.5 border-b border-[var(--sand-border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--navy)]">
                    <FaMapMarkerAlt className="w-4 h-4 text-[var(--coral)] shrink-0" aria-hidden="true" />
                    <span>
                      Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}
                    </span>
                  </div>
                  <a
                    href={RESORT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--teal)] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex-1 min-h-[340px] sm:min-h-[420px]">
                  <iframe
                    title="Annapurna Resort by PML Location on Google Maps"
                    src={RESORT_INFO.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Nearby Landmarks Grid */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEARBY_ATTRACTIONS.map((place) => (
              <StaggerItem key={place.name} className="h-full">
                <div className="resort-card p-6 sm:p-7 h-full flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--teal)]">
                        {place.distance}
                      </p>
                      <FaCompass
                        className="w-4 h-4 text-[var(--sand-border)] group-hover:text-[var(--teal)] transition-colors duration-300"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-[var(--navy)] mt-2.5">
                      {place.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                      {place.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-10 text-center">
            <a
              href={RESORT_INFO.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              <FaDirections className="w-4 h-4" aria-hidden="true" />
              <span>Get Google Maps Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* 10. Experience Puri Beyond Your Stay (SEO Link to /things-to-do-in-puri) */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Coastal Destination"
            title="Experience Puri Beyond Your Stay"
            subtitle="Staying in Baliapanda Housing Board Colony places you steps from Puri's Golden Beach shoreline and within easy reach of sacred shrines and coastal sightseeing."
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {PURI_EXPLORE_ATTRACTIONS.filter((item) =>
              ["golden-beach", "puri-lighthouse", "shree-jagannath-temple"].includes(item.id)
            ).map((place) => (
              <StaggerItem key={place.id} className="h-full">
                <article className="resort-card overflow-hidden h-full flex flex-col justify-between group">
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--sand)]">
                      <OptimizedImage
                        src={place.image!}
                        alt={place.imageAlt ?? place.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">
                        {place.distanceNote}
                      </p>
                      <h3 className="text-xl font-semibold text-[var(--navy)] mt-2">
                        {place.name}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--slate)] leading-relaxed">
                        {place.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 pb-5 pt-2">
                    <Link
                      href="/things-to-do-in-puri"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)] hover:underline"
                    >
                      <span>Explore Nearby Attractions</span>
                      <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link href="/things-to-do-in-puri" className="btn-primary w-full sm:w-auto justify-center min-h-[46px] group">
              <span>Explore Things to Do in Puri</span>
              <FaArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link href="/room-prices" className="btn-secondary-teal w-full sm:w-auto justify-center min-h-[46px]">
              <span>View Room Prices</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Verified Guest Impressions */}
      <GuestImpressionsSlider />

      {/* 12. About FAQ */}
      <section className="py-16 sm:py-24 bg-[var(--white)] border-t border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Guest Information"
            title="About Our Resort — FAQ"
          />
          <FaqAccordion items={ABOUT_FAQS} />
        </div>
      </section>

      {/* 13. Related Travel Guides & Pages */}
      <RelatedArticles
        articles={getRelatedArticlesForTopic(["Stay Planning", "Family Travel", "Local Guide"])}
        bgSand={true}
      />
      <RelatedPages currentPath="/about" bgSand={false} />

      {/* 13. Final Booking CTA */}
      <FinalCtaSection
        showContent
        imageSrc="/images/cta/about-cta.webp"
        imageAlt="Elegant coastal resort sandstone courtyard with tropical palms and open-air lounge seating at Annapurna Resort by PML"
        eyebrow="Annapurna Resort by PML"
        title="Experience the Comfort of Annapurna Resort"
        description="Steps from Puri Golden Beach and ~2 km from Sri Jagannath Temple—reach our 24-hour front desk directly for room availability and stay enquiries."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
