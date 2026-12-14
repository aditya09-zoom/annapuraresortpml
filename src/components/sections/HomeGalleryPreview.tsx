"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight, FaExpandAlt, FaTimes } from "react-icons/fa";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/resort";
import { StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export function HomeGalleryPreview() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const previewItems = GALLERY_ITEMS.slice(0, 6);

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
          prev === null ? null : (prev - 1 + previewItems.length) % previewItems.length
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % previewItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, previewItems.length]);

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
    setSelectedIndex((selectedIndex - 1 + previewItems.length) % previewItems.length);
  };

  const showNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % previewItems.length);
  };

  const activeItem: GalleryItem | null =
    selectedIndex !== null && previewItems[selectedIndex]
      ? previewItems[selectedIndex]
      : null;

  return (
    <section className="py-16 sm:py-24 bg-[var(--white)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Journey"
          title="A Glimpse of Annapurna Resort"
          subtitle="Explore our exterior courtyard, comfortable guest rooms, landscaped pathways, and the Golden Beach shoreline."
        />

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {previewItems.map((item, idx) => (
            <StaggerItem key={item.id} className="h-full">
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`Open full view: ${item.title}`}
                className="resort-card flex flex-col w-full h-full text-left overflow-hidden group cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--sand)]">
                  <OptimizedImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    quality={75}
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-[6px] bg-[rgba(15,76,92,0.84)] text-white flex items-center justify-center opacity-85 group-hover:bg-[var(--coral)] group-hover:text-[#1F2933] group-hover:opacity-100 transition-colors"
                  >
                    <FaExpandAlt className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>
                <div className="p-3.5 sm:p-5 flex-1 flex flex-col">
                  <span className="self-start inline-block px-2 py-0.5 sm:px-2.5 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[var(--teal)]">
                    {item.category}
                  </span>
                  <h3 className="text-base sm:text-xl font-semibold text-[var(--navy)] mt-2">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {item.caption}
                  </p>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Link href="/gallery" className="btn-primary">
            View All Photos
          </Link>
        </div>
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="home-lightbox-title"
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
                <h2 id="home-lightbox-title" className="text-xl sm:text-2xl font-semibold text-[var(--white)]">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close photo lightbox"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 rounded-[6px] text-[var(--white)] hover:bg-[rgba(250,245,236,0.12)] cursor-pointer"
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

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-t border-[rgba(228,241,242,0.2)]">
              <p className="text-sm text-[var(--sand)]">{activeItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="p-2.5 rounded-[6px] border border-[var(--sand-border)] text-[var(--white)] hover:bg-[var(--teal)] hover:border-[var(--teal)] transition-colors cursor-pointer"
                >
                  <FaChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="p-2.5 rounded-[6px] border border-[var(--sand-border)] text-[var(--white)] hover:bg-[var(--teal)] hover:border-[var(--teal)] transition-colors cursor-pointer"
                >
                  <FaChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  href="/gallery"
                  onClick={closeLightbox}
                  className="ml-2 text-xs font-semibold uppercase tracking-wider text-[var(--sand)] hover:text-[var(--white)] underline underline-offset-4"
                >
                  Full Gallery
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
