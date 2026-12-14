export interface ContentCluster {
  id: string;
  name: string;
  pillarPath: string;
  pillarTitle: string;
  intent: string;
  supportingPaths: readonly string[];
  coreTopics: readonly string[];
}

export const CONTENT_CLUSTERS: readonly ContentCluster[] = [
  {
    id: "coastal-stay",
    name: "Coastal Resort & Baliapanda Accommodation",
    pillarPath: "/",
    pillarTitle: "Annapurna Resort by PML — Coastal Stay Near Puri Golden Beach",
    intent: "Local / Transactional",
    supportingPaths: [
      "/room-prices",
      "/stay-near-puri-beach",
      "/about",
      "/gallery",
      "/contact",
    ],
    coreTopics: [
      "2–3 minute walk to Puri Sea Beach",
      "Baliapanda Housing Board Colony behind Puri Lighthouse",
      "AC & Non-AC rooms with TV, geyser, kettle, Wi-Fi, power backup, CCTV",
      "24-hour front desk and WhatsApp direct enquiry",
    ],
  },
  {
    id: "puri-sightseeing",
    name: "Puri Tourism, Beaches & Sightseeing",
    pillarPath: "/things-to-do-in-puri",
    pillarTitle: "Things to Do in Puri — Beaches, Temples & Sightseeing Guide",
    intent: "Informational / Destination Discovery",
    supportingPaths: [
      "/blog/places-to-explore-around-puri",
      "/blog/sunrise-walks-and-evening-calm-at-puri-golden-beach",
      "/blog/travel-guide-for-visiting-puri-odisha",
    ],
    coreTopics: [
      "Puri Beach & Blue Flag Golden Beach",
      "Shree Jagannath Temple & Gundicha Temple",
      "Puri Lighthouse & Swargadwar Beach",
      "Day trips to Konark Sun Temple & Chilika Lake (Satapada)",
    ],
  },
  {
    id: "family-stay-planning",
    name: "Family & Pilgrimage Stay Planning",
    pillarPath: "/blog",
    pillarTitle: "Puri Travel & Stay Planning Journal",
    intent: "Informational / Commercial Investigation",
    supportingPaths: [
      "/blog/how-to-plan-a-relaxing-resort-stay-in-puri",
      "/blog/tips-for-planning-a-comfortable-family-stay",
      "/blog/things-to-know-before-booking-a-resort-in-puri",
      "/contact",
    ],
    coreTopics: [
      "Planning family stays near Puri Golden Beach",
      "Temple darshan transit from Baliapanda & Prachi Chowk",
      "Checking verified location coordinates and 24-hour arrival support",
    ],
  },
];
