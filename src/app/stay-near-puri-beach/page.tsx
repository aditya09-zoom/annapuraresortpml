import type { Metadata } from "next";
import Link from "next/link";
import {
  FaArrowRight,
  FaBed,
  FaChevronRight,
  FaCompass,
  FaDirections,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTrain,
  FaUmbrellaBeach,
} from "react-icons/fa";
import { NEARBY_ATTRACTIONS, RESORT_INFO } from "@/data/resort";
import { PURI_EXPLORE_ATTRACTIONS } from "@/data/puriTourism";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import { getRelatedArticlesForTopic } from "@/lib/seo/internalLinks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ContextualLink } from "@/components/seo/ContextualLink";
import { QuickFactsTable } from "@/components/seo/QuickFactsTable";
import { RelatedArticles } from "@/components/seo/RelatedArticles";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";
import { JsonLd } from "@/components/common/JsonLd";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

const nearbySeo = KEYWORD_MAP["/stay-near-puri-beach"];

export const metadata: Metadata = buildPageMetadata({
  title: "Stay Near Puri Golden Beach, Lighthouse & Jagannath Temple | Annapurna Resort",
  description:
    "Stay at Annapurna Resort by PML in Baliapanda, Puri — 100–200 m from Puri Sea Beach, adjacent to Puri Lighthouse, near Prachi Chowk, and ~2 km from Sri Jagannath Temple.",
  path: "/stay-near-puri-beach",
  image: "/images/puri-tourism/golden-beach.webp",
  imageAlt:
    "Wooden boardwalk and clean sandy shoreline at Golden Beach in Puri near Annapurna Resort by PML",
  keywords: [
    nearbySeo.primaryKeyword,
    ...nearbySeo.secondaryKeywords,
    ...nearbySeo.longTailKeywords,
  ],
});

const PROXIMITY_ROWS = [
  {
    place: "Puri Sea Beach (Golden Beach)",
    distance: "~100–200 m (2–3 min walk)",
    area: "Bay of Bengal Shoreline",
    bestFor: "Sunrise strolls, evening coastal walks, family beach time",
  },
  {
    place: "Puri Lighthouse",
    distance: "Adjacent (Backside)",
    area: "Baliapanda, Puri",
    bestFor: "Coastal landmark orientation and panoramic afternoon views",
  },
  {
    place: "Golden Beach (Blue Flag Section)",
    distance: "Baliapanda / Digabareni coastal stretch",
    area: "Baliapanda–Digabareni Coast",
    bestFor: "Manicured boardwalks, clean sand, lifeguard zone",
  },
  {
    place: "Prachi Chowk",
    distance: "Nearby",
    area: "Baliapanda Junction",
    bestFor: "Direct local transport, market access, main-road connectivity",
  },
  {
    place: "Sri Jagannath Temple",
    distance: "~2 km",
    area: "Bada Danda / Central Puri",
    bestFor: "Char Dham darshan, Singhadwara visit, Mahaprasad",
  },
  {
    place: "Swargadwar Beach",
    distance: "Coastal stretch along Puri town",
    area: "Swargadwar, Puri",
    bestFor: "Evening seafront stalls, shell crafts, coastal atmosphere",
  },
  {
    place: "Puri Railway Station",
    distance: "Easy Auto / Cab Access",
    area: "Station Road via Prachi Chowk",
    bestFor: "Convenient train arrivals and departures",
  },
  {
    place: "Marine Drive Coastal Route",
    distance: "Short Coastal Drive",
    area: "Puri–Konark Corridor",
    bestFor: "Day trips toward Chandrabhaga and Konark Sun Temple (~35–36 km)",
  },
] as const;

