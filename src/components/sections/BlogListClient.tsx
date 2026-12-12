"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog";

export function BlogListClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof BLOG_CATEGORIES)[number]>("All");

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Featured Article */}
      <div className="mb-16 resort-panel !bg-[var(--sand)] grid grid-cols-1 lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
          <Image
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

      {/* Category Filter */}
      <div
        role="group"
        aria-label="Filter articles by category"
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10"
      >
        {BLOG_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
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

      {/* Article Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="resort-card flex flex-col group"
          >
            <Link href={`/blog/${post.slug}`} className="block relative aspect-[4/3] overflow-hidden">
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--teal)]">
                  {post.category}
                </p>
                <h3 className="text-2xl font-semibold text-[var(--navy)] mt-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[var(--teal)] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm text-[var(--slate)] leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[var(--sand-border)] flex items-center justify-between text-xs text-[var(--slate)]">
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-semibold text-[var(--teal)] hover:underline"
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
