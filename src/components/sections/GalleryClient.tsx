"use client";

import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/resort";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export function GalleryClient() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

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
    setSelectedIndex((selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const showNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
  };

  const activeItem: GalleryItem | null =
    selectedIndex !== null && GALLERY_ITEMS[selectedIndex]
      ? GALLERY_ITEMS[selectedIndex]
      : null;

  return (
    <>
      {/* Editorial Grid (2 cols mobile, 3 cols tablet/desktop) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
        {GALLERY_ITEMS.map((item, idx) => (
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
                <OptimizedImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  quality={75}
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
            <div className="flex items-center justify-between px-5 py-4 border-b border-[rgba(228,241,242,0.2)]">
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
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 rounded text-[var(--white)] hover:bg-[rgba(250,245,236,0.12)] cursor-pointer"
              >
                <FaTimes className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-[var(--navy)]">
              <OptimizedImage
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                loading="eager"
                quality={90}
                sizes="92vw"
                skeletonClassName="!bg-[rgba(250,245,236,0.08)]"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 border-t border-[rgba(228,241,242,0.2)]">
              <p className="text-sm text-[var(--sand)]">{activeItem.caption}</p>
              {GALLERY_ITEMS.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="p-2.5 rounded-full border border-[var(--sand-border)] text-[var(--white)] hover:bg-[rgba(250,245,236,0.12)] cursor-pointer"
                  >
                    <FaChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="p-2.5 rounded-full border border-[var(--sand-border)] text-[var(--white)] hover:bg-[rgba(250,245,236,0.12)] cursor-pointer"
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
