"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/resort";

const CATEGORIES = ["All", "Exterior", "Interiors", "Property", "Surroundings"] as const;

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (idx: number) => {
    setSelectedIndex(idx);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setSelectedIndex(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setSelectedIndex(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) {
      closeLightbox();
    }
  };

  const showPrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const showNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
  };

  const activeItem: GalleryItem | null =
    selectedIndex !== null && filteredItems[selectedIndex]
      ? filteredItems[selectedIndex]
      : null;

  return (
    <>
      {/* Category Filters */}
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10"
      >
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isSelected}
              className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[6px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[var(--navy)] text-[var(--white)]"
                  : "bg-[var(--sand)] text-[var(--navy)] border border-[var(--sand-border)] hover:border-[var(--teal)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Grid (2 cols mobile, 3 cols tablet/desktop) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="resort-card overflow-hidden flex flex-col group"
          >
            <button
              type="button"
              onClick={() => openLightbox(idx)}
              aria-label={`View larger photograph: ${item.title}`}
              className="block w-full text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--sand)]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>
            <figcaption className="p-3.5 sm:p-6 flex-1 flex flex-col">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[var(--teal)]">
                {item.category}
              </p>
              <h3 className="text-base sm:text-xl lg:text-2xl font-semibold text-[var(--navy)] mt-1">
                {item.title}
              </h3>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-2 sm:line-clamp-none">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        closedby="any"
        onClick={handleBackdropClick}
        className="m-auto w-[92vw] max-w-4xl bg-[var(--navy)] text-[var(--white)] rounded-[14px] border border-[var(--sand-border)] p-0 shadow-2xl"
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[rgba(229,214,192,0.2)]">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--sand)]">
                  {activeItem.category}
                </p>
                <h2 id="lightbox-title" className="text-xl sm:text-2xl font-semibold text-[var(--white)]">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close photo lightbox"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 rounded text-[var(--white)] hover:bg-[rgba(255,253,249,0.12)] cursor-pointer"
              >
                <FaTimes className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-[var(--navy)]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="92vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 border-t border-[rgba(229,214,192,0.2)]">
              <p className="text-sm text-[var(--sand)]">{activeItem.caption}</p>
              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="p-2.5 rounded border border-[var(--sand-border)] text-[var(--white)] hover:bg-[rgba(255,253,249,0.12)] cursor-pointer"
                  >
                    <FaChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="p-2.5 rounded border border-[var(--sand-border)] text-[var(--white)] hover:bg-[rgba(255,253,249,0.12)] cursor-pointer"
                  >
                    <FaChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
