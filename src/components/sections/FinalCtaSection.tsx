import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { RESORT_INFO } from "@/data/resort";
import { Reveal } from "@/components/common/MotionPrimitives";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";

interface FinalCtaSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  showContent?: boolean;
  overlay?: "gradient" | "solid" | "none";
  imageSrc?: string;
  imageAlt?: string;
}

export function FinalCtaSection({
  eyebrow = "Annapurna Resort by PML",
  title = "Your Next Memorable Stay Awaits",
  description = "Experience warm hospitality just steps from Puri Golden Beach and minutes from Sri Jagannath Temple.",
  ctaLabel = "Plan Your Stay",
  showContent = false,
  overlay = "gradient",
  imageSrc = "/images/resort-cta.webp",
  imageAlt = "Evening courtyard view of Annapurna Resort by PML in Puri",
}: FinalCtaSectionProps) {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[var(--navy)]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        loading="lazy"
        className="object-cover"
      />
      {showContent && overlay !== "none" && (
        <div
          className={`absolute inset-0 ${
            overlay === "solid"
              ? "bg-[rgba(18,54,74,0.52)]"
              : "bg-gradient-to-b from-[rgba(18,54,74,0.58)] via-[rgba(18,54,74,0.68)] to-[rgba(18,54,74,0.78)]"
          }`}
          aria-hidden="true"
        />
      )}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <div className="px-4 py-8 sm:px-10 sm:py-12">
            <div className={showContent ? "" : "invisible select-none"} aria-hidden={!showContent}>
              <p className="text-xs uppercase tracking-[0.26em] text-[var(--sand)] font-semibold mb-3 drop-shadow-[0_2px_8px_rgba(18,54,74,0.85)]">
                {eyebrow}
              </p>
              <h2 className="font-semibold text-[var(--white)] drop-shadow-[0_3px_12px_rgba(18,54,74,0.85)]">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[var(--sand)] leading-relaxed drop-shadow-[0_2px_8px_rgba(18,54,74,0.85)]">
                {description}
              </p>
            </div>
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
              <BookingTriggerButton
                placement="final_cta"
                className="btn-primary w-full sm:w-auto group"
              >
                {showContent && <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />}
                <span>{ctaLabel}</span>
                {showContent && (
                  <FaArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                )}
              </BookingTriggerButton>
              <Link
                href="/contact"
                className="btn-secondary-light !bg-[rgba(18,54,74,0.56)] w-full sm:w-auto"
              >
                Contact Us
              </Link>
              {showContent && (
                <a
                  href={`tel:${RESORT_INFO.phone.primaryRaw}`}
                  className="btn-secondary-light !bg-[rgba(18,54,74,0.56)] w-full sm:w-auto"
                >
                  <FaPhoneAlt className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{RESORT_INFO.phone.primary}</span>
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