const NEARBY_STAY_FAQS: FaqItem[] = [
  {
    question: "How far is Annapurna Resort by PML from Puri Sea Beach and Golden Beach?",
    answer:
      "Annapurna Resort by PML is approximately 100 to 200 metres (around a 2–3 minute walk) from Puri Sea Beach and the Golden Beach coastal stretch in Baliapanda.",
  },
  {
    question: "Which major landmark is right next to Annapurna Resort in Baliapanda?",
    answer:
      "The resort is located on Himmat Singh Park Lane directly behind the iconic Puri Lighthouse near Prachi Chowk in Baliapanda, making it easy to locate for cabs, autos, and returning guests.",
  },
  {
    question: "How far is Sri Jagannath Temple from Annapurna Resort by PML?",
    answer:
      "Sri Jagannath Temple is approximately 2 km from the resort and is easily reachable by a short auto-rickshaw or cab ride via Puri's main town routes.",
  },
  {
    question: "Is it convenient to reach the resort from Puri Railway Station?",
    answer:
      "Yes. Guests arriving at Puri Railway Station have easy auto and cab access to Baliapanda via Prachi Chowk and the Puri Lighthouse road.",
  },
  {
    question: "Can families stay near the beach while still visiting Konark and Chilika?",
    answer:
      "Yes. Alongside walking access to Puri Sea Beach, guests enjoy quick access to the Marine Drive Coastal Route for day trips to Konark Sun Temple (~35–36 km) and excursions toward Chilika Lake at Satapada (~45–50 km).",
  },
];

