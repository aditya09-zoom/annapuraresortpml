import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { getRelatedPages } from "@/data/seo/internalLinkMap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

interface RelatedPagesProps {
  currentPath: string;
  bgSand?: boolean;
}

export function RelatedPages({ currentPath, bgSand = false }: RelatedPagesProps) {
  const pages = getRelatedPages(currentPath);

  return (
    <section
      aria-label="Explore More Resort Pages"
      className={`py-16 sm:py-20 ${
        bgSand
          ? "bg-[var(--sand)] border-t border-[var(--sand-border)]"
          : "bg-[var(--white)] border-t border-[var(--sand-border)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Continue Exploring"
          title="Explore Annapurna Resort by PML"
          subtitle="Navigate to our accommodation overview, photo gallery, Puri travel guides, or direct reservations."
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pages.map((page) => (
            <StaggerItem key={page.href} className="h-full">
              <Link
                href={page.href}
                className="resort-card p-7 h-full flex flex-col justify-between group"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">
                    {page.eyebrow}
                  </span>
                  <h3 className="font-semibold text-[var(--navy)] mt-3">
                    {page.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                    {page.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] group-hover:text-[var(--teal)] transition-colors">
                  <span>{page.ctaLabel}</span>
                  <FaArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
