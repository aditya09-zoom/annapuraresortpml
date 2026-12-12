import {
  FaClock,
  FaCompass,
  FaDirections,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUmbrellaBeach,
  FaWhatsapp,
} from "react-icons/fa";
import { RESORT_INFO } from "@/data/resort";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";

const CONNECTIVITY_BADGES = [
  {
    icon: FaUmbrellaBeach,
    label: "Puri Sea Beach (Golden Beach)",
    distance: "~100–200 m (2–3 min walk)",
  },
  {
    icon: FaCompass,
    label: "Puri Lighthouse & Prachi Chowk",
    distance: "Adjacent (Backside Lane)",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Sri Jagannath Temple, Puri",
    distance: "~2 km (Quick Auto / Cab)",
  },
] as const;

export function ContactMapSection() {
  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;

  return (
    <section className="py-16 sm:py-24 bg-[var(--white)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Location & Connectivity"
          title="Find Us & Plan Your Visit"
          subtitle="Situated in Baliapanda Housing Board Colony, just behind the Puri Lighthouse and a short walk from Golden Beach."
        />

        {/* Quick Connectivity Strip */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {CONNECTIVITY_BADGES.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.label} className="h-full">
                <div className="resort-card !bg-[var(--sand)] px-6 py-5 h-full flex items-center gap-4 group">
                  <span className="w-12 h-12 rounded-[10px] bg-[var(--white)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 group-hover:bg-[var(--teal)] group-hover:text-[var(--white)] group-hover:border-[var(--teal)] transition-colors duration-300">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                      {item.distance}
                    </p>
                    <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--navy)] mt-0.5 leading-snug">
                      {item.label}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Main Split Details + Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Verified Business Details */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="h-full resort-panel flex flex-col justify-between">
              <div>
                {/* Crisp Navy Card Header */}
                <div className="bg-[var(--navy)] text-[var(--white)] px-7 py-6 border-b border-[var(--sand-border)]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--sand)]">
                    Verified Property Details
                  </p>
                  <h3 className="font-semibold text-[var(--white)] mt-1">
                    {RESORT_INFO.name}
                  </h3>
                  <p className="text-xs text-[var(--sand)] opacity-85 mt-1">
                    Baliapanda Housing Board Colony &bull; Puri, Odisha
                  </p>
                </div>

                {/* Contact & Location Details */}
                <ul className="p-7 space-y-5 text-[var(--slate)]">
                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 mt-0.5">
                      <FaMapMarkerAlt className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                        Resort Address
                      </p>
                      <p className="text-sm sm:text-base mt-1 leading-relaxed">
                        {RESORT_INFO.address.full}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 mt-0.5">
                      <FaPhoneAlt className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                        Direct Phone
                      </p>
                      <a
                        href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                        className="text-sm sm:text-base text-[var(--teal)] font-semibold hover:underline mt-1 inline-block"
                      >
                        {RESORT_INFO.phone.primary}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[#25D366] shrink-0 mt-0.5">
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
                        className="text-sm sm:text-base text-[var(--teal)] font-semibold hover:underline mt-1 inline-block"
                      >
                        Chat for Room Availability
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-[8px] bg-[var(--sand)] border border-[var(--sand-border)] flex items-center justify-center text-[var(--teal)] shrink-0 mt-0.5">
                      <FaClock className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                        Check-In &amp; Support
                      </p>
                      <p className="text-sm sm:text-base mt-1">{RESORT_INFO.hours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="px-7 pb-7 pt-5 border-t border-[var(--sand-border)] bg-[var(--sand)] flex flex-wrap gap-3">
                <a
                  href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                  className="btn-secondary-teal flex-1 min-w-[140px]"
                >
                  Call Resort
                </a>
                <BookingTriggerButton
                  placement="contact_map_section"
                  className="btn-primary flex-1 min-w-[150px]"
                >
                  Book Your Stay
                </BookingTriggerButton>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Framed Embedded Google Map */}
          <Reveal direction="right" className="lg:col-span-7">
            <div className="h-full resort-panel flex flex-col bg-[var(--sand)]">
              <div className="bg-[var(--white)] px-5 py-3.5 border-b border-[var(--sand-border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--navy)] font-medium">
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

              <div className="flex-1 min-h-[360px] sm:min-h-[440px]">
                <iframe
                  title="Annapurna Resort by PML Location on Google Maps"
                  src={RESORT_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[360px] sm:min-h-[440px] border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Centered Section CTA */}
        <div className="mt-12 text-center">
          <a
            href={RESORT_INFO.googleDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FaDirections className="w-4 h-4" aria-hidden="true" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
