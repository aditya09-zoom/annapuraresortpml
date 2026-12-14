import { GALLERY_ITEMS, RESORT_INFO } from "@/data/resort";
import { ROOM_PRICE_CATEGORIES } from "@/data/roomPrices";
import type { BlogPost } from "@/data/blog";
import type { FaqItem } from "@/components/ui/FaqAccordion";

export function buildResortSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Resort", "LodgingBusiness"],
    "@id": `${RESORT_INFO.domain}/#resort`,
    name: RESORT_INFO.name,
    alternateName: RESORT_INFO.shortName,
    description:
      "Coastal resort and accommodation in Baliapanda Housing Board Colony, Puri, Odisha—a 2 to 3-minute walk from Puri Sea Beach and ~2 km from Sri Jagannath Temple.",
    url: RESORT_INFO.domain,
    telephone: RESORT_INFO.phone.primaryRaw,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    areaServed: {
      "@type": "City",
      name: "Puri",
    },
    sameAs: [RESORT_INFO.googleMapsUrl],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: RESORT_INFO.phone.primaryRaw,
        contactType: "reservations",
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: RESORT_INFO.phone.secondaryRaw,
        contactType: "customer service",
        areaServed: "IN",
      },
    ],
    image: [
      `${RESORT_INFO.domain}/images/hero/anupurna-facade-desktop.webp`,
      `${RESORT_INFO.domain}/images/hero/room-prices-hero-hd.jpg`,
      `${RESORT_INFO.domain}/images/hero/contact-hero-hd.jpg`,
      `${RESORT_INFO.domain}/images/resort/exterior/resort-exterior-01.webp`,
      `${RESORT_INFO.domain}/images/resort/rooms/resort-room-01.webp`,
      `${RESORT_INFO.domain}/images/resort/surroundings/resort-beach-view-01.webp`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: RESORT_INFO.address.street,
      addressLocality: RESORT_INFO.address.city,
      addressRegion: RESORT_INFO.address.state,
      postalCode: RESORT_INFO.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESORT_INFO.coordinates.lat,
      longitude: RESORT_INFO.coordinates.lng,
    },
    hasMap: RESORT_INFO.googleMapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-Hour Front Desk", value: true },
      { "@type": "LocationFeatureSpecification", name: "Power Backup", value: true },
      { "@type": "LocationFeatureSpecification", name: "In-Room Dining", value: true },
      { "@type": "LocationFeatureSpecification", name: "CCTV Security", value: true },
      { "@type": "LocationFeatureSpecification", name: "Television", value: true },
      { "@type": "LocationFeatureSpecification", name: "Geyser", value: true },
      { "@type": "LocationFeatureSpecification", name: "Electric Kettle", value: true },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${RESORT_INFO.domain}/#website`,
    inLanguage: "en-IN",
    name: RESORT_INFO.name,
    alternateName: RESORT_INFO.shortName,
    url: RESORT_INFO.domain,
    publisher: {
      "@id": `${RESORT_INFO.domain}/#resort`,
    },
  };
}

export function buildWebPageSchema({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = path === "/" ? RESORT_INFO.domain : `${RESORT_INFO.domain}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    inLanguage: "en-IN",
    url,
    name,
    description,
    isPartOf: { "@id": `${RESORT_INFO.domain}/#website` },
    about: { "@id": `${RESORT_INFO.domain}/#resort` },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? RESORT_INFO.domain : `${RESORT_INFO.domain}${item.path}`,
    })),
  };
}

export function buildFaqSchema(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${RESORT_INFO.name} Photo Gallery`,
    url: `${RESORT_INFO.domain}/gallery`,
    associatedMedia: GALLERY_ITEMS.map((item) => ({
      "@type": "ImageObject",
      contentUrl: `${RESORT_INFO.domain}${item.src}`,
      name: item.title,
      caption: item.caption,
      description: item.alt,
    })),
  };
}

export function buildArticleSchema(post: BlogPost) {
  const url = `${RESORT_INFO.domain}/blog/${post.slug}`;
  const wordCount = post.sections
    .map((s) => `${s.heading} ${s.paragraphs}`)
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: {
      "@id": `${RESORT_INFO.domain}/#website`,
    },
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    articleSection: post.category,
    keywords: [post.category, "Annapurna Resort by PML", "Puri", "Odisha"],
    wordCount,
    image: `${RESORT_INFO.domain}${post.featuredImage}`,
    author: {
      "@type": "Organization",
      name: RESORT_INFO.name,
      url: RESORT_INFO.domain,
    },
    publisher: {
      "@type": "Organization",
      name: RESORT_INFO.name,
      url: RESORT_INFO.domain,
      logo: {
        "@type": "ImageObject",
        url: `${RESORT_INFO.domain}/apple-icon`,
        width: 180,
        height: 180,
      },
    },
  };
}

export function buildRoomOffersSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Room Categories & Indicative Tariffs at ${RESORT_INFO.name}`,
    url: `${RESORT_INFO.domain}/room-prices`,
    numberOfItems: ROOM_PRICE_CATEGORIES.length,
    itemListElement: ROOM_PRICE_CATEGORIES.map((room, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "HotelRoom",
        name: room.name,
        description: room.shortSummary,
        image: `${RESORT_INFO.domain}${room.image}`,
        url: `${RESORT_INFO.domain}/room-prices#${room.id}`,
        bed: {
          "@type": "BedDetails",
          typeOfBed: room.mattressConfig,
        },
        amenityFeature: room.verifiedFeatures.map((feature) => ({
          "@type": "LocationFeatureSpecification",
          name: feature,
          value: true,
        })),
        offers: {
          "@type": "Offer",
          price: room.indicativeRate,
          priceCurrency: "INR",
          description: `${room.rateBasis}. ${room.taxNote}`,
          url: `${RESORT_INFO.domain}/room-prices#${room.id}`,
        },
      },
    })),
  };
}

export function buildTouristDestinationGuideSchema(
  attractions: readonly {
    name: string;
    description: string;
    image?: string;
    locality: string;
  }[]
) {
  const url = `${RESORT_INFO.domain}/things-to-do-in-puri`;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Things to Do and Places to Visit in Puri, Odisha",
    url,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: attractions.length,
    itemListElement: attractions.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "TouristAttraction",
        name: item.name,
        description: item.description,
        ...(item.image ? { image: `${RESORT_INFO.domain}${item.image}` } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: item.locality,
          addressRegion: "Odisha",
          addressCountry: "IN",
        },
      },
    })),
  };
}
