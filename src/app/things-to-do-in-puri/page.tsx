import type { Metadata } from "next";
import Link from "next/link";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  FaArrowRight,
  FaCheckCircle,
  FaCompass,
  FaExternalLinkAlt,
  FaLandmark,
  FaMapMarkerAlt,
  FaSun,
  FaUmbrellaBeach,
  FaWater,
} from "react-icons/fa";
import {
  PURI_EXPLORE_ATTRACTIONS,
  PURI_TOURISM_FAQS,
  PURI_TRAVEL_TIPS,
} from "@/data/puriTourism";
import { RESORT_INFO } from "@/data/resort";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import { getRelatedArticlesForTopic } from "@/lib/seo/internalLinks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildTouristDestinationGuideSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { RelatedArticles } from "@/components/seo/RelatedArticles";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { JsonLd } from "@/components/common/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

const seoProfile = KEYWORD_MAP["/things-to-do-in-puri"];

export const metadata: Metadata = buildPageMetadata({
  title: "Things to Do in Puri | Beaches, Sightseeing & Attractions – Annapurna Resort",
  description:
    "Explore the best things to do in Puri, including beautiful beaches, famous temples, sightseeing attractions and local experiences. Plan your Puri stay with Annapurna Resort by PML.",
  path: "/things-to-do-in-puri",
  image: "/images/puri-tourism/golden-beach.webp",
  imageAlt: "Golden Beach shoreline and boardwalk in Puri, Odisha",
  keywords: [seoProfile.primaryKeyword, ...seoProfile.secondaryKeywords],
});

const DAY_TRIP_ICONS = {
  "gundicha-temple": FaLandmark,
  "konark-sun-temple": FaSun,
  "chilika-lake-satapada": FaWater,
} as const;

