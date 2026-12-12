import type { Metadata } from "next";
import { RESORT_INFO } from "@/data/resort";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: readonly string[];
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero/annapurna-hero-1.webp",
  imageAlt = `${RESORT_INFO.name} in Baliapanda, Puri, Odisha`,
  keywords,
  type = "website",
  publishedTime,
  noIndex = false,
}: BuildPageMetadataInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path;
  const fullUrl = path === "/" ? RESORT_INFO.domain : `${RESORT_INFO.domain}${path}`;
  const fullImageUrl = image.startsWith("http")
    ? image
    : `${RESORT_INFO.domain}${image}`;
  const hasBrandName =
    title.includes(RESORT_INFO.name) || title.includes(RESORT_INFO.shortName);

  return {
    title: hasBrandName ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      locale: "en_IN",
      url: fullUrl,
      siteName: RESORT_INFO.name,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: fullImageUrl,
          width: 1344,
          height: 756,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
