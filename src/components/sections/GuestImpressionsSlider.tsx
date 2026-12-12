"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaQuoteRight,
  FaStar,
} from "react-icons/fa";
import { GUEST_IMPRESSIONS, RESORT_INFO } from "@/data/resort";
import { SectionHeading } from "@/components/ui/SectionHeading";

const AUTO_ADVANCE_MS = 5500;

export function GuestImpressionsSlider({ bgWhite = false }: { bgWhite?: boolean }) {
  const prefersReduced = useReducedMotion();
  const [slidesPerView, setSlidesPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const totalItems = GUEST_IMPRESSIONS.length;
  const maxIndex = Math.max(0, totalItems - slidesPerView);

  useEffect(() => {
    const updateSlidesPerView = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };
    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView, { passive: true });
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        setIsPaused(true);
      } else {
        setIsPaused(false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (prefersReduced || isPaused || maxIndex === 0) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, maxIndex, prefersReduced]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0]?.clientX ?? null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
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

  const totalStops = maxIndex + 1;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Verified Guest Impressions Slider"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`py-16 sm:py-24 border-t border-[var(--sand-border)] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--coral)] ${
        bgWhite ? "bg-[var(--white)]" : "bg-[var(--sand)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Verified Guest Impressions"
          title="Experiences Worth Remembering"
          subtitle="Themes summarised from publicly listed ratings (3.7–3.9 / 5) across travel platforms. Read live individual guest reviews directly on Google Maps."
        />

        {/* Slider Viewport */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="overflow-hidden -mx-3 px-3 py-4"
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translate3d(-${(currentIndex * 100) / totalItems}%, 0, 0)`,
              width: `${(totalItems * 100) / slidesPerView}%`,
            }}
          >
            {GUEST_IMPRESSIONS.map((item) => (
              <div
                key={item.title}
                style={{ width: `${100 / totalItems}%` }}
                className="px-3 shrink-0"
              >
                <article className="resort-card p-7 h-full flex flex-col justify-between group">
                  <div>
                    {/* Top Row: Stars + Category Pill + Quote Accent */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="px-2.5 py-1 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                        {item.tag}
                      </span>
                      <FaQuoteRight
                        className="w-5 h-5 text-[var(--sand-border)] group-hover:text-[var(--teal)] transition-colors duration-300"
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className="flex items-center gap-1 text-[var(--coral)] mb-3"
                      aria-hidden="true"
                    >
                      <FaStar className="w-4 h-4" />
                      <FaStar className="w-4 h-4" />
                      <FaStar className="w-4 h-4" />
                      <FaStar className="w-4 h-4" />
                    </div>

                    <h3 className="font-semibold text-[var(--navy)]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Verified Summary Footer */}
                  <div className="mt-6 pt-4 border-t border-[var(--sand-border)] flex items-center gap-2 text-xs text-[var(--slate)]">
                    <FaCheckCircle
                      className="w-3.5 h-3.5 text-[var(--teal)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Public Travel Platform Summary</span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls: Arrows + Dots + Counter */}
        <div className="mt-6 flex items-center justify-between gap-4 max-w-md mx-auto">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous guest impression"
            className="w-11 h-11 rounded-full bg-[var(--white)] border border-[var(--sand-border)] text-[var(--navy)] flex items-center justify-center shadow-xs hover:bg-[var(--teal)] hover:text-[var(--white)] hover:border-[var(--teal)] transition-colors duration-300 cursor-pointer shrink-0"
          >
            <FaChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Select guest impression slide"
            className="flex items-center gap-2"
          >
            {Array.from({ length: totalStops }).map((_, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1} of ${totalStops}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-8 bg-[var(--teal)]"
                      : "w-2.5 bg-[var(--sand-border)] hover:bg-[var(--navy)]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next guest impression"
            className="w-11 h-11 rounded-full bg-[var(--white)] border border-[var(--sand-border)] text-[var(--navy)] flex items-center justify-center shadow-xs hover:bg-[var(--teal)] hover:text-[var(--white)] hover:border-[var(--teal)] transition-colors duration-300 cursor-pointer shrink-0"
          >
            <FaChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Centered Google Reviews CTA */}
        <div className="mt-10 text-center">
          <a
            href={RESORT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-teal"
          >
            View Guest Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
