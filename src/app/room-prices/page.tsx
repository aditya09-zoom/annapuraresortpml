import Link from "next/link";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiChevronDown,
  FiInfo,
  FiLayers,
  FiPhone,
  FiShield,
  FiUsers,
  FiWind,
} from "react-icons/fi";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { RelatedArticles } from "@/components/seo/RelatedArticles";
import { getRelatedArticlesForTopic } from "@/lib/seo/internalLinks";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";
import { JsonLd } from "@/components/common/JsonLd";
import { RESORT_INFO } from "@/data/resort";
import {
  CLEARTRIP_SNAPSHOT_META,
  CLEARTRIP_SNAPSHOT_ROWS,
  MAKEMYTRIP_REFERENCE_CATEGORIES,
  ROOM_GALLERY_CATEGORIES,
  ROOM_PRICE_CATEGORIES,
  ROOM_PRICE_FAQS,
  ROOM_PRICE_HERO_IMAGE,
} from "@/data/roomPrices";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildRoomOffersSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";

const roomPricesSeo = KEYWORD_MAP["/room-prices"];

export const metadata = buildPageMetadata({
  title: "Annapurna Resort Puri Room Prices | AC & Non AC Rooms",
  description:
    "Explore room categories and indicative room tariffs at Annapurna Resort by PML, Puri. Compare AC and Non AC accommodation and enquire about availability.",
  path: "/room-prices",
  image: ROOM_PRICE_HERO_IMAGE.src,
  imageAlt: ROOM_PRICE_HERO_IMAGE.alt,
  keywords: [
    roomPricesSeo.primaryKeyword,
    ...roomPricesSeo.secondaryKeywords,
    ...roomPricesSeo.longTailKeywords,
  ],
});

const DIRECT_ENQUIRY_BENEFITS = [
  {
    icon: FiCalendar,
    title: "Live Room Availability",
    description:
      "Confirm exact AC and Non-AC room availability for your specific check-in and check-out dates.",
  },
  {
    icon: FiLayers,
    title: "Confirmed Tariffs & Taxes",
    description:
      "Get the applicable room rate, tax breakdown, and meal-plan details directly before travelling.",
  },
  {
    icon: FiShield,
    title: "Clear Booking Conditions",
    description:
      "Clarify check-in/check-out timings, early arrival assistance, and reservation guidelines with our desk.",
  },
  {
    icon: FiUsers,
    title: "Extra Mattress & Group Needs",
    description:
      "Coordinate extra mattress setups, multiple rooms, or family stay preferences with our 24-hour team.",
  },
] as const;

