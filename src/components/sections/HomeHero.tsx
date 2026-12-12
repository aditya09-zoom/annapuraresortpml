"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FaChevronDown, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HERO_SLIDES } from "@/data/resort";
import { HeroSequence } from "@/components/common/MotionPrimitives";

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

  const goToSlide = useCallback(
    (index: number) => {
      setActiveSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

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

  const formattedCounter = `${String(activeSlide + 1).padStart(2, "0")} / ${String(
    totalSlides
  ).padStart(2, "0")}`;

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
      className="relative min-h-[92svh] lg:min-h-[100svh] flex flex-col justify-center items-center pt-20 pb-20 overflow-hidden bg-[var(--navy)] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--coral)]"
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
        className="hidden md:flex absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-[rgba(245,235,221,0.4)] bg-[rgba(18,54,74,0.5)] text-[var(--white)] items-center justify-center hover:bg-[var(--teal)] hover:border-[var(--teal)] transition-colors duration-300 cursor-pointer"
      >
        <FaChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next hero slide"
        className="hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-[rgba(245,235,221,0.4)] bg-[rgba(18,54,74,0.5)] text-[var(--white)] items-center justify-center hover:bg-[var(--teal)] hover:border-[var(--teal)] transition-colors duration-300 cursor-pointer"
      >
        <FaChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Centered Editorial Hero Content (Directly over hero photography, no dark card box) */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-12 text-center">
        <HeroSequence delay={0.05}>
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-[var(--white)] font-semibold mb-5 drop-shadow-[0_2px_8px_rgba(18,54,74,0.85)]">
            WELCOME TO ANNAPURNA RESORT
          </p>
        </HeroSequence>

        <HeroSequence delay={0.18}>
          <h1 className="font-semibold text-[var(--white)] leading-[1.12] max-w-3xl mx-auto drop-shadow-[0_3px_14px_rgba(18,54,74,0.85)]">
            A Relaxing Escape &amp;{" "}
            <span className="italic font-medium text-[var(--sand)] block sm:inline">
              Comfortable Stay
            </span>
          </h1>
        </HeroSequence>

        <HeroSequence delay={0.3}>
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-[var(--white)] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(18,54,74,0.9)]">
            Experience warm hospitality, comfortable accommodation and memorable moments at Annapurna Resort by PML.
          </p>
        </HeroSequence>
      </div>

      {/* Bottom Controls: Counter + Animated Pagination Progress + Mobile Arrows + Scroll */}
      <div className="absolute bottom-5 sm:bottom-7 inset-x-0 z-20 max-w-7xl mx-auto px-4 sm:px-8 sm:pr-40 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Slide Counter + Mobile Prev/Next */}
        <div className="flex items-center gap-4">
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous hero slide"
              className="w-10 h-10 rounded-full border border-[rgba(245,235,221,0.4)] bg-[rgba(18,54,74,0.75)] text-[var(--white)] flex items-center justify-center hover:bg-[var(--teal)] transition-colors cursor-pointer"
            >
              <FaChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next hero slide"
              className="w-10 h-10 rounded-full border border-[rgba(245,235,221,0.4)] bg-[rgba(18,54,74,0.75)] text-[var(--white)] flex items-center justify-center hover:bg-[var(--teal)] transition-colors cursor-pointer"
            >
              <FaChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <span
            aria-live="polite"
            className="px-3 py-1 rounded-full bg-[rgba(18,54,74,0.75)] text-xs sm:text-sm font-semibold tracking-[0.2em] text-[var(--sand)] tabular-nums"
          >
            {formattedCounter}
          </span>
        </div>

        {/* Pagination Dots with Active Progress Bar */}
        <div
          role="tablist"
          aria-label="Select hero slide"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[rgba(18,54,74,0.75)]"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                onClick={() => goToSlide(idx)}
                className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-10 bg-[rgba(245,235,221,0.3)]"
                    : "w-2.5 bg-[rgba(245,235,221,0.45)] hover:bg-[var(--sand)]"
                }`}
              >
                {isActive && (
                  <span
                    key={`progress-${activeSlide}`}
                    className={`block h-full w-full bg-[var(--coral)] ${
                      prefersReduced
                        ? ""
                        : `hero-dot-progress ${isPaused ? "hero-dot-paused" : ""}`
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <a
          href="#welcome"
          aria-label="Scroll to welcome introduction"
          className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(18,54,74,0.75)] text-xs uppercase tracking-[0.22em] text-[var(--sand)] hover:text-[var(--white)] transition-colors"
        >
          <span>Scroll</span>
          {prefersReduced ? (
            <FaChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <FaChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          )}
        </a>
      </div>
    </section>
  );
}