export default function ThingsToDoInPuriPage() {
  const webPageSchema = buildWebPageSchema({
    path: "/things-to-do-in-puri",
    name: "Things to Do in Puri | Beaches, Sightseeing & Attractions",
    description:
      "Comprehensive Puri sightseeing guide covering Puri Beach, Blue Flag Golden Beach, Shree Jagannath Temple, Puri Lighthouse, Swargadwar, Gundicha Temple, Konark, and Chilika Lake.",
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Things to Do in Puri", path: "/things-to-do-in-puri" },
  ]);
  const destinationListSchema = buildTouristDestinationGuideSchema(
    PURI_EXPLORE_ATTRACTIONS.map((item) => ({
      name: item.name,
      description: item.description,
      image: item.image,
      locality: item.locality,
    }))
  );
  const faqSchema = buildFaqSchema(PURI_TOURISM_FAQS);

  const puriTownPhotoAttractions = PURI_EXPLORE_ATTRACTIONS.filter((a) => Boolean(a.image));
  const puriHeritageAndDayTrips = PURI_EXPLORE_ATTRACTIONS.filter((a) => !a.image);
  const nearResortPlaces = PURI_EXPLORE_ATTRACTIONS.filter((a) =>
    ["puri-lighthouse", "puri-beach", "golden-beach", "swargadwar-beach", "shree-jagannath-temple"].includes(a.id)
  );
  const relatedGuides = getRelatedArticlesForTopic(["Puri Travel", "Local Guide", "Stay Planning"], 3);

  return (
    <>
      <JsonLd data={[webPageSchema, breadcrumbSchema, destinationListSchema, faqSchema]} />

      {/* 1. Hero Section */}
      <PageHero
        eyebrow="Puri Tourism & Travel Guide"
        title="Things to Do in Puri"
        description="Discover Puri's golden beaches, sacred Shree Jagannath Temple heritage, coastal landmarks, and scenic Odisha day trips—all from a calm base in Baliapanda."
        imageSrc="/images/puri-tourism/puri-hero-desktop.webp"
        mobileImageSrc="/images/puri-tourism/puri-hero-mobile.webp"
        imageAlt="Twilight palm-lined coastal stone promenade with warm lanterns along Puri Golden Beach and the Puri Lighthouse beacon on the Bay of Bengal"
        breadcrumbLabel="Things to Do in Puri"
        ctaHref="/contact"
        ctaLabel="Plan Your Puri Stay"
      />

      {/* 2. Explore Puri — In-Town Attractions & Regional Day Trips */}
      <section id="explore-puri" className="py-16 sm:py-24 bg-[var(--white)] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore Puri"
            title="Top Places to Visit in Puri & Nearby Odisha"
            subtitle="Explore beaches and temples within Puri alongside popular half-day and full-day excursions along the Bay of Bengal."
          />

          {/* Photo-led In-Town Puri Attractions */}
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {puriTownPhotoAttractions.map((place, idx) => (
              <StaggerItem
                key={place.id}
                className={`h-full ${
                  idx === puriTownPhotoAttractions.length - 1 &&
                  puriTownPhotoAttractions.length % 2 === 1
                    ? "col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <article className="resort-card overflow-hidden h-full flex flex-col justify-between group">
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--sand)]">
                      <OptimizedImage
                        src={place.image!}
                        alt={place.imageAlt ?? place.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[4px] bg-[rgba(15,76,92,0.86)] text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[var(--sand)]">
                        {place.scope}
                      </span>
                    </div>
                    <div className="p-3 sm:p-6">
                      <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[var(--teal)] line-clamp-1">
                        {place.category} &bull; {place.distanceNote}
                      </p>
                      <h3 className="text-base sm:text-xl lg:text-2xl font-semibold text-[var(--navy)] mt-1 sm:mt-2 leading-snug line-clamp-2 sm:line-clamp-none">
                        {place.name}
                      </h3>
                      <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-3 sm:line-clamp-none">
                        {place.description}
                      </p>
                      <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs text-[var(--navy)] bg-[var(--sand)] border border-[var(--sand-border)] rounded-[8px] px-2.5 py-1.5 sm:px-3 sm:py-2 line-clamp-2 sm:line-clamp-none">
                        <span className="font-semibold">Tip:</span> {place.visitorTip}
                      </p>
                    </div>
                  </div>
                  <div className="px-3 sm:px-6 pb-3.5 sm:pb-5 pt-1 sm:pt-2">
                    <a
                      href={place.mapQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[var(--teal)] hover:underline"
                    >
                      <span>View on Google Maps</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Regional Heritage & Day Trips (Clearly Distinguished from In-Town Puri) */}
          <div className="mt-10 sm:mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)] text-center mb-5">
              Sacred Sites &amp; Day Trips Beyond Puri Beachfront
            </p>
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
              {puriHeritageAndDayTrips.map((place, idx) => {
                const Icon =
                  DAY_TRIP_ICONS[place.id as keyof typeof DAY_TRIP_ICONS] ?? FaCompass;
                return (
                  <StaggerItem
                    key={place.id}
                    className={`h-full ${
                      idx === puriHeritageAndDayTrips.length - 1 &&
                      puriHeritageAndDayTrips.length % 2 === 1
                        ? "col-span-2 md:col-span-1"
                        : ""
                    }`}
                  >
                    <article className="resort-card !bg-[var(--sand)] p-3.5 sm:p-6 h-full flex flex-col justify-between group">
                      <div>
                        <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                          <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-[10px] bg-[var(--white)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)] transition-colors duration-300 shrink-0">
                            <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                          </span>
                          <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[4px] bg-[var(--white)] border border-[var(--sand-border)] text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--navy)] truncate">
                            {place.scope}
                          </span>
                        </div>
                        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--teal)] line-clamp-1">
                          {place.distanceNote}
                        </p>
                        <h3 className="text-base sm:text-xl lg:text-2xl font-semibold text-[var(--navy)] mt-1 sm:mt-1.5 leading-snug">
                          {place.name}
                        </h3>
                        <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-3 sm:line-clamp-none">
                          {place.description}
                        </p>
                        <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs text-[var(--navy)] bg-[var(--white)] border border-[var(--sand-border)] rounded-[8px] px-2.5 py-1.5 sm:px-3 sm:py-2 line-clamp-2 sm:line-clamp-none">
                          <span className="font-semibold">Tip:</span> {place.visitorTip}
                        </p>
                      </div>
                      <div className="mt-3.5 sm:mt-5 pt-2.5 sm:pt-3 border-t border-[var(--sand-border)]">
                        <a
                          href={place.mapQueryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[var(--teal)] hover:underline"
                        >
                          <span>View Location</span>
                          <FaExternalLinkAlt className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 3. Beach Experiences */}
      <section
        id="beach-experiences"
        className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="resort-card relative aspect-[4/3] group">
                <OptimizedImage
                  src="/images/puri-tourism/golden-beach.webp"
                  alt="Blue Flag certified Golden Beach walkway and eco-friendly seating in Puri, Odisha"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.86)] to-transparent px-5 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--sand)]">
                    Bay of Bengal Coastline
                  </p>
                  <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)]">
                    Golden Beach &amp; Blue Flag Coastal Zone
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <div className="text-center lg:text-left">
                <span className="inline-block px-3 py-1 rounded-[4px] bg-[var(--white)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)] mb-4">
                  Beach Experiences
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--navy)]">
                  Sunrise Walks, Golden Sands &amp; Blue Flag Coastline
                </h2>
                <p className="mt-4 text-[var(--slate)] text-base sm:text-lg leading-relaxed">
                  Puri's coastline along the Bay of Bengal invites unhurried morning beach walks, glowing sunrise views, and refreshing sea breezes just 2–3 minutes on foot from Baliapanda.
                </p>

                <ul className="mt-6 space-y-3 text-left text-sm sm:text-base text-[var(--navy)]">
                  <li className="flex items-start gap-3">
                    <FaUmbrellaBeach className="w-4 h-4 text-[var(--teal)] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Blue Flag Golden Beach:</strong> Recognized for cleanliness, wooden pathways, seating cabanas, drinking water points, and lifeguard supervision.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaSun className="w-4 h-4 text-[var(--teal)] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Sunrise &amp; Evening Breeze:</strong> Early mornings bring calm surf for coastal walks; late afternoons offer scenic sky views along Marine Drive and Swargadwar.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Sand Art &amp; Local Shoreline Culture:</strong> Spot traditional fishing boats along the shore and open-air sand sculptures near busy beachfront zones.
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Spiritual & Cultural Experiences */}
      <section
        id="spiritual-experiences"
        className="py-16 sm:py-24 bg-[var(--white)] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6 order-2 lg:order-1">
              <div className="text-center lg:text-left">
                <span className="inline-block px-3 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)] mb-4">
                  Spiritual &amp; Cultural Heritage
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--navy)]">
                  Shree Jagannath Temple, Markets &amp; Odisha Crafts
                </h2>
                <p className="mt-4 text-[var(--slate)] text-base sm:text-lg leading-relaxed">
                  Roughly 2 km from Annapurna Resort by PML stands the sacred 12th-century Shree Jagannath Temple—a pillar of India's Char Dham pilgrimage circuit and the center of Puri's living traditions.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 text-left">
                  <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] p-3 sm:p-4">
                    <p className="text-xs sm:text-sm font-semibold text-[var(--navy)]">
                      Temple Traditions &amp; Aartis
                    </p>
                    <p className="text-[11px] sm:text-xs text-[var(--slate)] mt-1 leading-relaxed line-clamp-4 sm:line-clamp-none">
                      Experience morning Mangala Aarti or evening Sandhya Aarti near Singhadwara, and taste earthen-pot Mahaprasad at Ananda Bazar.
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] p-3 sm:p-4">
                    <p className="text-xs sm:text-sm font-semibold text-[var(--navy)]">
                      Rath Yatra &amp; Gundicha Temple
                    </p>
                    <p className="text-[11px] sm:text-xs text-[var(--slate)] mt-1 leading-relaxed line-clamp-4 sm:line-clamp-none">
                      Every summer, the Grand Road (Bada Danda) hosts the historic Rath Yatra procession connecting Srimandir and Gundicha Temple.
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] p-3 sm:p-4">
                    <p className="text-xs sm:text-sm font-semibold text-[var(--navy)]">
                      Handicrafts &amp; Pattachitra
                    </p>
                    <p className="text-[11px] sm:text-xs text-[var(--slate)] mt-1 leading-relaxed line-clamp-4 sm:line-clamp-none">
                      Explore local markets around Bada Danda and Swargadwar for Pattachitra scroll paintings, shell crafts, and Pipili appliqué work.
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] p-3 sm:p-4">
                    <p className="text-xs sm:text-sm font-semibold text-[var(--navy)]">
                      Authentic Odia Flavours
                    </p>
                    <p className="text-[11px] sm:text-xs text-[var(--slate)] mt-1 leading-relaxed line-clamp-4 sm:line-clamp-none">
                      Sample traditional Dalma, Pakhala Bhata, and classic sweet treats like Khaja and Chhena Poda during your visit.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6 order-1 lg:order-2">
              <div className="resort-card relative aspect-[4/3] group">
                <OptimizedImage
                  src="/images/puri-tourism/jagannath-temple.webp"
                  alt="Shree Jagannath Temple Kalinga sandstone spire and Singhadwara entrance in Puri, Odisha"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(15,76,92,0.88)] to-transparent px-5 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--sand)]">
                    ~2 km from Baliapanda
                  </p>
                  <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)]">
                    Shree Jagannath Temple (Srimandir), Puri
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Places Near Annapurna Resort */}
      <section
        id="places-near-resort"
        className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Local Proximity"
            title="Places Near Annapurna Resort by PML"
            subtitle="Located on Himmat Singh Park Lane behind the Puri Lighthouse in Baliapanda Housing Board Colony."
          />

          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {nearResortPlaces.map((place, idx) => (
              <StaggerItem
                key={place.id}
                className={`h-full ${
                  idx === nearResortPlaces.length - 1 && nearResortPlaces.length % 2 === 1
                    ? "col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <article className="resort-card overflow-hidden h-full flex flex-col justify-between group">
                  <div>
                    {place.image && (
                      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--white)]">
                        <OptimizedImage
                          src={place.image}
                          alt={place.imageAlt ?? place.name}
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-3 sm:p-6">
                      <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2.5">
                        <span className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--teal)]">
                          <FaMapMarkerAlt className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                          <span className="line-clamp-1">{place.distanceNote}</span>
                        </span>
                      </div>
                      <h3 className="text-base sm:text-xl font-semibold text-[var(--navy)] leading-snug">
                        {place.name}
                      </h3>
                      <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-3 sm:line-clamp-none">
                        {place.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-3 sm:px-6 pb-3.5 sm:pb-5 pt-2.5 sm:pt-3 border-t border-[var(--sand-border)]">
                    <a
                      href={place.mapQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--teal)] hover:underline"
                    >
                      <span>Open Map</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-10 text-center">
            <a
              href={RESORT_INFO.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <span>Directions to Annapurna Resort</span>
              <FaExternalLinkAlt className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Plan Your Puri Stay */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="resort-card relative aspect-[3/2] group">
                <OptimizedImage
                  src="/images/resort/exterior/resort-exterior-01.webp"
                  alt="Exterior building and signage of Annapurna Resort by PML on Himmat Singh Park Lane, Puri"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <div className="text-center lg:text-left">
                <span className="inline-block px-3 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)] mb-4">
                  Plan Your Puri Stay
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--navy)]">
                  A Peaceful Base for Sightseeing &amp; Temple Visits
                </h2>
                <p className="mt-4 text-[var(--slate)] text-base sm:text-lg leading-relaxed">
                  Staying at {RESORT_INFO.name} in Baliapanda keeps you steps from Puri Sea Beach while giving families and pilgrims quiet residential comfort to return to after exploring Puri.
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 text-left text-xs sm:text-sm text-[var(--navy)]">
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>AC &amp; Non-AC guest room options</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>24-hour front desk support</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>TV, electric kettle &amp; hot-water geyser</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>Wi-Fi, power backup, CCTV &amp; in-room dining</span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto lg:mx-0">
                  <Link href="/contact" className="btn-primary w-full sm:w-auto group">
                    <span>Enquire About Your Stay</span>
                    <FaArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link href="/about" className="btn-secondary-teal w-full sm:w-auto">
                    Explore Resort Amenities
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Puri Travel Guide & AEO Quick Planner */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Travel Planning"
            title="Puri Travel Guide: Timing, Transit & Tips"
            subtitle="Practical planning answers to help organize a smooth one- or two-day Puri itinerary."
          />

          <div className="resort-panel !bg-[var(--white)] p-6 sm:p-8">
            <dl className="divide-y divide-[var(--sand-border)]">
              {PURI_TRAVEL_TIPS.map((tip) => (
                <div key={tip.title} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <dt className="sm:col-span-4 font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--navy)]">
                    {tip.title}
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                    {tip.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 8. Puri Sightseeing FAQ */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Puri Sightseeing FAQ"
            title="Frequently Asked Questions About Visiting Puri"
          />
          <FaqAccordion items={PURI_TOURISM_FAQS} />
        </div>
      </section>

      {/* Supporting Blog Guides & Related Silo Pages */}
      <RelatedArticles
        articles={relatedGuides}
        eyebrow="Further Reading"
        title="Puri Travel & Stay Planning Articles"
        bgSand={true}
      />

      <RelatedPages currentPath="/things-to-do-in-puri" bgSand={false} />

      {/* 9. Booking CTA */}
      <FinalCtaSection
        showContent
        imageSrc="/images/cta/things-to-do-cta.webp"
        imageAlt="Golden-hour coastline of Puri Golden Beach along the Bay of Bengal in Odisha"
        eyebrow="Plan Your Puri Trip"
        title="Experience Puri from a Calm Coastal Stay"
        description="Ready to explore Golden Beach and Shree Jagannath Temple? Contact our 24-hour front desk for room availability."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
