import type { FaqItem } from "@/components/ui/FaqAccordion";

export interface PuriAttractionItem {
  id: string;
  name: string;
  category: "Beach" | "Spiritual" | "Landmark" | "Day Trip";
  scope: "In Puri" | "Day Trip from Puri";
  locality: string;
  image?: string;
  imageAlt?: string;
  distanceNote: string;
  description: string;
  visitorTip: string;
  mapQueryUrl: string;
}

export const PURI_EXPLORE_ATTRACTIONS: readonly PuriAttractionItem[] = [
  {
    id: "puri-beach",
    name: "Puri Sea Beach",
    category: "Beach",
    scope: "In Puri",
    locality: "Puri",
    image: "/images/gallery/resort-surroundings.webp",
    imageAlt: "Golden sandy shoreline and morning Bay of Bengal waves at Puri Sea Beach",
    distanceNote: "~100–200 m (2–3 min walk from Annapurna Resort)",
    description:
      "Puri's expansive Bay of Bengal shoreline known for refreshing sunrise walks, ocean breezes, and coastal sand art.",
    visitorTip: "Early morning hours offer calm shoreline views and cooler breezes.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Puri+Sea+Beach+Odisha",
  },
  {
    id: "golden-beach",
    name: "Golden Beach (Blue Flag Section)",
    category: "Beach",
    scope: "In Puri",
    locality: "Puri",
    image: "/images/puri-tourism/golden-beach.webp",
    imageAlt: "Wooden boardwalk, shaded eco-friendly cabanas, and clean shoreline at Golden Beach in Puri",
    distanceNote: "Baliapanda / Digabareni coastal stretch in Puri",
    description:
      "An internationally recognized Blue Flag certified stretch of Puri's coast featuring clean sands, walkways, lifeguard presence, and eco-friendly facilities.",
    visitorTip: "Check the designated Blue Flag entry zone for manicured walkways and seating.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Golden+Beach+Blue+Flag+Puri+Odisha",
  },
  {
    id: "shree-jagannath-temple",
    name: "Shree Jagannath Temple",
    category: "Spiritual",
    scope: "In Puri",
    locality: "Puri",
    image: "/images/puri-tourism/jagannath-temple.webp",
    imageAlt: "Twelfth-century Kalinga sandstone tower and Singhadwara entrance of Shree Jagannath Temple in Puri",
    distanceNote: "~2 km from Annapurna Resort (short auto / cab ride)",
    description:
      "One of India's four sacred Char Dham pilgrimage shrines, celebrated for its 12th-century Kalinga architecture, daily aartis, and Ananda Bazar Mahaprasad.",
    visitorTip: "Electronic items including mobile phones and cameras are not permitted inside; non-Hindus may view from designated outer vantage points.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Shree+Jagannath+Temple+Puri+Odisha",
  },
  {
    id: "puri-lighthouse",
    name: "Puri Lighthouse",
    category: "Landmark",
    scope: "In Puri",
    locality: "Baliapanda, Puri",
    image: "/images/puri-tourism/puri-lighthouse.webp",
    imageAlt: "Red-and-white striped Puri Lighthouse surrounded by coconut palms near the Bay of Bengal",
    distanceNote: "Adjacent (Annapurna Resort is on Himmat Singh Park Lane behind the Lighthouse)",
    description:
      "A recognizable coastal landmark in Baliapanda offering panoramic views of the Bay of Bengal and Puri's beachfront during visiting hours.",
    visitorTip: "Visit during designated late-afternoon public hours for sweeping coastal photography.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Puri+Lighthouse+Baliapanda+Odisha",
  },
  {
    id: "swargadwar-beach",
    name: "Swargadwar Beach",
    category: "Beach",
    scope: "In Puri",
    locality: "Puri",
    image: "/images/resort/surroundings/resort-beach-view-01.webp",
    imageAlt: "Bay of Bengal coastline stretching along Puri toward Swargadwar Beach",
    distanceNote: "Coastal stretch along Puri town",
    description:
      "A culturally significant stretch of Puri's coastline revered by pilgrims and known for lively evening seafront stalls, shell crafts, and local snacks.",
    visitorTip: "Ideal for an unhurried evening stroll paired with local handicraft browsing.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Swargadwar+Beach+Puri+Odisha",
  },
  {
    id: "gundicha-temple",
    name: "Gundicha Temple",
    category: "Spiritual",
    scope: "In Puri",
    locality: "Puri",
    distanceNote: "Northern end of Bada Danda (Grand Road), Puri",
    description:
      "Known as the Garden House of Lord Jagannath, this serene palm-shaded temple complex serves as the destination of the annual Rath Yatra chariots.",
    visitorTip: "Combine a peaceful morning visit with a walk along Bada Danda.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Gundicha+Temple+Puri+Odisha",
  },
  {
    id: "konark-sun-temple",
    name: "Konark Sun Temple",
    category: "Day Trip",
    scope: "Day Trip from Puri",
    locality: "Konark, Odisha",
    distanceNote: "Day Trip (~35–36 km via Marine Drive)",
    description:
      "A 13th-century UNESCO World Heritage Site sculpted as a colossal stone chariot of Surya, famed for intricate wheel carvings and nearby Chandrabhaga Beach.",
    visitorTip: "Plan a half-day coastal drive along the Puri–Konark Marine Drive.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Konark+Sun+Temple+Odisha",
  },
  {
    id: "chilika-lake-satapada",
    name: "Chilika Lake / Satapada",
    category: "Day Trip",
    scope: "Day Trip from Puri",
    locality: "Satapada, Odisha",
    distanceNote: "Day Trip (~45–50 km from Puri)",
    description:
      "Asia's largest brackish water lagoon, popular from Satapada for boat excursions, Irrawaddy dolphin spotting, and winter migratory bird watching.",
    visitorTip: "Start early in the morning for calm lagoon waters and boat departures.",
    mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Chilika+Lake+Satapada+Odisha",
  },
] as const;

