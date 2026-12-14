"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HERO_SLIDES } from "@/data/resort";
import { HeroSequence } from "@/components/common/MotionPrimitives";
import { BookingTriggerButton } from "@/components/common/BookingTriggerButton";

const SLIDE_DURATION_MS = 8000;

export function HomeHero() {
  const prefersReduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const isPaused = isHovered || isTabHidden;

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Pause automatic rotation when the browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Auto-advance timer (resets cleanly on manual navigation or pause)
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeSlide, isPaused, prefersReduced, totalSlides]);

  // Subtle vertical parallax on desktop (>= 768px) only, disabled for reduced motion
  useEffect(() => {
    if (prefersReduced) {
      setParallaxY(0);
      return;
    }

    let rafId: number | null = null;
    const updateParallax = () => {
      if (window.innerWidth < 768) {
        setParallaxY(0);
        return;
      }
      const nextY = Math.min(window.scrollY * 0.14, 68);
      setParallaxY(nextY);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateParallax();
        rafId = null;
      });
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateParallax, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateParallax);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0]?.clientX ?? null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    touchEndX.current = e.targetTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) >= 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Annapurna Resort by PML Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[92svh] lg:min-h-[100svh] flex flex-col justify-center items-center md:pt-20 md:pb-20 overflow-hidden bg-[var(--navy)] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--coral)]"
    >
      {/* Background Slides with Parallax & Active 8s Zoom */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={
          prefersReduced || parallaxY === 0
            ? undefined
            : { transform: `translate3d(0, ${parallaxY}px, 0)` }
        }
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          const imgLoading = idx === 0 ? undefined : isActive ? "eager" : "lazy";

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${totalSlides}: ${slide.label}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Desktop Landscape Slide */}
              <div
                key={`desktop-${slide.id}-${isActive ? "active" : "idle"}`}
                className={`hidden md:block absolute inset-0 ${
                  isActive && !prefersReduced ? "hero-slide-zoom" : ""
                }`}
              >
                <Image
                  src={slide.desktopSrc}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  loading={imgLoading}
                  quality={90}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>

              {/* Mobile Portrait Slide */}
              <div
                key={`mobile-${slide.id}-${isActive ? "active" : "idle"}`}
                className={`block md:hidden absolute inset-0 ${
                  isActive && !prefersReduced ? "hero-slide-zoom" : ""
                }`}
              >
                <Image
                  src={slide.mobileSrc}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  loading={imgLoading}
                  quality={90}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Edge Previous / Next Navigation Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous hero slide"
        className="hidden md:flex absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-[rgba(228,241,242,0.45)] bg-[rgba(15,76,92,0.55)] text-white items-center justify-center hover:bg-[var(--coral)] hover:border-[var(--coral)] hover:text-[#1F2933] transition-colors duration-300 cursor-pointer"
      >
        <FaChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next hero slide"
        className="hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-[rgba(228,241,242,0.45)] bg-[rgba(15,76,92,0.55)] text-white items-center justify-center hover:bg-[var(--coral)] hover:border-[var(--coral)] hover:text-[#1F2933] transition-colors duration-300 cursor-pointer"
      >
        <FaChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Centered Editorial Hero Content (Hidden visually on mobile so image displays clearly) */}
      <div className="sr-only md:not-sr-only w-full">
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-12 text-center">
          <HeroSequence delay={0.05}>
            <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-white font-semibold mb-5 drop-shadow-[0_2px_8px_rgba(15,76,92,0.9)]">
              WELCOME TO ANNAPURNA RESORT
            </p>
          </HeroSequence>

          <HeroSequence delay={0.18}>
            <h1 className="font-semibold text-white leading-[1.12] max-w-3xl mx-auto drop-shadow-[0_3px_14px_rgba(15,76,92,0.9)]">
              A Relaxing Escape &amp;{" "}
              <span className="italic font-medium text-[var(--sand)] block sm:inline">
                Comfortable Stay
              </span>
            </h1>
          </HeroSequence>

          <HeroSequence delay={0.3}>
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-white max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(15,76,92,0.95)]">
              Experience warm hospitality, comfortable accommodation and memorable moments at Annapurna Resort by PML.
            </p>
          </HeroSequence>

          <HeroSequence delay={0.38}>
            <div className="mt-8 flex justify-center">
              <BookingTriggerButton placement="home_hero" className="btn-primary">
                Book Your Stay
              </BookingTriggerButton>
            </div>
          </HeroSequence>
        </div>
      </div>
    </section>
  );
}
