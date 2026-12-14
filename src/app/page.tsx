import type { Metadata } from "next";
import Link from "next/link";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaCompass,
  FaDirections,
  FaExternalLinkAlt,
  FaHome,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaUmbrellaBeach,
  FaUserFriends,
  FaWifi,
} from "react-icons/fa";
import {
  HOME_FAQS,
  NEARBY_ATTRACTIONS,
  RESORT_EXPERIENCES,
  RESORT_INFO,
  STAY_COMFORTS,
  VERIFIED_HIGHLIGHTS,
  WHY_CHOOSE_ITEMS,
} from "@/data/resort";
import {
  HOME_BEST_OF_PURI_CARDS,
  PURI_EXPLORE_ATTRACTIONS,
} from "@/data/puriTourism";
import { ROOM_PRICE_CATEGORIES } from "@/data/roomPrices";
import { BLOG_POSTS } from "@/data/blog";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeGalleryPreview } from "@/components/sections/HomeGalleryPreview";
import { ContactMapSection } from "@/components/sections/ContactMapSection";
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
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildFaqSchema, buildWebPageSchema } from "@/lib/seo/schema";

const homeSeo = KEYWORD_MAP["/"];

export const metadata: Metadata = buildPageMetadata({
  title: "Annapurna Resort by PML | Coastal Resort Near Puri Golden Beach",
  description:
    "Discover comfort and warm hospitality at Annapurna Resort by PML in Baliapanda, Puri, Odisha—a 2–3 minute walk from Puri Sea Beach and ~2 km from Sri Jagannath Temple.",
  path: "/",
  image: "/images/hero/anupurna-facade-desktop.webp",
  imageAlt: "Symmetrical exterior facade and entrance of Annapurna Resort by PML in Baliapanda, Puri",
  keywords: [homeSeo.primaryKeyword, ...homeSeo.secondaryKeywords],
});

const HIGHLIGHT_ICONS = {
  beach: FaUmbrellaBeach,
  clock: FaClock,
  home: FaHome,
  compass: FaCompass,
  wifi: FaWifi,
  shield: FaShieldAlt,
};

const WHY_ICONS = [
  FaUmbrellaBeach,
  FaUserFriends,
  FaWifi,
  FaCompass,
  FaHome,
  FaShieldAlt,
];