export const HOME_BEST_OF_PURI_CARDS = [
  {
    title: "Nearby Beaches",
    tag: "100–200 m Walk",
    description:
      "Step onto Puri Sea Beach in 2–3 minutes for crisp morning ocean breezes and golden sand walks.",
    href: "/things-to-do-in-puri#beach-experiences",
  },
  {
    title: "Jagannath Temple",
    tag: "~2 km Away",
    description:
      "Visit the revered 12th-century Char Dham shrine via easy local auto or cab connectivity from Baliapanda.",
    href: "/things-to-do-in-puri#spiritual-experiences",
  },
  {
    title: "Puri Lighthouse",
    tag: "Adjacent Landmark",
    description:
      "Located right next to Himmat Singh Park Lane, anchoring the calm coastal stretch of Baliapanda.",
    href: "/things-to-do-in-puri#places-near-resort",
  },
  {
    title: "Golden Beach",
    tag: "Blue Flag Coast",
    description:
      "Explore Puri's renowned Blue Flag certified coastal zone with clean sands and scenic promenades.",
    href: "/things-to-do-in-puri#explore-puri",
  },
  {
    title: "Local Attractions",
    tag: "Puri & Day Trips",
    description:
      "Plan visits to Swargadwar, Gundicha Temple, Konark Sun Temple (~35–36 km), and Chilika Lake (~45–50 km).",
    href: "/things-to-do-in-puri#explore-puri",
  },
  {
    title: "Things to Do in Puri",
    tag: "Complete Guide",
    description:
      "Browse our 1–2 day Puri travel guide, cultural tips, and verified places near Annapurna Resort.",
    href: "/things-to-do-in-puri",
  },
] as const;

export const PURI_TRAVEL_TIPS = [
  {
    title: "Best Time to Visit Puri",
    detail:
      "October to March brings pleasant coastal temperatures ideal for beach walks, sightseeing, Konark trips, and winter birding at Chilika Lake. Monsoon and summer months are quieter, while Rath Yatra draws major festive crowds.",
  },
  {
    title: "How to Reach Puri",
    detail:
      "Puri Railway Station connects directly with major Indian cities including Kolkata, New Delhi, Chennai, and Bhubaneswar. Biju Patnaik International Airport in Bhubaneswar is approximately 60 km away by road.",
  },
  {
    title: "Local Transport from Baliapanda",
    detail:
      "Auto-rickshaws and local cabs are easily available near Prachi Chowk and Baliapanda Housing Board Colony for short rides to Sri Jagannath Temple, Grand Road, and Puri Railway Station.",
  },
  {
    title: "1 to 2-Day Sightseeing Plan",
    detail:
      "Day 1: Sunrise walk at Puri Sea Beach / Golden Beach, morning darshan at Shree Jagannath Temple, afternoon Puri Lighthouse & Gundicha Temple, evening at Swargadwar. Day 2: Morning Marine Drive trip to Konark Sun Temple or Satapada (Chilika Lake).",
  },
] as const;

export const PURI_TOURISM_FAQS: readonly FaqItem[] = [
  {
    question: "What are the best things to do in Puri?",
    answer:
      "Top experiences include taking sunrise walks along Puri Sea Beach and Blue Flag Golden Beach, seeking darshan at Shree Jagannath Temple, tasting Mahaprasad at Ananda Bazar, visiting Puri Lighthouse, exploring Swargadwar's evening markets, and taking day trips to Konark Sun Temple or Chilika Lake at Satapada.",
  },
  {
    question: "Which are the best places to visit in Puri?",
    answer:
      "Key places inside Puri include Shree Jagannath Temple, Puri Golden Beach, Puri Lighthouse, Swargadwar Beach, Gundicha Temple, and Narendra Tank. Popular day trips outside town include Raghurajpur Artisan Village, Konark Sun Temple (~35–36 km), and Chilika Lake at Satapada (~45–50 km).",
  },
  {
    question: "What are the popular beaches in Puri?",
    answer:
      "Puri's coastline features Puri Sea Beach, the internationally recognized Blue Flag Golden Beach stretch, Swargadwar Beach, and the scenic coastal route along Marine Drive toward Chandrabhaga.",
  },
  {
    question: "What are the famous tourist attractions in Puri?",
    answer:
      "Shree Jagannath Temple (one of the Char Dham shrines), Blue Flag Golden Beach, Gundicha Temple, and Puri Lighthouse are the city's best-known attractions, complemented by UNESCO-listed Konark Sun Temple and Chilika Lake nearby.",
  },
  {
    question: "How can I explore Puri in one or two days?",
    answer:
      "In one day, combine an early sunrise beach walk, morning Shree Jagannath Temple darshan, afternoon visit to Puri Lighthouse and Gundicha Temple, and evening stroll at Swargadwar. With a second day, add a half-day drive along Marine Drive to Konark Sun Temple or an excursion to Chilika Lake (Satapada).",
  },
  {
    question: "Which attractions are near Annapurna Resort by PML?",
    answer:
      "Annapurna Resort by PML is adjacent to Puri Lighthouse on Himmat Singh Park Lane in Baliapanda, just a 2–3 minute walk (~100–200 m) from Puri Sea Beach, near Prachi Chowk, and roughly 2 km from Shree Jagannath Temple.",
  },
  {
    question: "What is the best time to visit Puri?",
    answer:
      "The cooler months from October to March are widely preferred for beach walks, temple visits, and outdoor excursions to Konark and Chilika Lake.",
  },
];
