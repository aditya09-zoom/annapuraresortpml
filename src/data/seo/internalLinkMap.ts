export interface RelatedPageLink {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
}

const ALL_SILO_PAGES: Record<string, RelatedPageLink> = {
  "/": {
    href: "/",
    eyebrow: "Resort Overview",
    title: "Annapurna Resort by PML Home",
    description:
      "Explore our coastal stay highlights, Golden Beach proximity, and verified guest impressions.",
    ctaLabel: "Visit Homepage",
  },
  "/things-to-do-in-puri": {
    href: "/things-to-do-in-puri",
    eyebrow: "Destination Guide",
    title: "Things to Do in Puri & Nearby Attractions",
    description:
      "Discover Puri Golden Beach, Shree Jagannath Temple, Puri Lighthouse, Swargadwar, Konark, and Chilika Lake.",
    ctaLabel: "Explore Things to Do in Puri",
  },
  "/about": {
    href: "/about",
    eyebrow: "Hospitality & Amenities",
    title: "About the Resort & Guest Essentials",
    description:
      "Learn about our 24-hour front desk, room comforts, CCTV security, and Baliapanda setting.",
    ctaLabel: "Explore About Us",
  },
  "/gallery": {
    href: "/gallery",
    eyebrow: "Visual Tour",
    title: "Resort & Beach Photo Gallery",
    description:
      "Inspect exterior, AC guest room, dining room, reception, and Golden Beach surroundings photographs.",
    ctaLabel: "View Photo Gallery",
  },
  "/room-prices": {
    href: "/room-prices",
    eyebrow: "Room Categories & Tariffs",
    title: "AC & Non-AC Room Prices in Puri",
    description:
      "Compare Standard Non-AC, Deluxe AC, and Deluxe AC with Mattress rooms and indicative reference tariffs.",
    ctaLabel: "Explore Room Prices",
  },
  "/blog": {
    href: "/blog",
    eyebrow: "Puri Travel Journal",
    title: "Travel Guides & Stay Planning",
    description:
      "Read practical local guides on Puri Sea Beach, Sri Jagannath Temple, and Baliapanda transit.",
    ctaLabel: "Read Travel Guides",
  },
  "/contact": {
    href: "/contact",
    eyebrow: "Direct Enquiries",
    title: "Contact, Map & Directions",
    description:
      "Call +91 90318 62064, send a WhatsApp stay enquiry, or open Google Maps directions.",
    ctaLabel: "Contact & Book",
  },
  "/stay-near-puri-beach": {
    href: "/stay-near-puri-beach",
    eyebrow: "Nearby Locations",
    title: "Stay Near Puri Beach & Landmarks",
    description:
      "Walking distance to Puri Sea Beach & Lighthouse, with quick access to Sri Jagannath Temple and Prachi Chowk.",
    ctaLabel: "View Nearby Guide",
  },
};

export interface RecommendedTopicLink {
  href: string;
  label: string;
}

export const RECOMMENDED_TOPIC_LINKS: readonly RecommendedTopicLink[] = [
  { href: "/stay-near-puri-beach", label: "Stay Near Puri Beach & Temple" },
  { href: "/room-prices#deluxe-double-ac", label: "Deluxe AC Rooms in Puri" },
  { href: "/room-prices#standard-double-non-ac", label: "Non-AC Rooms in Puri" },
  { href: "/room-prices#room-gallery", label: "Room Photos by Category" },
  { href: "/things-to-do-in-puri#places-near-resort", label: "Places Near Puri Golden Beach" },
  { href: "/blog/how-to-plan-a-relaxing-resort-stay-in-puri", label: "Plan a Relaxing Puri Stay" },
  { href: "/blog/places-to-explore-around-puri", label: "Places to Explore Around Puri" },
  { href: "/blog/sunrise-walks-and-evening-calm-at-puri-golden-beach", label: "Puri Golden Beach Sunrise Guide" },
];

export function getRelatedPages(currentPath: string): RelatedPageLink[] {
  const orderMap: Record<string, string[]> = {
    "/about": ["/room-prices", "/stay-near-puri-beach", "/contact"],
    "/room-prices": ["/stay-near-puri-beach", "/gallery", "/contact"],
    "/stay-near-puri-beach": ["/room-prices", "/things-to-do-in-puri", "/contact"],
    "/things-to-do-in-puri": ["/stay-near-puri-beach", "/room-prices", "/contact"],
    "/gallery": ["/room-prices", "/stay-near-puri-beach", "/contact"],
    "/blog": ["/things-to-do-in-puri", "/stay-near-puri-beach", "/room-prices"],
    "/contact": ["/stay-near-puri-beach", "/room-prices", "/things-to-do-in-puri"],
  };

  const keys = orderMap[currentPath] ?? ["/", "/things-to-do-in-puri", "/contact"];
  return keys.map((key) => ALL_SILO_PAGES[key]).filter(Boolean);
}

export function getRemainingSiloPages(currentPath: string): RelatedPageLink[] {
  const featured = new Set(getRelatedPages(currentPath).map((item) => item.href));
  return Object.values(ALL_SILO_PAGES).filter(
    (item) => item.href !== currentPath && !featured.has(item.href)
  );
}
