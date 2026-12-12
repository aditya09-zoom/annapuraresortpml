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
};

export function getRelatedPages(currentPath: string): RelatedPageLink[] {
  const orderMap: Record<string, string[]> = {
    "/about": ["/room-prices", "/things-to-do-in-puri", "/contact"],
    "/room-prices": ["/gallery", "/about", "/contact"],
    "/things-to-do-in-puri": ["/room-prices", "/about", "/contact"],
    "/gallery": ["/room-prices", "/things-to-do-in-puri", "/contact"],
    "/blog": ["/things-to-do-in-puri", "/room-prices", "/contact"],
    "/contact": ["/room-prices", "/about", "/things-to-do-in-puri"],
  };

  const keys = orderMap[currentPath] ?? ["/", "/things-to-do-in-puri", "/contact"];
  return keys.map((key) => ALL_SILO_PAGES[key]).filter(Boolean);
}
