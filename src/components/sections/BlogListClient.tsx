import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export function BlogListClient() {
  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  return (
    <>
      {/* Featured Article */}
      <div className="mb-10 sm:mb-14 resort-panel !bg-[var(--sand)] grid grid-cols-1 lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
          <OptimizedImage
            src={featuredPost.featuredImage}
            alt={featuredPost.featuredImageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">
            Featured Guide &bull; {featuredPost.category}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[var(--navy)] mt-3">
            {featuredPost.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-[var(--slate)] text-sm sm:text-base leading-relaxed">
            {featuredPost.excerpt}
          </p>
          <div className="mt-5 sm:mt-6 flex items-center gap-4 text-xs text-[var(--slate)]">
            <time dateTime={featuredPost.publishedAt}>{featuredPost.publishedAt}</time>
            <span>&bull;</span>
            <span>{featuredPost.readTime}</span>
          </div>
          <div className="mt-6 sm:mt-7">
            <Link href={`/blog/${featuredPost.slug}`} className="btn-primary w-full sm:w-auto">
              Read Featured Guide
            </Link>
          </div>
        </div>
      </div>

      {/* Article Cards (2-Column Grid on Mobile/Tablet, 3-Column Grid on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="resort-card overflow-hidden flex flex-col group"
          >
            <Link href={`/blog/${post.slug}`} className="block relative aspect-[4/3] overflow-hidden">
              <OptimizedImage
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[var(--teal)] line-clamp-1">
                  {post.category}
                </p>
                <h3 className="text-base sm:text-xl lg:text-2xl font-semibold text-[var(--navy)] mt-1.5 sm:mt-2 leading-snug line-clamp-2 sm:line-clamp-none">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[var(--teal)] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-2 sm:line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-[var(--sand-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 text-[11px] sm:text-xs text-[var(--slate)]">
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-semibold text-[var(--teal)] hover:underline whitespace-nowrap"
                >
                  Read Article &rarr;
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
