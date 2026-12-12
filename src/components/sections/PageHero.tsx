import Image from "next/image";
import Link from "next/link";
import { HeroSequence } from "@/components/common/MotionPrimitives";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  mobileImageSrc?: string;
  imageAlt: string;
  breadcrumbLabel: string;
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
  breadcrumbLabel,
  compact = false,
  overlay = "gradient",
  ctaHref,
  ctaLabel,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex flex-col justify-center items-center overflow-hidden bg-[var(--navy)] ${
        compact
          ? "min-h-[46svh] sm:min-h-[52svh] pt-28 pb-12 sm:pt-32 sm:pb-16"
          : "min-h-[92svh] lg:min-h-[100svh] pt-20 pb-20"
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
              sizes="100vw"
              className="object-cover"
            />
          )}
        </div>
        <div
          className={`absolute inset-0 ${
            overlay === "solid"
              ? "bg-[rgba(18,54,74,0.68)]"
              : "bg-gradient-to-b from-[rgba(18,54,74,0.34)] via-[rgba(18,54,74,0.22)] to-[rgba(18,54,74,0.36)]"
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Centered Editorial Hero Content */}
      <div
        className={`relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center ${
          compact ? "py-4 sm:py-6" : "py-12"
        }`}
      >
        <HeroSequence delay={0.05}>
          <nav
            aria-label="Breadcrumb"
            className="mb-4 text-xs uppercase tracking-[0.22em] text-[var(--sand)] drop-shadow-[0_2px_8px_rgba(18,54,74,0.85)]"
          >
            <Link href="/" className="hover:text-[var(--white)] transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page" className="text-[var(--white)]">
              {breadcrumbLabel}
            </span>
          </nav>
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-[var(--white)] font-semibold mb-5 drop-shadow-[0_2px_8px_rgba(18,54,74,0.85)]">
            {eyebrow}
          </p>
        </HeroSequence>

        <HeroSequence delay={0.18}>
          <h1 className="font-semibold text-[var(--white)] leading-[1.12] max-w-3xl mx-auto drop-shadow-[0_3px_14px_rgba(18,54,74,0.85)]">
            {title}
          </h1>
        </HeroSequence>

        <HeroSequence delay={0.3}>
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-[var(--white)] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(18,54,74,0.9)]">
            {description}
          </p>
        </HeroSequence>

        {ctaHref && ctaLabel && (
          <HeroSequence delay={0.38}>
            <div className="mt-8 flex justify-center">
              <Link href={ctaHref} className="btn-primary">
                {ctaLabel}
              </Link>
            </div>
          </HeroSequence>
        )}
      </div>
    </section>
  );
}
