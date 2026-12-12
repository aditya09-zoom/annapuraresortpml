import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import type { BlogPost } from "@/data/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export function RelatedArticles({
  articles,
  eyebrow = "Puri Travel Journal",
  title = "Related Puri Travel Guides",
  bgSand = false,
}: {
  articles: readonly BlogPost[];
  eyebrow?: string;
  title?: string;
  bgSand?: boolean;
}) {
  if (!articles.length) return null;

  return (
    <section
      className={`py-14 sm:py-20 border-t border-[var(--sand-border)] ${
        bgSand ? "bg-[var(--sand)]" : "bg-[var(--white)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {articles.map((post) => (
            <StaggerItem key={post.slug} className="h-full">
              <article className="resort-card p-6 h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--sand)] border border-[var(--sand-border)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--teal)]">
                      {post.category}
                    </span>
                    <span className="text-xs text-[var(--slate)]">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--navy)]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[var(--teal)] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] group-hover:text-[var(--teal)] transition-colors"
                >
                  <span>Read Guide</span>
                  <FaArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