export default function HomePage() {
  const faqSchema = buildFaqSchema(HOME_FAQS);
  const webPageSchema = buildWebPageSchema({
    path: "/",
    name: "Annapurna Resort by PML | Coastal Resort Near Puri Golden Beach",
    description:
      "Coastal resort and family-friendly stay in Baliapanda, Puri, Odisha—a 2–3 minute walk from Puri Sea Beach and ~2 km from Sri Jagannath Temple.",
  });

  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;

  return (
    <>
      <JsonLd data={[webPageSchema, faqSchema]} />

      {/* 1. HERO SECTION */}
      <HomeHero />

      {/* 2. WELCOME TO ANNAPURNA RESORT (Editorial Two-Column) */}
      <section id="welcome" className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Puri Coastal Retreat"
            title="Welcome to Annapurna Resort"
            subtitle="Set in peaceful Baliapanda Housing Board Colony behind the Puri Lighthouse, Annapurna Resort by PML brings together coastal calm and attentive hospitality."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-7">
              <div className="relative aspect-[3/2] rounded-[14px] overflow-hidden border border-[var(--sand-border)] shadow-[0_12px_32px_rgba(15,76,92,0.08)] group">
                <OptimizedImage
                  src="/images/resort/exterior/resort-exterior-01.webp"
                  alt="Exterior facade and entrance signage of Annapurna Resort by PML in Baliapanda, Puri"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-5">
              <div className="space-y-5 text-center lg:text-left">
                <span className="inline-block px-3 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                  Himmat Singh Park Lane &bull; Puri
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--navy)]">
                  Quiet Coastal Comfort Moments from Golden Beach
                </h3>
                <p className="text-[var(--slate)] text-base leading-relaxed">
                  Just a two to three-minute walk (100–200 m) from{" "}
                  <Link href="/things-to-do-in-puri#places-near-resort" className="text-[var(--teal)] font-medium hover:underline">
                    Puri Sea Beach
                  </Link>{" "}
                  and roughly two kilometres from{" "}
                  <Link href="/things-to-do-in-puri" className="text-[var(--teal)] font-medium hover:underline">
                    Sri Jagannath Temple
                  </Link>
                  , our property offers{" "}
                  <Link href="/room-prices" className="text-[var(--teal)] font-medium hover:underline">
                    clean, comfortable AC &amp; Non-AC rooms
                  </Link>
                  , a 24-hour front desk, and unhurried coastal serenity.
                </p>

                <ul className="space-y-3 pt-2 text-sm text-[var(--navy)] text-left max-w-md mx-auto lg:mx-0">
                  <li className="flex items-center gap-3">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>100–200 m walk to Puri Golden Beach</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>Adjacent to the iconic Puri Lighthouse</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>24-hour front desk, power backup &amp; Wi-Fi</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-12">
            <QuickFactsTable />
          </div>

          <div className="mt-10 text-center">
            <Link href="/about" className="btn-primary">
              Discover Our Resort
            </Link>
          </div>
        </div>
      </section>

      {/* 3. RESORT HIGHLIGHTS (6 Cards: 2 Rows x 3 Columns) */}
      <section
        aria-label="Resort Highlights"
        className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Resort Essentials"
            title="Experience the Difference"
            subtitle="Verified comforts and prime coastal access designed for a smooth, restful Puri stay."
          />

          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {VERIFIED_HIGHLIGHTS.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.icon];
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div className="resort-card p-4 sm:p-7 h-full text-center flex flex-col items-center group">
                    <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] mb-3.5 sm:mb-5 group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)] transition-colors duration-300">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-[clamp(1.35rem,2vw,1.75rem)] font-semibold text-[var(--navy)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm text-[var(--slate)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <div className="mt-12 text-center">
            <Link href="/about" className="btn-secondary-teal">
              Explore More
            </Link>
          </div>
        </div>
      </section>

      {/* 4. ABOUT THE RESORT (Editorial Story + 1+2 Bento Visual Showcase) */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Story & Hospitality"
            title="A Place to Relax, Unwind & Reconnect"
            subtitle="Thoughtful everyday comfort in a quiet residential pocket near Puri Golden Beach."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Editorial Narrative + Verified Metrics & Essentials */}
            <Reveal direction="left" className="lg:col-span-6 order-2 lg:order-1">
              <div className="resort-panel !bg-[var(--sand)] p-7 sm:p-9 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="inline-block px-3 py-1 rounded-[4px] bg-[var(--white)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                    Baliapanda &bull; Puri, Odisha
                  </span>
                  <span className="h-px flex-1 bg-[var(--sand-border)]" aria-hidden="true" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--navy)] leading-snug">
                  Calm Coastal Living, Steps from the Bay of Bengal
                </h3>

                <div className="space-y-4 text-[var(--slate)] text-base leading-relaxed">
                  <p>
                    Whether your journey brings you to Puri for sunrise walks along the Bay of Bengal or sacred darshan at Sri Jagannath Temple, {RESORT_INFO.name} provides a welcoming home base away from crowded main roads. Browse our{" "}
                    <Link href="/gallery" className="text-[var(--teal)] font-medium hover:underline">
                      resort photo gallery
                    </Link>{" "}
                    or{" "}
                    <Link href="/room-prices" className="text-[var(--teal)] font-medium hover:underline">
                      room categories &amp; tariffs
                    </Link>
                    .
                  </p>
                  <p>
                    Set behind the iconic Puri Lighthouse near Prachi Chowk, our property focuses on honest hospitality—clean, restful rooms supported by round-the-clock front desk care.
                  </p>
                </div>

                {/* 3-Column Verified Distance & Support Strip */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                  <div className="bg-[var(--white)] border border-[var(--sand-border)] rounded-[12px] p-2.5 sm:p-4 text-center">
                    <p className="font-[family-name:var(--font-cormorant)] text-lg sm:text-2xl font-semibold text-[var(--navy)]">
                      100–200 m
                    </p>
                    <p className="text-[10px] sm:text-xs text-[var(--slate)] mt-0.5">
                      Golden Beach
                    </p>
                  </div>
                  <div className="bg-[var(--white)] border border-[var(--sand-border)] rounded-[12px] p-2.5 sm:p-4 text-center">
                    <p className="font-[family-name:var(--font-cormorant)] text-lg sm:text-2xl font-semibold text-[var(--navy)]">
                      ~2 km
                    </p>
                    <p className="text-[10px] sm:text-xs text-[var(--slate)] mt-0.5">
                      Jagannath Temple
                    </p>
                  </div>
                  <div className="bg-[var(--white)] border border-[var(--sand-border)] rounded-[12px] p-2.5 sm:p-4 text-center">
                    <p className="font-[family-name:var(--font-cormorant)] text-lg sm:text-2xl font-semibold text-[var(--navy)]">
                      24 Hours
                    </p>
                    <p className="text-[10px] sm:text-xs text-[var(--slate)] mt-0.5">
                      Front Desk
                    </p>
                  </div>
                </div>

                {/* Verified Room & Property Essentials */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--sand-border)] text-sm text-[var(--navy)]">
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>TV, geyser &amp; electric kettle</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>Wi-Fi &amp; power backup</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>Common-area CCTV security</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>Food &amp; in-room dining</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Right: 1 + 2 Bento Visual Showcase */}
            <Reveal direction="right" className="lg:col-span-6 order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
                {/* Featured Wide Reception & Hospitality Card */}
                <div className="col-span-2 resort-card relative aspect-[16/10] group">
                  <OptimizedImage
                    src="/images/resort/rooms/9767a278-ce9c-4593-a12b-9700b48818e1.webp"
                    alt="24-hour front desk reception counter and guest lounge at Annapurna Resort by PML in Puri"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                {/* Supporting Frame 1: Genuine AC Guest Room */}
                <div className="resort-card relative aspect-[3/2] group">
                  <OptimizedImage
                    src="/images/resort/rooms/resort-room-01.webp"
                    alt="Clean AC guest room interior at Annapurna Resort by PML in Puri"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>

                {/* Supporting Frame 2: Genuine Golden Beach View */}
                <div className="resort-card relative aspect-[4/3] sm:aspect-[3/2] group">
                  <OptimizedImage
                    src="/images/resort/surroundings/resort-beach-view-01.webp"
                    alt="View of Puri Golden Beach and Bay of Bengal from Annapurna Resort by PML"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 text-center">
            <Link href="/about" className="btn-primary">
              Learn More About Our Resort
            </Link>
          </div>
        </div>
      </section>

      {/* 5. STAY COMFORTS & ROOM AMENITIES (6 Cards: 2 Rows x 3 Columns) */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Accommodation & Facilities"
            title="Stay Comforts & Room Amenities"
            subtitle="Practical everyday essentials for a restful coastal and temple stay in Puri."
          />

          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {STAY_COMFORTS.map((comfort) => (
              <StaggerItem key={comfort.title} className="h-full">
                <div className="resort-card overflow-hidden h-full flex flex-col group">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--sand)]">
                    <OptimizedImage
                      src={comfort.image}
                      alt={comfort.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 sm:p-6 flex-1 flex flex-col">
                    <span className="self-start inline-block px-2 py-0.5 sm:px-2.5 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[var(--teal)]">
                      {comfort.tag}
                    </span>
                    <h3 className="text-base sm:text-[clamp(1.35rem,2vw,1.75rem)] font-semibold text-[var(--navy)] mt-2.5">
                      {comfort.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[var(--slate)] leading-relaxed flex-1">
                      {comfort.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 text-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Enquire About Rooms
            </a>
          </div>
        </div>
      </section>

      {/* 5B. EXPLORE OUR ROOMS (Exactly 3 Room Cards -> /room-prices) */}
      <section
        id="explore-our-rooms"
        className="py-16 sm:py-24 bg-[var(--white)] border-b border-[var(--sand-border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="AC & Non-AC Rooms"
            title="Explore Our Rooms"
            subtitle="Choose a comfortable room for your stay in Puri."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {ROOM_PRICE_CATEGORIES.map((room) => (
              <StaggerItem key={room.id} className="h-full">
                <article className="resort-card overflow-hidden flex flex-col h-full group bg-[var(--card)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--sand)]">
                    <OptimizedImage
                      src={room.image}
                      alt={room.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3.5 left-3.5 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase shadow-sm ${
                        room.isAc
                          ? "bg-[var(--navy)] text-white"
                          : "bg-[var(--white)] text-[var(--navy)] border border-[var(--sand-border)]"
                      }`}
                    >
                      {room.acLabel}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="font-serif text-xl sm:text-[1.4rem] font-semibold text-[var(--navy)] leading-snug">
                      {room.name}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--slate)] leading-relaxed flex-1">
                      {room.shortSummary}
                    </p>

                    <div className="mt-4 rounded-lg bg-[var(--sand)]/60 border border-[var(--sand-border)] px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--teal)]">
                        Indicative Snapshot*
                      </span>
                      <span className="text-xs sm:text-sm font-semibold bg-[var(--coral)] text-[#1F2933] px-2.5 py-0.5 rounded-full">
                        {room.indicativeRateFormatted} / night
                      </span>
                    </div>

                    <div className="mt-4 pt-1">
                      <Link
                        href={`/room-prices#${room.id}`}
                        className="btn-secondary-teal w-full justify-center min-h-[46px] text-sm"
                      >
                        <span>View Details</span>
                        <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="mt-5 text-center text-xs text-[var(--muted)]">
            *Indicative historical reference snapshot per room, per night. Contact our 24-hour front desk to confirm live tariffs for your dates.
          </p>

          <div className="mt-8 text-center">
            <Link href="/room-prices" className="btn-primary min-h-[46px]">
              View All Room Prices
            </Link>
          </div>
        </div>
      </section>

      {/* 6. RESORT EXPERIENCE / FACILITIES (6 Cards: 2 Rows x 3 Columns) */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Stay & Atmosphere"
            title="Discover Our Resort Experience"
            subtitle="Clean accommodation, attentive service, and peaceful coastal surroundings."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESORT_EXPERIENCES.map((exp) => (
              <StaggerItem key={exp.title} className="h-full">
                <article className="resort-card overflow-hidden h-full flex flex-col group">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--sand)]">
                    <OptimizedImage
                      src={exp.image}
                      alt={exp.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="self-start px-2.5 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)] mb-3">
                      {exp.category}
                    </span>
                    <h3 className="font-semibold text-[var(--navy)]">
                      {exp.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed flex-1">
                      {exp.description}
                    </p>
                    <Link
                      href={exp.href}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] group-hover:text-[var(--teal)] transition-colors"
                    >
                      <span>Explore</span>
                      <FaArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 text-center">
            <Link href="/gallery" className="btn-secondary-teal">
              Explore All Experiences
            </Link>
          </div>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW (6 Cards: 2 Rows x 3 Columns + Lightbox) */}
      <HomeGalleryPreview />

      {/* 8. NEARBY ATTRACTIONS & LANDMARKS (6 Cards: 2 Rows x 3 Columns) */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore Puri"
            title="Nearby Attractions & Landmarks"
            subtitle="Step onto Puri Golden Beach in minutes or head to Sri Jagannath Temple and Prachi Chowk with ease."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEARBY_ATTRACTIONS.map((place) => (
              <StaggerItem key={place.name} className="h-full">
                <div className="resort-card p-7 h-full flex flex-col group">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-[6px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)] transition-colors duration-300 shrink-0">
                      <FaMapMarkerAlt className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="px-2.5 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
                      {place.distance}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[var(--navy)]">
                    {place.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed flex-1">
                    {place.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link href="/stay-near-puri-beach" className="btn-primary">
              Explore Nearby Landmarks &amp; Stay Guide
            </Link>
            <a
              href={RESORT_INFO.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-teal"
            >
              <FaDirections className="w-4 h-4" aria-hidden="true" />
              View Map &amp; Directions
            </a>
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE ANNAPURNA RESORT (6 Cards: 2 Rows x 3 Columns) */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Promise"
            title="Why Choose Annapurna Resort"
            subtitle="Dependable hospitality, verified beachside proximity, and comfortable essentials in Puri."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div className="resort-card p-7 h-full group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-[6px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)] transition-colors duration-300">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--sand-border)] group-hover:text-[var(--teal)] transition-colors">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[var(--navy)]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <div className="mt-12 text-center">
            <Link href="/about" className="btn-secondary-teal">
              Know More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* 10. LOCATION AND CONNECTIVITY */}
      <ContactMapSection />

      {/* 11. GUEST IMPRESSIONS SLIDER (Verified Summary Only) */}
      <GuestImpressionsSlider />

      {/* 12. PURI TRAVEL GUIDES / BLOG PREVIEW (6 Cards: 2 Rows x 3 Columns) */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Puri Travel Journal"
            title="Travel Guides & Stay Planning"
            subtitle="Practical local guidance on Baliapanda, Puri Sea Beach, Sri Jagannath Temple, and planning a smooth family visit."
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 6).map((post) => (
              <StaggerItem key={post.slug} className="h-full">
                <article className="resort-card overflow-hidden h-full flex flex-col group">
                  <Link href={`/blog/${post.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-[var(--sand)]">
                    <OptimizedImage
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--teal)]">
                        {post.category}
                      </span>
                      <span className="text-xs text-[var(--slate)]">{post.readTime}</span>
                    </div>
                    <h3 className="font-semibold text-[var(--navy)]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[var(--teal)] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] group-hover:text-[var(--teal)] transition-colors"
                    >
                      <span>Read Guide</span>
                      <FaArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 text-center">
            <Link href="/blog" className="btn-secondary-teal">
              Explore All Travel Guides
            </Link>
          </div>
        </div>
      </section>

      {/* 13. EXPLORE THE BEST OF PURI (SEO Silo Bridge to /things-to-do-in-puri) */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Puri Sightseeing & Experiences"
            title="Explore the Best of Puri"
            subtitle="From morning walks on Golden Beach and visits to Puri Lighthouse to darshan at Shree Jagannath Temple and coastal day trips."
          />

          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {HOME_BEST_OF_PURI_CARDS.map((card) => (
              <StaggerItem key={card.title} className="h-full">
                <Link
                  href={card.href}
                  className="resort-card p-4 sm:p-6 h-full flex flex-col justify-between group"
                >
                  <div>
                    <span className="inline-block px-2 py-0.5 sm:px-2.5 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--teal)]">
                      {card.tag}
                    </span>
                    <h3 className="text-base sm:text-xl font-semibold text-[var(--navy)] mt-2.5">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--slate)] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--navy)] group-hover:text-[var(--teal)] transition-colors">
                    <span>Explore</span>
                    <FaArrowRight
                      className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-10 sm:mt-12 text-center">
            <Link href="/things-to-do-in-puri" className="btn-primary group">
              <span>Explore Things to Do in Puri</span>
              <FaArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 14. DISCOVER PLACES NEAR ANNAPURNA RESORT */}
      <section className="py-16 sm:py-24 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Around Baliapanda & Puri"
            title="Discover Places Near Annapurna Resort"
            subtitle="Step outside Himmat Singh Park Lane to Puri's signature coastal landmarks and heritage shrines."
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {PURI_EXPLORE_ATTRACTIONS.filter((a) =>
              ["puri-lighthouse", "golden-beach", "shree-jagannath-temple"].includes(a.id)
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
                  <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between gap-3">
                    <a
                      href={place.mapQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--teal)] hover:underline"
                    >
                      <span>Google Maps</span>
                      <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <Link
                      href="/things-to-do-in-puri#places-near-resort"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--navy)] hover:text-[var(--teal)]"
                    >
                      <span>Details</span>
                      <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-10 text-center">
            <Link href="/things-to-do-in-puri#places-near-resort" className="btn-secondary-teal">
              Discover Places to Visit in Puri
            </Link>
          </div>
        </div>
      </section>

      {/* 15. FAQ */}
      <section className="py-16 sm:py-24 bg-[var(--sand)] border-t border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Helpful answers about our Baliapanda location, amenities, and booking process."
          />
          <FaqAccordion items={HOME_FAQS} />

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* 15. FINAL CTA */}
      <FinalCtaSection
        showContent
        imageSrc="/images/cta/home-cta.webp"
        imageAlt="Evening coastal resort exterior with tropical palm landscaping and lantern-lit stone walkway at Annapurna Resort by PML"
        eyebrow="Annapurna Resort by PML"
        title="Your Next Memorable Stay Awaits"
        description="Steps from Puri Golden Beach and ~2 km from Sri Jagannath Temple—reach our 24-hour front desk directly for room availability and stay enquiries."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
