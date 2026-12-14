import Image from "next/image";
import { HeroSequence } from "@/components/common/MotionPrimitives";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  mobileImageSrc?: string;
  imageAlt: string;
  breadcrumbLabel?: string;
  compact?: boolean;
  overlay?: "gradient" | "solid";
  ctaHref?: string;
  ctaLabel?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  mobileImageSrc,
  imageAlt,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex flex-col justify-center items-center overflow-hidden bg-[var(--navy)] ${
        compact
          ? "min-h-[46svh] sm:min-h-[52svh] pt-28 pb-12 sm:pt-32 sm:pb-16"
          : mobileImageSrc
          ? "min-h-[92svh] lg:min-h-[100svh] md:pt-20 md:pb-20"
          : "min-h-[56svh] sm:min-h-[64svh] md:min-h-[92svh] lg:min-h-[100svh] md:pt-20 md:pb-20"
      }`}
    >
      {/* Full-Bleed Background Image (Optional dedicated mobile portrait image) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 hero-slide-zoom">
          {mobileImageSrc ? (
            <>
              <div className="hidden md:block absolute inset-0">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  priority
                  fetchPriority="high"
                  quality={90}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="block md:hidden absolute inset-0">
                <Image
                  src={mobileImageSrc}
                  alt={imageAlt}
                  fill
                  priority
                  fetchPriority="high"
                  quality={90}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </>
          ) : (
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              fetchPriority="high"
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          )}
        </div>
      </div>

      {/* Centered Editorial Hero Content (Hidden visually on mobile so image displays clearly) */}
      <div className="sr-only md:not-sr-only w-full">
        <div
          className={`relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center ${
            compact ? "py-4 sm:py-6" : "py-12"
          }`}
        >
          <HeroSequence delay={0.05}>
            <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-white font-semibold mb-5 drop-shadow-[0_2px_8px_rgba(15,76,92,0.9)]">
              {eyebrow}
            </p>
          </HeroSequence>

          <HeroSequence delay={0.18}>
            <h1 className="font-semibold text-white leading-[1.12] max-w-3xl mx-auto drop-shadow-[0_3px_14px_rgba(15,76,92,0.9)]">
              {title}
            </h1>
          </HeroSequence>

          <HeroSequence delay={0.3}>
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-white max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(15,76,92,0.95)]">
              {description}
            </p>
          </HeroSequence>

          <HeroSequence delay={0.38}>
            <div className="mt-8 flex justify-center">
              <BookingTriggerButton placement="page_hero" className="btn-primary">
                Book Your Stay
              </BookingTriggerButton>
            </div>
          </HeroSequence>
        </div>
      </div>
    </section>
  );
}
