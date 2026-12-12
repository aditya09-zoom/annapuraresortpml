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
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-10 pb-28 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-10 text-left">
          {/* 1. Resort Logo & Description */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <p className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--white)]">
              {RESORT_INFO.name}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--sand)] mt-1 mb-4">
              Baliapanda &bull; Puri, Odisha
            </p>
            <p className="text-sm text-[var(--sand)] leading-relaxed opacity-90 max-w-md md:max-w-none">
              A peaceful coastal resort located behind the Puri Lighthouse in Baliapanda Housing Board Colony, just a 2 to 3-minute walk from Puri Sea Beach.
            </p>
            <div className="mt-6 w-full md:w-auto">
              <BookingTriggerButton
                placement="footer"
                className="btn-primary text-sm w-full md:w-auto md:!py-2.5 md:!px-5"
              >
                Book Your Stay
              </BookingTriggerButton>
            </div>
          </div>

          {/* 2. Quick Links (2-Column Grid on Mobile, Vertical List on Desktop) */}
          <div className="flex flex-col items-start pt-7 border-t border-[rgba(229,214,192,0.14)] md:pt-0 md:border-t-0">
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)] mb-3 md:mb-4">
              Quick Links
            </h2>
            <ul className="grid grid-cols-2 md:block gap-x-6 gap-y-0.5 md:space-y-2.5 text-sm w-full">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center justify-start w-full md:w-auto min-h-[44px] md:min-h-0 text-[var(--sand)] hover:text-[var(--white)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact Details */}
          <div className="flex flex-col items-start pt-7 border-t border-[rgba(229,214,192,0.14)] md:pt-0 md:border-t-0">
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)] mb-3 md:mb-4">
              Contact Details
            </h2>
            <ul className="space-y-1.5 md:space-y-3.5 text-sm text-[var(--sand)] w-full">
              <li className="flex items-start justify-start gap-3 py-1.5 md:py-0">
                <FaMapMarkerAlt className="w-4 h-4 text-[var(--coral)] shrink-0 mt-1" aria-hidden="true" />
                <span className="leading-relaxed">{RESORT_INFO.address.full}</span>
              </li>
              <li className="flex items-center justify-start gap-3">
                <FaPhoneAlt className="w-4 h-4 text-[var(--coral)] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                  className="inline-flex items-center flex-1 md:flex-initial min-h-[44px] md:min-h-0 hover:text-[var(--white)] transition-colors"
                >
                  {RESORT_INFO.phone.primary}
                </a>
              </li>
              <li className="flex items-center justify-start gap-3">
                <FaWhatsapp className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center flex-1 md:flex-initial min-h-[44px] md:min-h-0 hover:text-[var(--white)] transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Location & Hours */}
          <div className="flex flex-col items-start pt-7 border-t border-[rgba(229,214,192,0.14)] md:pt-0 md:border-t-0">
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)] mb-3 md:mb-4">
              Location &amp; Hours
            </h2>
            <p className="text-sm text-[var(--sand)] mb-2 md:mb-3">{RESORT_INFO.hours}</p>
            <p className="text-xs text-[var(--sand)] opacity-80 mb-5 tabular-nums">
              Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}
            </p>
            <div className="w-full md:w-auto">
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

        {/* 5. Copyright & Credit */}
        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-[rgba(229,214,192,0.2)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2.5 lg:gap-4 text-left text-xs text-[var(--sand)] opacity-85">
          <p>&copy; {new Date().getFullYear()} {RESORT_INFO.name}. All rights reserved.</p>
          <p>Baliapanda Housing Board Colony, Puri, Odisha 752001</p>
          <p>
            Design And Developed By -{" "}
            <a
              href="https://www.zoomdigital.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--white)] hover:text-[var(--coral)] underline underline-offset-4 transition-colors"
            >
              Zoom Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
