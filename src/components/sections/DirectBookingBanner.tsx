import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { RESORT_INFO } from "@/data/resort";
import { Reveal } from "@/components/common/MotionPrimitives";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export function DirectBookingBanner() {
  return (
    <section
      aria-label="Direct Booking Banner"
      className="relative overflow-hidden bg-[var(--navy)] text-[var(--white)] py-20 sm:py-24"
    >
      <OptimizedImage
        src="/images/direct-booking-banner.webp"
        alt="Twilight stone courtyard pathway overlooking the Puri coastline at Annapurna Resort by PML"
        fill
        loading="lazy"
        disableSkeleton
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-[rgba(18,54,74,0.52)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <span className="inline-block px-3.5 py-1 rounded-[4px] bg-[rgba(18,54,74,0.5)] border border-[rgba(245,235,221,0.35)] text-xs uppercase tracking-[0.26em] text-[var(--sand)] font-semibold mb-4 drop-shadow-[0_2px_8px_rgba(18,54,74,0.85)]">
            Direct Resort Reservations
          </span>
          <h2 className="font-semibold text-[var(--white)] drop-shadow-[0_3px_14px_rgba(18,54,74,0.85)]">
            Make Your Next Stay Special
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[var(--white)] leading-relaxed drop-shadow-[0_2px_10px_rgba(18,54,74,0.9)]">
            Connect directly with our 24-hour front desk at Annapurna Resort by PML to check room availability and confirm your Puri stay.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <BookingTriggerButton
              placement="direct_booking_banner"
              className="btn-primary w-full sm:w-auto"
            >
              <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
              <span>Book Direct</span>
            </BookingTriggerButton>
            <a
              href={`tel:${RESORT_INFO.phone.primaryRaw}`}
              className="btn-secondary-light !bg-[rgba(18,54,74,0.56)] w-full sm:w-auto"
            >
              <FaPhoneAlt className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call {RESORT_INFO.phone.primary}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