export default function StayNearPuriBeachPage() {
  const webPageSchema = buildWebPageSchema({
    path: "/stay-near-puri-beach",
    name: "Stay Near Puri Golden Beach, Lighthouse & Sri Jagannath Temple | Annapurna Resort by PML",
    description:
      "Location and proximity guide for staying at Annapurna Resort by PML near Puri Sea Beach, Golden Beach, Puri Lighthouse, Baliapanda, Prachi Chowk, and Sri Jagannath Temple.",
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Stay Near Puri Beach & Landmarks", path: "/stay-near-puri-beach" },
  ]);

  const faqSchema = buildFaqSchema(NEARBY_STAY_FAQS);

  const nearbyPhotoHighlights = PURI_EXPLORE_ATTRACTIONS.filter((item) =>
    [
      "puri-beach",
      "golden-beach",
      "puri-lighthouse",
      "shree-jagannath-temple",
      "swargadwar-beach",
    ].includes(item.id)
  );

  const relatedGuides = getRelatedArticlesForTopic(
    ["Local Guide", "Puri Travel", "Stay Planning"],
    3
  );

  return (
    <>
      <JsonLd data={[webPageSchema, breadcrumbSchema, faqSchema]} />

      {/* 1. Hero Section */}
      <PageHero
        eyebrow="Baliapanda Coastal Location • Puri, Odisha"
        title="Stay Near Puri Beach, Lighthouse & Sri Jagannath Temple"
        description="Located on Himmat Singh Park Lane behind the Puri Lighthouse near Prachi Chowk, Annapurna Resort by PML keeps Puri Sea Beach a 2–3 minute walk away and Sri Jagannath Temple within ~2 km."
        imageSrc="/images/puri-tourism/golden-beach.webp"
        imageAlt="Golden Beach shoreline and coastal boardwalk in Puri near Annapurna Resort by PML"
      />

      {/* 2. Breadcrumb + Direct Answer + Proximity Matrix */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[var(--muted)]"
          >
            <Link
              href="/"
              className="font-medium text-[var(--teal)] hover:text-[var(--navy)] transition-colors"
            >
              Home
            </Link>
            <FaChevronRight className="w-2.5 h-2.5 text-[var(--muted)]" aria-hidden="true" />
            <span className="font-medium text-[var(--navy)]">
              Stay Near Puri Beach &amp; Landmarks
            </span>
          </nav>

          <Reveal className="max-w-4xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--teal)] mb-3">
              Verified Coastal Proximity
            </p>
            <h2 className="font-semibold text-[var(--navy)]">
              A Calm Baliapanda Base Close to Everything in Puri
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--slate)] leading-relaxed">
              Travellers looking for a{" "}
              <strong className="font-semibold text-[var(--navy)]">
                resort near Puri Golden Beach
              </strong>{" "}
              often choose between noisy main-road crowds and inconvenient outskirts.{" "}
              {RESORT_INFO.name} solves both: tucked behind the Puri Lighthouse in quiet{" "}
              <strong className="font-semibold text-[var(--navy)]">Baliapanda</strong>, it puts
              the Bay of Bengal shoreline roughly 100–200 metres away while keeping{" "}
              <ContextualLink href="/room-prices">
                AC &amp; Non-AC rooms
              </ContextualLink>{" "}
              connected to Prachi Chowk, Sri Jagannath Temple (~2 km), and{" "}
              <ContextualLink href="/things-to-do-in-puri">
                Puri sightseeing routes
              </ContextualLink>
              .
            </p>
          </Reveal>

          <Reveal>
            <div className="resort-panel overflow-hidden">
              <div className="px-6 py-5 border-b border-[var(--sand-border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                    Distance Reference
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[var(--navy)] mt-1">
                    Nearby Beaches, Temples &amp; Transit Access from the Resort
                  </h3>
                </div>
                <a
                  href={RESORT_INFO.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-teal !py-2.5 !px-4 text-xs self-start sm:self-auto"
                >
                  <FaDirections className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Google Directions</span>
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--sand)] border-b border-[var(--sand-border)] text-xs uppercase tracking-wider text-[var(--navy)]">
                      <th className="py-3.5 px-5 font-semibold">Landmark / Area</th>
                      <th className="py-3.5 px-5 font-semibold">Distance / Access</th>
                      <th className="py-3.5 px-5 font-semibold">Locality</th>
                      <th className="py-3.5 px-5 font-semibold">Visitor Highlight</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--sand-border)] text-sm text-[var(--slate)] bg-[var(--card)]">
                    {PROXIMITY_ROWS.map((row) => (
                      <tr key={row.place} className="hover:bg-[var(--white)] transition-colors">
                        <td className="py-4 px-5 font-semibold text-[var(--navy)]">
                          {row.place}
                        </td>
                        <td className="py-4 px-5">
                          <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-xs font-semibold text-[var(--navy)]">
                            {row.distance}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-[var(--muted)]">{row.area}</td>
                        <td className="py-4 px-5 leading-relaxed">{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Photo Highlights of Key Nearby Attractions */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Neighborhood & Sightseeing"
            title="Key Places Near Annapurna Resort by PML"
            subtitle="Step onto the sand in minutes or plan peaceful morning darshan and coastal outings from Baliapanda."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyPhotoHighlights.map((place) => (
              <StaggerItem key={place.id} className="h-full">
                <article className="resort-card overflow-hidden h-full flex flex-col justify-between group">
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--sand)]">
                      <OptimizedImage
                        src={place.image!}
                        alt={place.imageAlt ?? place.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[rgba(15,76,92,0.88)] text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--sand)]">
                        {place.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold text-[var(--navy)] mb-3">
                        {place.distanceNote}
                      </span>
                      <h3 className="font-semibold text-[var(--navy)]">{place.name}</h3>
                      <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                        {place.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-[var(--sand-border)] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[var(--muted)] font-medium">{place.locality}</span>
                    <a
                      href={place.mapQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--teal)] hover:text-[var(--coral)] transition-colors inline-flex items-center gap-1"
                    >
                      <span>View Map</span>
                      <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}

            {/* 6th Card: Property Base Overview */}
            <StaggerItem className="h-full">
              <article className="resort-card overflow-hidden h-full flex flex-col justify-between group">
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--sand)]">
                    <OptimizedImage
                      src="/images/hero/anupurna-facade-desktop.webp"
                      alt="Exterior facade of Annapurna Resort by PML in Baliapanda, Puri"
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[var(--coral)] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F2933]">
                      Your Resort Base
                    </span>
                  </div>

                  <div className="p-6">
                    <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold text-[var(--navy)] mb-3">
                      {RESORT_INFO.address.locality}, {RESORT_INFO.address.city}
                    </span>
                    <h3 className="font-semibold text-[var(--navy)]">
                      {RESORT_INFO.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                      Return to clean AC and Non-AC rooms, a 24-hour front desk, Wi-Fi, geyser,
                      and peaceful Baliapanda surroundings after exploring Puri.
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[var(--sand-border)] flex items-center justify-between gap-2 text-xs">
                  <Link
                    href="/room-prices"
                    className="font-semibold text-[var(--teal)] hover:text-[var(--coral)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>Explore Room Tariffs</span>
                    <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/gallery"
                    className="font-semibold text-[var(--navy)] hover:text-[var(--teal)] transition-colors"
                  >
                    View Photos
                  </Link>
                </div>
              </article>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Arrival Routes & Transit Connectivity */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Arrival & Connectivity"
            title="Reaching Baliapanda & Exploring Nearby Areas"
            subtitle="Straightforward road connectivity whether you arrive by train via Puri Railway Station or travel along Odisha's coast."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal className="resort-panel p-7 h-full flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-[6px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] mb-5">
                  <FaTrain className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[var(--navy)]">
                  From Puri Railway Station
                </h3>
                <p className="mt-3 text-sm text-[var(--slate)] leading-relaxed">
                  Local auto-rickshaws and cabs are readily available outside Puri Railway
                  Station. Ask for{" "}
                  <strong className="font-semibold text-[var(--navy)]">
                    Prachi Chowk &amp; Puri Lighthouse backside, Baliapanda
                  </strong>
                  . Our{" "}
                  <ContextualLink href="/contact">24-hour front desk</ContextualLink> can also
                  guide your driver directly.
                </p>
              </div>
              <a
                href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--teal)] hover:text-[var(--coral)] transition-colors"
              >
                <FaPhoneAlt className="w-3 h-3" aria-hidden="true" />
                <span>Call {RESORT_INFO.phone.primary}</span>
              </a>
            </Reveal>

            <Reveal delay={0.08} className="resort-panel p-7 h-full flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-[6px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] mb-5">
                  <FaUmbrellaBeach className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[var(--navy)]">
                  Walking Access to Puri Sea Beach
                </h3>
                <p className="mt-3 text-sm text-[var(--slate)] leading-relaxed">
                  Step out onto Himmat Singh Park Lane and reach Puri Sea Beach and Golden Beach
                  in a 2–3 minute walk (~100–200 m)—ideal for families travelling with elders
                  or children who want beach access without long commutes.
                </p>
              </div>
              <Link
                href="/gallery"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--teal)] hover:text-[var(--coral)] transition-colors"
              >
                <span>See Resort &amp; Beach Photos</span>
                <FaArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={0.16} className="resort-panel p-7 h-full flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-[6px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] mb-5">
                  <FaCompass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[var(--navy)]">
                  Temple Darshan &amp; Marine Drive
                </h3>
                <p className="mt-3 text-sm text-[var(--slate)] leading-relaxed">
                  Sri Jagannath Temple lies approximately 2 km away, while Marine Drive Coastal
                  Route connects Puri smoothly toward Chandrabhaga and Konark Sun Temple
                  (~35–36 km). Plan your full itinerary in our{" "}
                  <ContextualLink href="/things-to-do-in-puri">
                    Puri travel guide
                  </ContextualLink>
                  .
                </p>
              </div>
              <BookingTriggerButton
                placement="nearby_connectivity"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--teal)] hover:text-[var(--coral)] transition-colors self-start"
              >
                <FaBed className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Check Room Availability</span>
              </BookingTriggerButton>
            </Reveal>
          </div>

          {/* Highlighted Address & Coordinates Bar */}
          <Reveal className="mt-10 resort-panel p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-[6px] bg-[var(--teal)] text-white flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                  Verified Property Address
                </p>
                <p className="mt-1 text-base sm:text-lg font-semibold text-[var(--navy)]">
                  {RESORT_INFO.address.full}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
                  GPS Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng} •{" "}
                  Nearby: {NEARBY_ATTRACTIONS.map((item) => item.name).slice(0, 4).join(" • ")}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={RESORT_INFO.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-teal"
              >
                <FaDirections className="w-4 h-4" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
              <Link href="/room-prices" className="btn-primary">
                <span>View Room Prices</span>
                <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Quick Facts & Nearby Stay FAQs */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <QuickFactsTable bgWhite />

          <div>
            <SectionHeading
              eyebrow="Location Answers"
              title="Frequently Asked Questions About Our Puri Location"
              subtitle="Direct answers for guests comparing stays near Puri Sea Beach, Baliapanda, and Sri Jagannath Temple."
            />
            <FaqAccordion items={NEARBY_STAY_FAQS} />
          </div>
        </div>
      </section>

      {/* 6. Related Articles */}
      <RelatedArticles articles={relatedGuides} bgSand={false} />

      {/* 7. Related Silo Pages */}
      <RelatedPages currentPath="/stay-near-puri-beach" bgSand />

      {/* 8. Final CTA Section */}
      <FinalCtaSection
        showContent
        imageSrc="/images/resort-cta.webp"
        imageAlt="Warm coastal courtyard view at Annapurna Resort by PML in Baliapanda, Puri"
        eyebrow="Stay Close to the Beach & Temple"
        title="Book Your Coastal Stay in Baliapanda, Puri"
        description="Reserve your AC or Non-AC room just 100–200 metres from Puri Sea Beach and minutes from Sri Jagannath Temple."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