export default function RoomPricesPage() {
  const webPageSchema = buildWebPageSchema({
    path: "/room-prices",
    name: "Room Prices at Annapurna Resort, Puri",
    description:
      "Room categories, AC and Non-AC comparison, historical snapshot tariff references, and direct booking enquiry details for Annapurna Resort by PML, Puri.",
    type: "WebPage",
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Room Prices", path: "/room-prices" },
  ]);
  const roomOffersSchema = buildRoomOffersSchema();
  const faqSchema = buildFaqSchema(ROOM_PRICE_FAQS);

  return (
    <>
      <JsonLd data={[webPageSchema, breadcrumbSchema, roomOffersSchema, faqSchema]} />

      {/* Section 1: Hero */}
      <PageHero
        eyebrow="ROOM CATEGORIES & INDICATIVE TARIFFS"
        title="Room Prices at Annapurna Resort, Puri"
        description="Explore our Standard Non-AC and Deluxe AC double bed guest rooms near Puri Golden Beach, review indicative snapshot rates, and confirm live tariffs directly with our front desk."
        imageSrc={ROOM_PRICE_HERO_IMAGE.src}
        imageAlt={ROOM_PRICE_HERO_IMAGE.alt}
        breadcrumbLabel="Room Prices"
        ctaHref="/contact"
        ctaLabel="Enquire Now"
      />

      {/* Section 2: Available Room Categories */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="AC & NON-AC ACCOMMODATION"
              title="Available Room Categories"
              subtitle="Choose from three core room options at Annapurna Resort by PML in Baliapanda, Puri. Snapshot amounts shown below are indicative reference figures only."
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="max-w-4xl mx-auto mb-10 rounded-[14px] border border-[var(--sand-border)] bg-[var(--sand)]/70 px-4 py-3.5 sm:px-6 sm:py-4 flex items-start gap-3">
              <FiInfo className="w-5 h-5 text-[var(--teal)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-[var(--slate)] leading-relaxed">
                <strong className="text-[var(--navy)] font-semibold">
                  Indicative Reference Snapshot Notice:
                </strong>{" "}
                Displayed snapshot prices are historical reference figures shown per room, per night and are not fixed live tariffs. Final rates depend on check-in dates, occupancy, room availability, taxes, and booking plan.{" "}
                <a
                  href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                  className="text-[var(--navy)] font-medium underline underline-offset-2 hover:text-[var(--teal)]"
                >
                  Call {RESORT_INFO.phone.primary}
                </a>{" "}
                or send a WhatsApp enquiry to confirm current tariffs.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {ROOM_PRICE_CATEGORIES.map((room) => {
              const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
                `Hello Annapurna Resort by PML team, I would like to enquire about live availability and current tariff for the "${room.name}" category.`
              )}`;

              return (
                <StaggerItem key={room.id} className="flex">
                  <article
                    id={room.id}
                    className="resort-card scroll-mt-24 flex flex-col w-full bg-[var(--card)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[var(--sand)]">
                      <OptimizedImage
                        src={room.image}
                        alt={room.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <span
                        className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase shadow-sm ${
                          room.isAc
                            ? "bg-[var(--navy)] text-white"
                            : "bg-[var(--white)] text-[var(--navy)] border border-[var(--sand-border)]"
                        }`}
                      >
                        <FiWind className="w-3.5 h-3.5 text-[var(--coral)]" aria-hidden="true" />
                        {room.acLabel}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--navy)] leading-snug mb-2 lg:min-h-[3.75rem]">
                        {room.name}
                      </h3>
                      <p className="text-sm text-[var(--slate)] leading-relaxed mb-4 lg:min-h-[4.25rem]">
                        {room.shortSummary}
                      </p>

                      {/* Indicative Snapshot Tariff Box */}
                      <div className="rounded-xl bg-[var(--sand)]/55 border border-[var(--sand-border)] p-4 mb-5">
                        <div className="flex items-baseline justify-between gap-2 flex-wrap">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--teal)]">
                            Indicative Snapshot Rate
                          </span>
                          <span className="font-serif text-xl sm:text-2xl font-semibold bg-[var(--coral)] text-[#1F2933] px-3 py-0.5 rounded-full">
                            {room.indicativeRateFormatted}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[var(--navy)] mt-1.5">
                          {room.rateBasis}
                        </p>
                        <p className="text-[11px] text-[var(--muted)] leading-relaxed mt-1.5">
                          {room.taxNote}
                        </p>
                      </div>

                      {/* Verified Features */}
                      <ul className="space-y-2 mb-5 flex-1">
                        {room.verifiedFeatures.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-[var(--slate)]"
                          >
                            <FiCheck
                              className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Expandable Room Details */}
                      <details className="group mb-5 rounded-lg border border-[var(--sand-border)] bg-[var(--white)] px-3.5 py-2.5">
                        <summary className="flex items-center justify-between cursor-pointer list-none text-xs font-semibold uppercase tracking-wider text-[var(--navy)] min-h-[36px]">
                          <span>Room Details & Specifications</span>
                          <FiChevronDown
                            className="w-4 h-4 text-[var(--teal)] transition-transform duration-200 group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="pt-2.5 mt-2 border-t border-[var(--sand-border)] text-xs text-[var(--slate)] space-y-1.5 leading-relaxed">
                          <p>
                            <strong className="text-[var(--navy)]">Climate:</strong>{" "}
                            {room.isAc ? "Air-conditioned room" : "Non-AC ventilated room"}
                          </p>
                          <p>
                            <strong className="text-[var(--navy)]">Bedding:</strong>{" "}
                            {room.mattressConfig}
                          </p>
                          <p>
                            <strong className="text-[var(--navy)]">Support:</strong>{" "}
                            24-hour front desk, power backup, in-room food service, and CCTV in common areas.
                          </p>
                          <p className="pt-1">
                            <Link
                              href="/gallery"
                              className="text-[var(--teal)] font-semibold hover:underline"
                            >
                              Browse full resort photo gallery →
                            </Link>
                          </p>
                        </div>
                      </details>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2.5 pt-2">
                        <BookingTriggerButton
                          preset={{ roomCategory: room.name }}
                          placement="room_prices_card"
                          className="btn-primary text-xs sm:text-sm min-h-[46px] px-3 justify-center text-center"
                        >
                          Book Now
                        </BookingTriggerButton>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white text-xs sm:text-sm font-medium min-h-[46px] px-3 transition-colors"
                        >
                          <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 2B: Room Photos by Category */}
      <section
        id="room-gallery"
        className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="ROOM PHOTO GALLERY"
              title="Room Photos by Category"
              subtitle="Browse guest room photographs organized by category."
            />
          </Reveal>

          <div className="space-y-12">
            {ROOM_GALLERY_CATEGORIES.map((category) => (
              <div key={category.id} id={category.id} className="space-y-4 sm:space-y-5">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--navy)]">
                  {category.title}
                </h3>
                <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5">
                  {category.images.map((image) => (
                    <StaggerItem key={image.src}>
                      <div className="resort-card relative aspect-[4/3] overflow-hidden bg-[var(--white)]">
                        <OptimizedImage
                          src={image.src}
                          alt={image.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 639px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Compare Room Categories */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="SIDE-BY-SIDE OVERVIEW"
              title="Compare Room Categories"
              subtitle="Review air conditioning, mattress configuration, verified guest amenities, and indicative snapshot rates at a glance."
            />
          </Reveal>

          {/* Mobile Stacked Comparison Cards */}
          <div className="md:hidden space-y-4">
            {ROOM_PRICE_CATEGORIES.map((room) => (
              <div
                key={room.id}
                className="rounded-xl bg-[var(--card)] border border-[var(--sand-border)] p-5 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-lg font-semibold text-[var(--navy)] leading-snug">
                    {room.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[var(--sand)] px-2.5 py-1 text-[11px] font-semibold text-[var(--navy)]">
                    {room.acLabel}
                  </span>
                </div>
                <dl className="grid grid-cols-1 gap-2 text-xs text-[var(--slate)] border-t border-[var(--sand-border)] pt-3">
                  <div className="flex justify-between gap-3">
                    <dt className="font-medium text-[var(--navy)]">AC Availability</dt>
                    <dd>{room.isAc ? "Yes (Air Conditioned)" : "Non AC"}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="font-medium text-[var(--navy)]">Bed / Mattress</dt>
                    <dd className="text-right">{room.mattressConfig}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="font-medium text-[var(--navy)]">Key Facilities</dt>
                    <dd className="text-right">TV, Kettle, Geyser, Wi-Fi</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="font-medium text-[var(--navy)]">Indicative Snapshot</dt>
                    <dd className="font-semibold text-[var(--navy)]">
                      {room.indicativeRateFormatted} / night*
                    </dd>
                  </div>
                </dl>
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center text-xs min-h-[44px]"
                >
                  Enquire About {room.acLabel}
                </Link>
              </div>
            ))}
          </div>

          {/* Desktop Comparison Table */}
          <Reveal delay={0.08}>
            <div className="hidden md:block rounded-2xl bg-[var(--card)] border border-[var(--sand-border)] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--navy)] text-white text-xs uppercase tracking-wider">
                      <th scope="col" className="py-4 px-5 font-semibold">
                        Room Category
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold">
                        AC Availability
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold">
                        Mattress Setup
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold">
                        Verified Facilities
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold">
                        Indicative Snapshot*
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold text-right">
                        Enquiry
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--sand-border)] text-sm text-[var(--slate)]">
                    {ROOM_PRICE_CATEGORIES.map((room) => (
                      <tr
                        key={room.id}
                        className="hover:bg-[var(--sand)]/35 transition-colors"
                      >
                        <td className="py-4 px-5 font-medium text-[var(--navy)]">
                          {room.name}
                        </td>
                        <td className="py-4 px-5">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              room.isAc
                                ? "bg-[var(--teal)]/15 text-[var(--teal)]"
                                : "bg-[var(--sand)] text-[var(--navy)]"
                            }`}
                          >
                            {room.isAc ? "AC Included" : "Non AC"}
                          </span>
                        </td>
                        <td className="py-4 px-5">{room.mattressConfig}</td>
                        <td className="py-4 px-5">
                          TV, hot-water geyser, electric kettle, Wi-Fi, power backup, 24-hr front desk
                        </td>
                        <td className="py-4 px-5 font-semibold text-[var(--navy)] whitespace-nowrap">
                          {room.indicativeRateFormatted}{" "}
                          <span className="text-xs font-normal text-[var(--slate)]">
                            / night
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--navy)] hover:bg-[var(--teal)] text-white text-xs font-medium px-3.5 py-2 transition-colors"
                          >
                            <span>Enquire</span>
                            <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-[var(--white)] px-5 py-3 border-t border-[var(--sand-border)] text-xs text-[var(--slate)]">
                * Indicative direct-snapshot reference figures per room, per night. Taxes, dates, and live availability should always be confirmed directly with our front desk.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Booking Plans & Third-Party Snapshot Context */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="PLANS & HISTORICAL PORTAL SNAPSHOTS"
              title="Booking Plans & Reference Snapshots"
              subtitle="Third-party travel portals sometimes show separate meal plans or historical promotional quotes. Here is how they differ from direct front-desk enquiries."
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Booking Plans Explanation */}
            <Reveal className="lg:col-span-5 min-w-0">
              <div className="resort-panel h-full p-6 sm:p-7 space-y-5 bg-[var(--card)] flex flex-col justify-between">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--navy)]">
                  Room Only vs. Room With Breakfast
                </h3>
                <div className="space-y-4">
                  <div className="rounded-xl bg-[var(--sand)]/55 border border-[var(--sand-border)] p-4">
                    <p className="text-sm font-semibold text-[var(--navy)] mb-1">
                      1. Room Only Plan
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--slate)] leading-relaxed">
                      Covers room accommodation with verified guest essentials (hot-water geyser, kettle, TV, Wi-Fi, 24-hour desk). Meals or breakfast are arranged separately based on preference.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[var(--sand)]/55 border border-[var(--sand-border)] p-4">
                    <p className="text-sm font-semibold text-[var(--navy)] mb-1">
                      2. Room With Breakfast (Subject to Availability)
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--slate)] leading-relaxed">
                      Third-party portals sometimes display breakfast-inclusive options. Breakfast availability and applicable meal charges vary by plan and travel dates—please confirm directly before booking.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[var(--slate)] leading-relaxed border-t border-[var(--sand-border)] pt-3">
                  Note: Breakfast is not automatically included in every tariff. Always confirm plan inclusions with our reception team at{" "}
                  <a
                    href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                    className="font-semibold text-[var(--navy)] hover:text-[var(--teal)]"
                  >
                    {RESORT_INFO.phone.primary}
                  </a>
                  .
                </p>
              </div>
            </Reveal>

            {/* Cleartrip & MakeMyTrip Reference Table */}
            <Reveal delay={0.08} className="lg:col-span-7 min-w-0">
              <div className="resort-panel h-full p-6 sm:p-7 bg-[var(--card)] space-y-4 flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--teal)]">
                      {CLEARTRIP_SNAPSHOT_META.sourceLabel}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--navy)]">
                      Third-Party Reference Snapshot
                    </h3>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-[var(--sand)] border border-[var(--sand-border)] px-3 py-1 text-xs font-medium text-[var(--navy)] self-start sm:self-center">
                    {CLEARTRIP_SNAPSHOT_META.stayWindow}
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-[var(--sand-border)]">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[var(--sand)] text-[var(--navy)] font-semibold">
                        <th className="py-3 px-4">Listed Room Category</th>
                        <th className="py-3 px-4">Plan</th>
                        <th className="py-3 px-4">Snapshot Price</th>
                        <th className="py-3 px-4">Displayed Taxes & Fees</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--sand-border)] text-[var(--slate)] bg-[var(--white)]">
                      {CLEARTRIP_SNAPSHOT_ROWS.map((row) => (
                        <tr key={`${row.roomType}-${row.plan}`}>
                          <td className="py-3 px-4 font-medium text-[var(--navy)]">
                            {row.roomType}
                          </td>
                          <td className="py-3 px-4">{row.plan}</td>
                          <td className="py-3 px-4 font-semibold text-[var(--navy)]">
                            {row.indicativePrice}
                          </td>
                          <td className="py-3 px-4">{row.taxesAndFees}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rounded-xl bg-[var(--sand)]/45 border border-[var(--sand-border)] p-3.5 text-xs text-[var(--slate)] space-y-1.5">
                  <p className="font-semibold text-[var(--navy)]">
                    Additional Portal Category Reference (MakeMyTrip):
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    {MAKEMYTRIP_REFERENCE_CATEGORIES.map((item) => (
                      <li key={item.roomType}>
                        <strong className="text-[var(--navy)]">{item.roomType}:</strong>{" "}
                        {item.note}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-[var(--slate)] leading-relaxed">
                  {CLEARTRIP_SNAPSHOT_META.disclaimer}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 5: Why Book / Enquire Directly */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="TRANSPARENT COMMUNICATION"
              title="Why Enquire Directly With Our Desk"
              subtitle="Speaking directly with our Baliapanda front desk helps you confirm exact room suitability, tariffs, and stay dates before arriving in Puri."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {DIRECT_ENQUIRY_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="flex">
                  <div className="resort-card p-4 sm:p-6 bg-[var(--card)] flex flex-col w-full">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] mb-3 sm:mb-4">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-base sm:text-xl font-medium text-[var(--navy)] mb-1.5 sm:mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--slate)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
              <a
                href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                className="btn-primary w-full sm:w-auto justify-center min-h-[46px]"
              >
                <FiPhone className="w-4 h-4" aria-hidden="true" />
                <span>Call {RESORT_INFO.phone.primary}</span>
              </a>
              <Link
                href="/contact"
                className="btn-secondary-teal w-full sm:w-auto justify-center min-h-[46px]"
              >
                <span>Submit Stay Enquiry</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-t border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="ROOM TARIFF FAQ"
              title="Room Pricing & Booking Questions"
              subtitle="Answers to common questions about AC and Non-AC rooms, taxes, meal plans, and direct enquiries at Annapurna Resort by PML."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion items={ROOM_PRICE_FAQS} />
          </Reveal>
        </div>
      </section>

      <RelatedArticles
        articles={getRelatedArticlesForTopic(["Stay Planning", "Family Travel"])}
        title="Stay Planning & Room Booking Guides"
        bgSand={false}
      />

      <RelatedPages currentPath="/room-prices" bgSand={true} />

      {/* Section 7: Final Booking CTA */}
      <FinalCtaSection
        showContent
        imageSrc="/images/cta/room-prices-cta.webp"
        imageAlt="Sunlit coastal resort suite bedroom with teak wood bed and crisp white cotton linens at Annapurna Resort by PML"
        eyebrow="Annapurna Resort by PML"
        title="Find the Right Room for Your Stay"
        description="Contact our 24-hour front desk by phone or WhatsApp to verify live AC and Non-AC room availability, current tariffs, and family accommodation options in Baliapanda, Puri."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
