import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

interface AboutGalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  title: string;
  spanClass: string;
}

const ABOUT_GALLERY_ITEMS: readonly AboutGalleryItem[] = [
  {
    id: "about-gallery-room",
    src: "/images/about/about-gallery-01.webp",
    alt: "Clean, sunlit double bedroom with crisp linens and teak furnishings styled after Annapurna Resort by PML",
    category: "Accommodation",
    title: "Restful Guest Bedrooms",
    spanClass: "lg:col-span-6 h-[180px] sm:h-[280px] lg:h-[320px]",
  },
  {
    id: "about-gallery-beach-walk",
    src: "/images/about/about-gallery-02.webp",
    alt: "Morning sandy path through coastal palms toward Puri Golden Beach near Baliapanda",
    category: "Surroundings",
    title: "2–3 Min Walk to Golden Beach",
    spanClass: "lg:col-span-3 h-[180px] sm:h-[280px] lg:h-[320px]",
  },
  {
    id: "about-gallery-exterior",
    src: "/images/gallery/resort-exterior.webp",
    alt: "Welcoming coastal entrance facade at Annapurna Resort by PML in Baliapanda",
    category: "Exterior",
    title: "Coastal Entrance & Facade",
    spanClass: "lg:col-span-3 h-[180px] sm:h-[280px] lg:h-[320px]",
  },
  {
    id: "about-gallery-interior",
    src: "/images/gallery/resort-interior.webp",
    alt: "Guest room interior with electric kettle tray and warm natural daylight",
    category: "In-Room",
    title: "Everyday Room Essentials",
    spanClass: "lg:col-span-4 h-[180px] sm:h-[260px] lg:h-[280px]",
  },
  {
    id: "about-gallery-shoreline",
    src: "/images/gallery/resort-surroundings.webp",
    alt: "Puri Golden Beach shoreline along the Bay of Bengal at sunrise",
    category: "Bay of Bengal",
    title: "Sunrise Along Golden Beach",
    spanClass: "lg:col-span-4 h-[180px] sm:h-[260px] lg:h-[280px]",
  },
  {
    id: "about-gallery-grounds",
    src: "/images/hero-resort-desktop.webp",
    alt: "Palm-lined driveway and coastal architecture in Baliapanda, Puri",
    category: "Property",
    title: "Quiet Baliapanda Setting",
    spanClass: "lg:col-span-4 h-[180px] sm:h-[260px] lg:h-[280px]",
  },
];

export function AboutGalleryGrid() {
  return (
    <section className="py-16 sm:py-24 bg-[var(--sand)] border-y border-[var(--sand-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery Preview"
          title="A Visual Glimpse of Your Puri Stay"
          subtitle="Explore our guest rooms, tranquil Baliapanda grounds, and the Bay of Bengal shoreline just steps from our gate."
        />

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-5">
          {ABOUT_GALLERY_ITEMS.map((item) => (
            <StaggerItem key={item.id} className={item.spanClass}>
              <Link
                href="/gallery"
                className="resort-card relative block w-full h-full overflow-hidden group"
                aria-label={`${item.title} — View in full photo gallery`}
              >
                <OptimizedImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[rgba(18,54,74,0.88)] via-[rgba(18,54,74,0.22)] to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex items-end justify-between gap-2 sm:gap-3">
                  <div>
                    <span className="inline-block px-2 py-0.5 sm:px-2.5 rounded-[4px] bg-[rgba(255,253,249,0.16)] backdrop-blur-xs border border-[rgba(245,235,221,0.3)] text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[var(--sand)]">
                      {item.category}
                    </span>
                    <h3 className="text-sm sm:text-xl font-semibold text-[var(--white)] mt-1 sm:mt-1.5 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[rgba(255,253,249,0.16)] border border-[rgba(245,235,221,0.35)] text-[var(--white)] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[var(--coral)] group-hover:border-[var(--coral)] group-hover:text-[var(--navy)] group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <FaArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Link href="/gallery" className="btn-primary group">
            <span>View Full Gallery</span>
            <FaArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
