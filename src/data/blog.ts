export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Stay Planning" | "Puri Travel" | "Local Guide" | "Family Travel";
  publishedAt: string;
  readTime: string;
  featuredImage: string;
  featuredImageAlt: string;
  ctaImage: string;
  ctaImageAlt: string;
  featured?: boolean;
  sections: {
    heading: string;
    paragraphs: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-plan-a-relaxing-resort-stay-in-puri",
    title: "How to Plan a Relaxing Resort Stay in Puri",
    excerpt:
      "From choosing a quiet beachside neighbourhood like Baliapanda to timing your sunrise walks and temple visits, here is how to pace a serene coastal break in Puri.",
    category: "Stay Planning",
    publishedAt: "2026-11-15",
    readTime: "5 min read",
    featuredImage: "/images/gallery/resort-exterior.webp",
    featuredImageAlt: "Annapurna Resort by PML coastal courtyard in Baliapanda, Puri",
    ctaImage: "/images/cta/blog-plan-stay-cta.webp",
    ctaImageAlt: "Private coastal resort balcony overlooking coconut palms and the Bay of Bengal in morning light",
    featured: true,
    sections: [
      {
        heading: "Choose a Quiet Base Near the Shoreline",
        paragraphs:
          "Puri blends vibrant pilgrimage energy with calm Bay of Bengal mornings. Staying in Baliapanda Housing Board Colony—just behind the Puri Lighthouse and steps from Golden Beach—lets you step onto the sand in two to three minutes while returning to a peaceful neighbourhood.",
      },
      {
        heading: "Balance Early Mornings with Unhurried Afternoons",
        paragraphs:
          "Start your day with a sunrise walk along Puri Sea Beach when the breeze is cool and the shoreline is quiet. Midday is best spent resting indoors with a cup of tea, enjoying in-room dining, and avoiding the peak coastal sun.",
      },
      {
        heading: "Plan Temple Visits Around Local Timings",
        paragraphs:
          "Sri Jagannath Temple sits roughly two kilometres from the Baliapanda coastline. Travelling early in the morning or after dusk keeps transit smooth and gives you plenty of time to unwind back at your resort.",
      },
    ],
  },
  {
    slug: "places-to-explore-around-puri",
    title: "Places to Explore Around Puri",
    excerpt:
      "Discover Puri's coastal landmarks, sacred temple heritage, and scenic surroundings—all easily reachable from Baliapanda.",
    category: "Puri Travel",
    publishedAt: "2026-11-08",
    readTime: "6 min read",
    featuredImage: "/images/gallery/resort-surroundings.webp",
    featuredImageAlt: "Golden Beach shoreline near Annapurna Resort by PML in Puri",
    ctaImage: "/images/cta/blog-explore-puri-cta.webp",
    ctaImageAlt: "Scenic Puri–Konark coastal drive lined with palm trees and sparkling Bay of Bengal waves at golden hour",
    sections: [
      {
        heading: "Puri Sea Beach & Golden Beach",
        paragraphs:
          "Located roughly 100 to 200 metres from Annapurna Resort by PML, Puri's coastline is famous for its wide golden sands, gentle morning waves, and lively evening breeze.",
      },
      {
        heading: "Puri Lighthouse & Baliapanda",
        paragraphs:
          "Right beside Himmat Singh Park Lane stands the Puri Lighthouse, a classic coastal landmark that anchors the quieter western stretch of Puri's beachfront.",
      },
      {
        heading: "Sri Jagannath Temple",
        paragraphs:
          "About two kilometres inland, the twelfth-century Sri Jagannath Temple is one of India's revered Char Dham shrines and the spiritual heart of Puri.",
      },
    ],
  },
  {
    slug: "travel-guide-for-visiting-puri-odisha",
    title: "Travel Guide for Visiting Puri, Odisha",
    excerpt:
      "Practical advice on getting around Puri, local weather, packing essentials, and navigating from Prachi Chowk and Baliapanda.",
    category: "Local Guide",
    publishedAt: "2026-10-25",
    readTime: "5 min read",
    featuredImage: "/images/gallery/resort-property.webp",
    featuredImageAlt: "Resort courtyard pathway at Annapurna Resort by PML in Puri",
    ctaImage: "/images/cta/blog-travel-guide-cta.webp",
    ctaImageAlt: "Sunlit Puri coastal promenade with sandstone pillar lamps, palm trees, and calm ocean horizon",
    sections: [
      {
        heading: "Getting Around Puri",
        paragraphs:
          "Auto-rickshaws and local cabs are readily available around Prachi Chowk and the Baliapanda coast, making short trips to Puri Railway Station, Sri Jagannath Temple, and local markets straightforward.",
      },
      {
        heading: "What to Pack for a Coastal Stay",
        paragraphs:
          "Light breathable cottons, comfortable walking sandals for the beach, sun protection, and modest attire for temple visits will cover almost every part of your itinerary.",
      },
      {
        heading: "Staying Connected and Comfortable",
        paragraphs:
          "Having a 24-hour front desk, reliable Wi-Fi, and power backup ensures your travel plans stay smooth regardless of arrival hours.",
      },
    ],
  },
  {
    slug: "tips-for-planning-a-comfortable-family-stay",
    title: "Tips for Planning a Comfortable Family Stay",
    excerpt:
      "Simple ways to make a multi-generational family trip to Puri relaxing, safe, and convenient for both elders and children.",
    category: "Family Travel",
    publishedAt: "2026-10-14",
    readTime: "4 min read",
    featuredImage: "/images/gallery/resort-interior.webp",
    featuredImageAlt: "Comfortable family-friendly guest room at Annapurna Resort by PML",
    ctaImage: "/images/cta/blog-family-stay-cta.webp",
    ctaImageAlt: "Spacious sunlit family resort suite lounge opening onto a palm-lined private lawn",
    sections: [
      {
        heading: "Prioritise Walking Distance to the Beach",
        paragraphs:
          "With children or older family members, being within 200 metres of Puri Sea Beach means you can head out for short, refreshing walks without needing extra transport every time.",
      },
      {
        heading: "Look for Essential In-Room Conveniences",
        paragraphs:
          "Everyday comforts like a geyser for warm water, an electric kettle for morning tea or warm milk, television, and in-room dining options make family mornings effortless.",
      },
      {
        heading: "Confirm Arrival Details Directly",
        paragraphs:
          "Calling or messaging the front desk ahead of arrival helps the team prepare your room smoothly and share directions from Prachi Chowk.",
      },
    ],
  },
  {
    slug: "things-to-know-before-booking-a-resort-in-puri",
    title: "Things to Know Before Booking a Resort in Puri",
    excerpt:
      "Key checks—from verified location and beach proximity to direct front-desk communication—before confirming your Puri accommodation.",
    category: "Stay Planning",
    publishedAt: "2026-10-02",
    readTime: "4 min read",
    featuredImage: "/images/resort-cta.webp",
    featuredImageAlt: "Evening view of Annapurna Resort by PML near Puri Golden Beach",
    ctaImage: "/images/cta/blog-booking-tips-cta.webp",
    ctaImageAlt: "Boutique coastal resort reception desk with warm wooden paneling and sunlit courtyard view",
    sections: [
      {
        heading: "Verify Exact Beach & Temple Distances",
        paragraphs:
          "Puri spans several kilometres along the coast. Checking exact coordinates—such as 19.7902243, 85.8059492 in Baliapanda—ensures you know whether you are truly steps from the beach and close to Sri Jagannath Temple.",
      },
      {
        heading: "Check 24-Hour Support and Security",
        paragraphs:
          "Round-the-clock front desk assistance, CCTV surveillance, and power backup provide peace of mind for early-morning train arrivals or late temple darshan.",
      },
      {
        heading: "Book or Enquire Directly for Clear Terms",
        paragraphs:
          "Speaking directly with the resort on +91 90318 62064 or via WhatsApp lets you confirm check-in timings, guest count, and room preferences without ambiguity.",
      },
    ],
  },
  {
    slug: "sunrise-walks-and-evening-calm-at-puri-golden-beach",
    title: "Sunrise Walks and Evening Calm at Puri Golden Beach",
    excerpt:
      "Make the most of staying just 100–200 metres from Puri Sea Beach—from early-morning ocean breezes to unhurried evenings in Baliapanda.",
    category: "Puri Travel",
    publishedAt: "2026-09-22",
    readTime: "4 min read",
    featuredImage: "/images/hero-resort-desktop.webp",
    featuredImageAlt: "Palm courtyard at Annapurna Resort by PML steps from Puri Golden Beach",
    ctaImage: "/images/cta/blog-golden-beach-cta.webp",
    ctaImageAlt: "Serene sunrise over Puri Golden Beach with gentle Bay of Bengal waves reflecting warm sky light",
    sections: [
      {
        heading: "Step Onto the Sand in Minutes",
        paragraphs:
          "Staying at Annapurna Resort by PML on Himmat Singh Park Lane puts Puri Sea Beach within a gentle two to three-minute walk, letting guests enjoy early-morning light over the Bay of Bengal without a commute.",
      },
      {
        heading: "Calm Residential Evenings",
        paragraphs:
          "Located behind the Puri Lighthouse in Baliapanda Housing Board Colony, the property offers a restful setting to return to after exploring the beach or local markets.",
      },
      {
        heading: "Comfort Ready When You Return",
        paragraphs:
          "With a 24-hour front desk, hot-water geyser, electric kettle, Wi-Fi, and in-room dining options, unwinding after a day outdoors feels effortless.",
      },
    ],
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Stay Planning",
  "Puri Travel",
  "Local Guide",
  "Family Travel",
] as const;

export const BLOG_FAQS = [
  {
    question: "How far are the attractions mentioned in the blog from Annapurna Resort by PML?",
    answer:
      "Puri Sea Beach is roughly 100–200 metres away, Puri Lighthouse is right beside Himmat Singh Park Lane, and Sri Jagannath Temple is approximately 2 km from the resort.",
  },
  {
    question: "Can the resort front desk help with local Puri travel guidance?",
    answer:
      "Yes, our 24-hour front desk team is happy to assist guests with directions, local transit tips, and nearby landmarks.",
  },
  {
    question: "How can I enquire about a stay after reading a guide?",
    answer:
      "Use any Book Now button, call +91 90318 62064, or message us on WhatsApp with your preferred dates.",
  },
];
