import type { MetadataRoute } from "next";
import { RESORT_INFO, STAY_COMFORTS } from "@/data/resort";
import {
  ROOM_GALLERY_CATEGORIES,
  ROOM_PRICE_CATEGORIES,
  ROOM_PRICE_HERO_IMAGE,
} from "@/data/roomPrices";
import { BLOG_POSTS } from "@/data/blog";

const STATIC_SITE_UPDATED_AT = new Date("2026-12-14");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = RESORT_INFO.domain;

  const staticImages: Record<string, string[]> = {
    "": [
      `${baseUrl}/images/hero/anupurna-facade-desktop.webp`,
      `${baseUrl}/images/hero/annapurna-hero-2.webp`,
      `${baseUrl}/images/hero/annapurna-hero-3.webp`,
      `${baseUrl}/images/cta/home-cta.webp`,
      `${baseUrl}/images/resort/rooms/9767a278-ce9c-4593-a12b-9700b48818e1.webp`,
      `${baseUrl}/images/resort/rooms/resort-room-01.webp`,
      `${baseUrl}/images/resort/surroundings/resort-beach-view-01.webp`,
      ...STAY_COMFORTS.map((comfort) => `${baseUrl}${comfort.image}`),
    ],
    "/room-prices": [
      `${baseUrl}${ROOM_PRICE_HERO_IMAGE.src}`,
      `${baseUrl}/images/cta/room-prices-cta.webp`,
      ...ROOM_PRICE_CATEGORIES.map((room) => `${baseUrl}${room.image}`),
      ...ROOM_GALLERY_CATEGORIES.flatMap((cat) =>
        cat.images.map((img) => `${baseUrl}${img.src}`)
      ),
    ],
    "/things-to-do-in-puri": [
      `${baseUrl}/images/puri-tourism/puri-hero-desktop.webp`,
      `${baseUrl}/images/cta/things-to-do-cta.webp`,
      `${baseUrl}/images/puri-tourism/golden-beach.webp`,
      `${baseUrl}/images/puri-tourism/jagannath-temple.webp`,
      `${baseUrl}/images/puri-tourism/puri-lighthouse.webp`,
    ],
    "/about": [
      `${baseUrl}/images/about/about-hero.webp`,
      `${baseUrl}/images/cta/about-cta.webp`,
      `${baseUrl}/images/resort/exterior/resort-exterior-01.webp`,
      `${baseUrl}/images/resort/rooms/resort-room-01.webp`,
    ],
    "/gallery": [
      `${baseUrl}/images/gallery/gallery-hero-desktop.webp`,
      `${baseUrl}/images/cta/gallery-cta.webp`,
      `${baseUrl}/images/resort/exterior/resort-exterior-01.webp`,
      `${baseUrl}/images/resort/rooms/resort-room-01.webp`,
      `${baseUrl}/images/resort/surroundings/resort-beach-view-01.webp`,
    ],
    "/blog": [
      `${baseUrl}/images/hero/annapurna-hero-3.webp`,
      `${baseUrl}/images/cta/blog-cta.webp`,
      `${baseUrl}/images/direct-booking-banner.webp`,
    ],
    "/contact": [
      `${baseUrl}/images/hero/contact-hero-hd.jpg`,
      `${baseUrl}/images/cta/contact-cta.webp`,
    ],
    "/stay-near-puri-beach": [
      `${baseUrl}/images/puri-tourism/golden-beach.webp`,
      `${baseUrl}/images/puri-tourism/puri-lighthouse.webp`,
      `${baseUrl}/images/puri-tourism/jagannath-temple.webp`,
      `${baseUrl}/images/resort-cta.webp`,
    ],
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/room-prices",
    "/stay-near-puri-beach",
    "/things-to-do-in-puri",
    "/about",
    "/gallery",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: STATIC_SITE_UPDATED_AT,
    changeFrequency: route === "" || route === "/things-to-do-in-puri" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/things-to-do-in-puri" ? 0.9 : 0.8,
    images: staticImages[route],
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [`${baseUrl}${post.featuredImage}`, `${baseUrl}${post.ctaImage}`],
  }));

  return [...staticRoutes, ...blogRoutes];
}
