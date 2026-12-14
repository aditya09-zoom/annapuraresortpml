import type { Metadata } from "next";
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaCompass,
  FaDirections,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { CONTACT_FAQS, NEARBY_ATTRACTIONS, RESORT_INFO } from "@/data/resort";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { JsonLd } from "@/components/common/JsonLd";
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

const contactSeo = KEYWORD_MAP["/contact"];

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Reservations | Annapurna Resort by PML, Puri",
  description:
    "Contact Annapurna Resort by PML at 118, Himmat Singh Park Lane, Baliapanda, Puri. Send a WhatsApp stay enquiry, call +91 90318 62064, or open Google Maps directions.",
  path: "/contact",
  image: "/images/hero/contact-hero-hd.jpg",
  imageAlt: "24-hour front desk reception counter and guest lounge at Annapurna Resort by PML in Puri",
  keywords: [contactSeo.primaryKeyword, ...contactSeo.secondaryKeywords],
});

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);
  const contactPageSchema = buildWebPageSchema({
    path: "/contact",
    type: "ContactPage",
    name: "Contact & Directions | Annapurna Resort by PML",
    description:
      "Reach our 24-hour Puri front desk by phone, WhatsApp, or stay enquiry form, and view Google Maps directions to Baliapanda.",
  });
  const faqSchema = buildFaqSchema(CONTACT_FAQS);

  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;

  const contactCards = [
    {
      id: "call",
      icon: FaPhoneAlt,
      title: "Call Us",
      detail: RESORT_INFO.phone.primary,
      note: `Secondary line: ${RESORT_INFO.phone.secondary}`,
      href: `tel:${RESORT_INFO.phone.primaryRaw}`,
      actionLabel: "Call Front Desk",
      external: false,
      accentBg: "bg-[var(--sand)] text-[var(--teal)] group-hover:bg-[var(--teal)] group-hover:text-[var(--white)]",
    },
    {
      id: "whatsapp",
      icon: FaWhatsapp,
      title: "WhatsApp Us",
      detail: RESORT_INFO.phone.primary,
      note: "Fast availability & stay enquiries via WhatsApp",
      href: whatsappUrl,
      actionLabel: "Chat on WhatsApp",
      external: true,
      accentBg: "bg-[var(--sand)] text-[#1F9D55] group-hover:bg-[#25D366] group-hover:text-[var(--white)]",
    },
    {
      id: "desk",
      icon: FaClock,
      title: "24-Hour Front Desk",
      detail: "Open 24 Hours Daily",
      note: "Round-the-clock lobby support & stay guidance",
      href: "#enquiry-form",
      actionLabel: "Send Stay Enquiry",
      external: false,
      accentBg: "bg-[var(--sand)] text-[var(--teal)] group-hover:bg-[var(--coral)] group-hover:text-[var(--navy)]",
    },
    {
      id: "location",
      icon: FaMapMarkerAlt,
      title: "Find Our Location",
      detail: "Baliapanda, Puri 752001",
      note: "Behind Puri Lighthouse, near Prachi Chowk",
      href: RESORT_INFO.googleDirectionsUrl,
      actionLabel: "Open Directions",
      external: true,
      accentBg: "bg-[var(--sand)] text-[var(--teal)] group-hover:bg-[var(--teal)] group-hover:text-[var(--white)]",
    },
  ] as const;

  return (
    <>
      <JsonLd
        data={[
          contactPageSchema,
          breadcrumbSchema,
          faqSchema,
        ]}
      />

      {/* 1. Contact Hero (Matches About Hero layout & design) */}
      <PageHero
        eyebrow="Get In Touch"
        title="We'd Love to Hear From You"
        description="Have questions about room availability, family stays, or reaching Baliapanda in Puri? Reach our 24-hour front desk directly."
        imageSrc="/images/hero/contact-hero-hd.jpg"
        imageAlt="24-hour front desk reception counter and guest lounge at Annapurna Resort by PML in Puri"
        breadcrumbLabel="Contact Us"
      />

      {/* 2. Compact Contact Information Cards */}
      <section className="py-12 sm:py-16 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <StaggerItem key={card.id} className="h-full">
                  <a
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className="resort-card p-4 sm:p-6 h-full flex flex-col justify-between group"
                  >
                    <div>
                      <span
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[var(--sand-border)] flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${card.accentBg}`}
                      >
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      </span>
                      <h2 className="text-base sm:text-xl font-semibold text-[var(--navy)] mt-3 sm:mt-4">
                        {card.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold text-[var(--teal)] mt-1 sm:mt-1.5 break-words">
                        {card.detail}
                      </p>
                      <p className="text-[11px] sm:text-sm text-[var(--slate)] mt-1 sm:mt-1.5 leading-relaxed">
                        {card.note}
                      </p>
                    </div>
                    <span className="mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-[var(--sand-border)] inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[var(--navy)] group-hover:text-[var(--teal)] transition-colors">
                      <span>{card.actionLabel}</span>
                      <FaArrowRight
                        className="w-3 h-3 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. Stay Enquiry Form & Verified Direct Assistance */}
      <section className="py-14 sm:py-20 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Primary Conversion Form */}
            <Reveal direction="left" className="lg:col-span-7">
              <ContactForm />
            </Reveal>

            {/* Verified Front Desk Details */}
            <Reveal direction="right" className="lg:col-span-5">
              <div className="resort-panel p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
                    Direct Front Desk
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--navy)] mt-1.5">
                    {RESORT_INFO.name}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--slate)] leading-relaxed">
                    Prefer speaking directly? Connect with our reception desk anytime for room availability, group enquiries, or arrival guidance.
                  </p>
                </div>

                <ul className="space-y-4 text-[var(--slate)] border-t border-[var(--sand-border)] pt-5">
                  <li className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 mt-0.5">
                      <FaMapMarkerAlt className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                        Resort Address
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
                        Telephone Numbers
                      </p>
                      <div className="mt-1 flex flex-col items-start gap-1 text-sm">
                        <a
                          href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                          className="font-semibold text-[var(--teal)] hover:underline"
                        >
                          {RESORT_INFO.phone.primary}
                        </a>
                        <a
                          href={`tel:${RESORT_INFO.phone.secondaryRaw}`}
                          className="font-semibold text-[var(--teal)] hover:underline"
                        >
                          {RESORT_INFO.phone.secondary}
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[#25D366] shrink-0 mt-0.5">
                      <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                        WhatsApp Reservations
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[var(--teal)] hover:underline mt-1 inline-block"
                      >
                        Chat on WhatsApp ({RESORT_INFO.phone.primary})
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 mt-0.5">
                      <FaClock className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                        Support Hours
                      </p>
                      <p className="text-sm mt-1">{RESORT_INFO.hours}</p>
                    </div>
                  </li>
                </ul>

                <div className="rounded-[12px] bg-[var(--sand)] border border-[var(--sand-border)] p-4 space-y-2 text-xs sm:text-sm text-[var(--navy)]">
                  <p className="font-semibold flex items-center gap-2">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>2–3 min walk (100–200 m) to Puri Sea Beach</span>
                  </p>
                  <p className="font-semibold flex items-center gap-2">
                    <FaCheckCircle className="w-4 h-4 text-[var(--teal)] shrink-0" aria-hidden="true" />
                    <span>~2 km from Sri Jagannath Temple, Puri</span>
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                    className="btn-primary flex-1 min-h-[48px] text-sm"
                  >
                    <FaPhoneAlt className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-teal flex-1 min-h-[48px] text-sm"
                  >
                    <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Google Maps & Directions Section */}
      <section className="py-14 sm:py-20 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Find Us on the Map"
            title="Baliapanda, Puri Location"
            subtitle="Located behind the Puri Lighthouse near Prachi Chowk, moments from Puri Golden Beach."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Location & Directions Panel */}
            <Reveal direction="left" className="lg:col-span-5">
              <div className="h-full resort-panel !bg-[var(--sand)] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-[4px] bg-[var(--white)] border border-[var(--sand-border)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                    Verified Map Pin
                  </span>
                  <h3 className="text-2xl font-semibold text-[var(--navy)]">
                    Directions to {RESORT_INFO.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                    {RESORT_INFO.address.full}
                  </p>

                  <div className="rounded-[12px] bg-[var(--white)] border border-[var(--sand-border)] p-4 text-xs sm:text-sm text-[var(--navy)] space-y-1.5">
                    <p className="font-semibold">
                      GPS Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}
                    </p>
                    <p className="text-[var(--slate)]">
                      Landmark: Backside of Puri Lighthouse, near Prachi Chowk
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={RESORT_INFO.googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full min-h-[48px] group"
                  >
                    <FaDirections className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Get Directions</span>
                    <FaArrowRight
                      className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={RESORT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-teal w-full min-h-[48px]"
                  >
                    <span>Open Google Business Profile</span>
                    <FaExternalLinkAlt className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right: Responsive Embedded Google Map */}
            <Reveal direction="right" className="lg:col-span-7">
              <div className="h-full resort-panel overflow-hidden flex flex-col">
                <div className="px-5 py-3.5 bg-[var(--sand)] border-b border-[var(--sand-border)] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-medium text-[var(--navy)] flex items-center gap-2">
                    <FaMapMarkerAlt className="w-4 h-4 text-[var(--coral)] shrink-0" aria-hidden="true" />
                    <span>Baliapanda Housing Board Colony, Puri</span>
                  </span>
                  <span className="text-[var(--slate)] tabular-nums">
                    {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}
                  </span>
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
        </div>
      </section>

      {/* 5. Nearby Verified Attractions */}
      <section className="py-14 sm:py-20 bg-[var(--sand)] border-y border-[var(--sand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nearby Landmarks"
            title="Verified Distances from the Resort"
          />
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {NEARBY_ATTRACTIONS.map((item) => (
              <StaggerItem key={item.name} className="h-full">
                <div className="resort-card p-6 h-full flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--teal)]">
                        {item.distance}
                      </p>
                      <FaCompass
                        className="w-4 h-4 text-[var(--sand-border)] group-hover:text-[var(--teal)] transition-colors duration-300"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-[var(--navy)] mt-2">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--slate)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. Contact & Booking FAQ */}
      <section className="py-14 sm:py-20 bg-[var(--white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Enquiry Help"
            title="Contact & Booking FAQ"
            subtitle="Clear answers about reaching Annapurna Resort by PML, enquiries via WhatsApp, and directions."
          />
          <FaqAccordion items={CONTACT_FAQS} />
        </div>
      </section>

      {/* 7. Related Travel Guides & Pages */}
      <RelatedArticles
        articles={getRelatedArticlesForTopic(["Local Guide", "Stay Planning", "Family Travel"])}
        bgSand={true}
      />
      <RelatedPages currentPath="/contact" bgSand={false} />

      {/* 8. Contact Final CTA (Using shared Home CTA component with unique Contact image) */}
      <FinalCtaSection
        showContent
        imageSrc="/images/cta/contact-cta.webp"
        imageAlt="Welcoming boutique coastal resort entrance portico with warm evening architectural lighting at Annapurna Resort by PML"
        eyebrow="Plan Your Stay"
        title="Your Comfortable Stay Awaits at Annapurna Resort"
        description="Get in touch with our team and plan your next visit to Puri."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
