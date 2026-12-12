import Link from "next/link";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { RESORT_INFO } from "@/data/resort";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/room-prices", label: "Room Prices" },
  { href: "/gallery", label: "Gallery" },
  { href: "/things-to-do-in-puri", label: "Things to Do" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-[var(--navy)] text-[var(--white)] border-t border-[rgba(229,214,192,0.22)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-9 md:gap-10 text-center md:text-left">
          {/* 1. Resort Logo & Description */}
          <div className="flex flex-col items-center md:items-start">
            <p className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--white)]">
              {RESORT_INFO.name}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--sand)] mt-1 mb-4">
              Baliapanda &bull; Puri, Odisha
            </p>
            <p className="text-sm text-[var(--sand)] leading-relaxed opacity-90 max-w-xs md:max-w-none">
              A peaceful coastal resort located behind the Puri Lighthouse in Baliapanda Housing Board Colony, just a 2 to 3-minute walk from Puri Sea Beach.
            </p>
            <div className="mt-6 w-full max-w-xs md:w-auto">
              <BookingTriggerButton
                placement="footer"
                className="btn-primary text-sm w-full md:w-auto md:!py-2.5 md:!px-5"
              >
                Book Your Stay
              </BookingTriggerButton>
            </div>
          </div>

          {/* 2. Quick Links (2-Column Grid on Mobile, Vertical List on Desktop) */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)] mb-3 md:mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 md:block gap-x-4 gap-y-1 md:space-y-2.5 text-sm w-full max-w-xs md:max-w-none">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center justify-center md:justify-start w-full md:w-auto min-h-[44px] md:min-h-0 text-[var(--sand)] hover:text-[var(--white)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact Details */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)] mb-3 md:mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 md:space-y-3.5 text-sm text-[var(--sand)] flex flex-col items-center md:items-start">
              <li className="flex items-start justify-center md:justify-start gap-2.5 md:gap-3 max-w-xs md:max-w-none">
                <FaMapMarkerAlt className="w-4 h-4 text-[var(--coral)] shrink-0 mt-1" aria-hidden="true" />
                <span>{RESORT_INFO.address.full}</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5 md:gap-3">
                <FaPhoneAlt className="w-4 h-4 text-[var(--coral)] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                  className="inline-flex items-center min-h-[44px] md:min-h-0 hover:text-[var(--white)] transition-colors"
                >
                  {RESORT_INFO.phone.primary}
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5 md:gap-3">
                <FaWhatsapp className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] md:min-h-0 hover:text-[var(--white)] transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Location & Hours */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)] mb-3 md:mb-4">
              Location &amp; Hours
            </h3>
            <p className="text-sm text-[var(--sand)] mb-2.5 md:mb-3">{RESORT_INFO.hours}</p>
            <p className="text-xs text-[var(--sand)] opacity-80 mb-5 tabular-nums">
              Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}
            </p>
            <div className="w-full max-w-xs md:w-auto">
              <a
                href={RESORT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-light text-sm w-full md:w-auto md:!py-2.5 md:!px-5"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* 5. Copyright */}
        <div className="mt-10 md:mt-12 pt-7 md:pt-8 border-t border-[rgba(229,214,192,0.2)] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center md:text-left text-xs text-[var(--sand)] opacity-85">
          <p>&copy; {new Date().getFullYear()} {RESORT_INFO.name}. All rights reserved.</p>
          <p>Baliapanda Housing Board Colony, Puri, Odisha 752001</p>
        </div>
      </div>
    </footer>
  );
}
