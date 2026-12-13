import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import {
  getRelatedPages,
  getRemainingSiloPages,
  RECOMMENDED_TOPIC_LINKS,
} from "@/data/seo/internalLinkMap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

interface RelatedPagesProps {
  currentPath: string;
  bgSand?: boolean;
}

export function RelatedPages({ currentPath, bgSand = false }: RelatedPagesProps) {
  const pages = getRelatedPages(currentPath);
  const additionalPages = getRemainingSiloPages(currentPath);
  const topicLinks = RECOMMENDED_TOPIC_LINKS.filter(
    (link) => link.href.split("#")[0] !== currentPath
  );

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

        {(additionalPages.length > 0 || topicLinks.length > 0) && (
          <nav
            aria-label="Recommended pages and local guides"
            className="mt-8 pt-6 border-t border-[var(--sand-border)] flex flex-wrap items-center justify-center gap-2.5"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)] mr-1">
              Recommended:
            </span>
            {additionalPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="px-3 py-1.5 rounded-full bg-[var(--white)] border border-[var(--sand-border)] text-xs font-medium text-[var(--navy)] hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors"
              >
                {page.ctaLabel}
              </Link>
            ))}
            {topicLinks.map((topic) => (
              <Link
                key={topic.href}
                href={topic.href}
                className="px-3 py-1.5 rounded-full bg-[var(--sand)]/70 border border-[var(--sand-border)] text-xs font-medium text-[var(--slate)] hover:border-[var(--teal)] hover:text-[var(--navy)] transition-colors"
              >
                {topic.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
