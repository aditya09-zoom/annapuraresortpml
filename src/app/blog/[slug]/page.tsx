import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blog";
import { RESORT_INFO } from "@/data/resort";
import { JsonLd } from "@/components/common/JsonLd";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildArticleSchema, buildBreadcrumbSchema } from "@/lib/seo/schema";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested Puri travel guide could not be found.",
      path: "/blog",
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.featuredImage,
    imageAlt: post.featuredImageAlt,
    type: "article",
    publishedTime: post.publishedAt,
    keywords: [post.category, "Annapurna Resort by PML", "Puri Odisha", "Golden Beach"],
  });
}

export default async function BlogDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = buildArticleSchema(post);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const relatedPosts = [
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 2);

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      <article className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[var(--white)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:underline">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--slate)]">{post.category}</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
            {post.category} &bull; {post.readTime}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[var(--navy)] mt-3">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-[var(--slate)]">
            Published on <time dateTime={post.publishedAt}>{post.publishedAt}</time> by {RESORT_INFO.name}
          </p>

          <div className="relative aspect-[16/9] rounded-[14px] overflow-hidden border border-[var(--sand-border)] my-10">
            <Image
              src={post.featuredImage}
              alt={post.featuredImageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          <p className="text-lg text-[var(--navy)] leading-relaxed font-medium mb-8">
            {post.excerpt}
          </p>

          <div className="space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--navy)] mb-3">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
                  {section.paragraphs}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-[18px] bg-[var(--sand)] border border-[var(--sand-border)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
              Stay at Annapurna Resort by PML
            </p>
            <p className="mt-2 text-sm sm:text-base text-[var(--slate)] leading-relaxed">
              Explore our{" "}
              <Link href="/room-prices" className="text-[var(--teal)] font-semibold hover:underline">
                AC &amp; Non-AC room prices
              </Link>
              , view{" "}
              <Link href="/about" className="text-[var(--teal)] font-semibold hover:underline">
                Baliapanda resort amenities
              </Link>
              , discover{" "}
              <Link href="/things-to-do-in-puri" className="text-[var(--teal)] font-semibold hover:underline">
                things to do in Puri
              </Link>
              , browse our{" "}
              <Link href="/gallery" className="text-[var(--teal)] font-semibold hover:underline">
                coastal &amp; AC room photo gallery
              </Link>
              , or{" "}
              <Link href="/contact" className="text-[var(--teal)] font-semibold hover:underline">
                send a stay enquiry
              </Link>{" "}
              to confirm availability near Puri Golden Beach.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--sand-border)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            <Link href="/blog" className="btn-secondary-teal w-full sm:w-auto">
              &larr; Back to All Articles
            </Link>
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Plan Your Puri Stay
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-[var(--sand)] border-t border-[var(--sand-border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-[var(--navy)] text-center mb-10">
            More Puri Travel Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((rel) => (
              <div
                key={rel.slug}
                className="resort-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                    {rel.category}
                  </p>
                  <h3 className="text-2xl font-semibold text-[var(--navy)] mt-2">
                    <Link href={`/blog/${rel.slug}`} className="hover:text-[var(--teal)]">
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--slate)]">{rel.excerpt}</p>
                </div>
                <div className="mt-4">
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="text-sm font-semibold text-[var(--teal)] hover:underline"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/blog" bgSand={false} />

      <FinalCtaSection
        showContent
        imageSrc={post.ctaImage}
        imageAlt={post.ctaImageAlt}
        eyebrow="Annapurna Resort by PML"
        title="Plan Your Relaxing Stay in Puri"
        description="Experience warm hospitality just a 2–3 minute walk from Puri Sea Beach and minutes from Shree Jagannath Temple."
        ctaLabel="Book Your Stay"
      />
    </>
  );
}
