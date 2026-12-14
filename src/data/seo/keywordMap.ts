export type SearchIntent =
  | "Local / Transactional"
  | "Commercial Investigation"
  | "Informational"
  | "Navigational";

export interface PageKeywordProfile {
  path: string;
  primaryTopic: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
  longTailKeywords: readonly string[];
  searchIntent: SearchIntent;
  targetAudience: string;
  relatedQuestions: readonly string[];
  semanticEntities: readonly string[];
  internalLinkTargets: readonly string[];
}

/**
 * Proposed SEO keyword targets mapped to unique search intents to prevent
 * keyword cannibalization across pages. (No fabricated search volumes.)
 */
export const KEYWORD_MAP: Record<string, PageKeywordProfile> = {
  "/": {
    path: "/",
    primaryTopic: "Annapurna Resort by PML — Puri Golden Beach Coastal Resort",
    primaryKeyword: "Annapurna Resort by PML Puri",
    secondaryKeywords: [
      "resort near Puri Golden Beach",
      "resorts in Baliapanda Puri",
      "hotel in Baliapanda Puri",
      "hotels near Puri Beach",
      "stay near Sri Jagannath Temple Puri",
    ],
    longTailKeywords: [
      "family resort 2 minute walk from Puri Sea Beach",
      "accommodation behind Puri Lighthouse Baliapanda",
      "coastal resort in Baliapanda Housing Board Colony Puri",
    ],
    searchIntent: "Local / Transactional",
    targetAudience: "Families, pilgrims, and leisure travellers planning a stay in Puri, Odisha",
    relatedQuestions: [
      "Where is Annapurna Resort by PML located in Puri?",
      "How far is the resort from Puri Sea Beach (Golden Beach)?",
      "How far is Sri Jagannath Temple from Annapurna Resort by PML?",
    ],
    semanticEntities: [
      "Annapurna Resort by PML",
      "Puri Golden Beach",
      "Puri Sea Beach",
      "Baliapanda Housing Board Colony",
      "Puri Lighthouse",
      "Sri Jagannath Temple",
      "Bay of Bengal",
    ],
    internalLinkTargets: ["/room-prices", "/things-to-do-in-puri", "/about", "/gallery", "/blog", "/contact"],
  },
  "/things-to-do-in-puri": {
    path: "/things-to-do-in-puri",
    primaryTopic: "Puri Sightseeing, Beaches, Temples & Attractions Guide",
    primaryKeyword: "Things to Do in Puri",
    secondaryKeywords: [
      "Places to Visit in Puri",
      "Tourist Attractions in Puri",
      "Puri Sightseeing",
      "Puri Beach Activities",
      "Puri Travel Guide",
      "Puri Tourism",
      "Places Near Annapurna Resort",
    ],
    longTailKeywords: [
      "best things to do in Puri in 1 or 2 days",
      "places to visit near Baliapanda and Puri Golden Beach",
      "beaches and temples to explore in Puri Odisha",
      "day trips from Puri to Konark Sun Temple and Chilika Lake",
    ],
    searchIntent: "Informational",
    targetAudience: "Travellers, families, and devotees researching Puri attractions, beach experiences, and nearby resort stays",
    relatedQuestions: [
      "What are the best things to do in Puri?",
      "Which are the best places to visit in Puri?",
      "What are the popular beaches in Puri?",
      "How can I explore Puri in one or two days?",
      "Which attractions are near Annapurna Resort by PML?",
    ],
    semanticEntities: [
      "Puri Sea Beach",
      "Golden Beach Blue Flag",
      "Shree Jagannath Temple",
      "Puri Lighthouse",
      "Swargadwar Beach",
      "Gundicha Temple",
      "Konark Sun Temple",
      "Chilika Lake Satapada",
      "Raghurajpur Heritage Village",
    ],
    internalLinkTargets: ["/", "/about", "/gallery", "/blog", "/contact"],
  },
  "/about": {
    path: "/about",
    primaryTopic: "Resort Facilities, Amenities & Baliapanda Hospitality",
    primaryKeyword: "about Annapurna Resort by PML",
    secondaryKeywords: [
      "Baliapanda Puri resort amenities",
      "family friendly stay near Puri Lighthouse",
      "24 hour front desk resort Puri",
    ],
    longTailKeywords: [
      "resort in Puri with 24 hour front desk and power backup",
      "clean rooms with geyser and electric kettle near Golden Beach Puri",
    ],
    searchIntent: "Commercial Investigation",
    targetAudience: "Travellers evaluating room essentials, security, and walking distance to Puri landmarks",
    relatedQuestions: [
      "Who is Annapurna Resort by PML ideal for?",
      "Is the front desk open 24 hours?",
      "Is food available at the resort?",
    ],
    semanticEntities: [
      "Himmat Singh Park Lane",
      "Prachi Chowk",
      "24-hour front desk",
      "In-room dining",
      "CCTV surveillance",
    ],
    internalLinkTargets: ["/", "/room-prices", "/things-to-do-in-puri", "/gallery", "/contact"],
  },
  "/room-prices": {
    path: "/room-prices",
    primaryTopic: "Annapurna Resort by PML Room Categories & Indicative Tariffs",
    primaryKeyword: "Annapurna Resort Puri Room Price",
    secondaryKeywords: [
      "Annapurna Resort Puri Tariff",
      "AC Rooms in Puri",
      "Non AC Rooms in Puri",
      "Resort Room Prices in Puri",
      "Annapurna Resort Booking",
      "Rooms in Baliapanda Puri",
    ],
    longTailKeywords: [
      "Standard Double Bed Room Non AC and Deluxe AC room price in Puri",
      "resort room tariff near Puri Golden Beach and Baliapanda",
      "direct WhatsApp enquiry for Annapurna Resort Puri room availability",
    ],
    searchIntent: "Commercial Investigation",
    targetAudience: "Families, couples, and travellers comparing AC and Non-AC room categories and indicative prices in Puri",
    relatedQuestions: [
      "What is the price of a Non AC room at Annapurna Resort?",
      "What is the price of an AC room at Annapurna Resort?",
      "Are taxes included in the displayed room price?",
      "Can I book a room directly with Annapurna Resort?",
    ],
    semanticEntities: [
      "Standard Double Bed Room Non AC",
      "Deluxe Double Bed Room AC",
      "Deluxe Double Bed Room AC with Mattress",
      "Baliapanda Puri",
      "Direct Front Desk Enquiry",
    ],
    internalLinkTargets: ["/", "/gallery", "/contact", "/about", "/things-to-do-in-puri"],
  },
  "/gallery": {
    path: "/gallery",
    primaryTopic: "Resort Photographs, Rooms & Coastal Surroundings",
    primaryKeyword: "Annapurna Resort by PML photos",
    secondaryKeywords: [
      "Annapurna Resort Puri gallery",
      "Puri beachside resort rooms photos",
      "Baliapanda resort exterior and surroundings",
    ],
    longTailKeywords: [
      "real exterior and AC room photographs of Annapurna Resort Puri",
      "Bay of Bengal view from Annapurna Resort Baliapanda",
    ],
    searchIntent: "Commercial Investigation",
    targetAudience: "Prospective guests inspecting rooms, exterior facade, dining room, and beach proximity before enquiring",
    relatedQuestions: [
      "Do the gallery photographs represent the resort's coastal setting?",
      "Can I walk to the beach shown in the surroundings gallery?",
    ],
    semanticEntities: [
      "Resort exterior",
      "AC guest room",
      "Dining room",
      "Reception lobby",
      "Golden Beach shoreline",
    ],
    internalLinkTargets: ["/", "/about", "/things-to-do-in-puri", "/contact"],
  },
  "/blog": {
    path: "/blog",
    primaryTopic: "Puri Travel Guides, Beach Walks & Stay Planning",
    primaryKeyword: "Puri travel guide and stay tips",
    secondaryKeywords: [
      "places to explore around Puri",
      "Baliapanda Puri travel tips",
      "family stay planning in Puri Odisha",
    ],
    longTailKeywords: [
      "how to plan a relaxing resort stay near Puri Golden Beach",
      "things to know before booking a resort in Puri",
    ],
    searchIntent: "Informational",
    targetAudience: "Visitors researching Puri itineraries, temple timings, and beachside neighbourhoods",
    relatedQuestions: [
      "What is the best way to plan a family stay near Puri Sea Beach?",
      "How do travellers get around from Baliapanda and Prachi Chowk?",
    ],
    semanticEntities: [
      "Puri Odisha travel",
      "Sri Jagannath Temple darshan",
      "Puri Railway Station",
      "Marine Drive coastal route",
    ],
    internalLinkTargets: ["/", "/things-to-do-in-puri", "/about", "/contact"],
  },
  "/contact": {
    path: "/contact",
    primaryTopic: "Direct Room Enquiries, Phone, WhatsApp & Directions",
    primaryKeyword: "contact Annapurna Resort by PML Puri",
    secondaryKeywords: [
      "Annapurna Resort Puri phone number",
      "Annapurna Resort Baliapanda directions",
      "direct resort booking enquiry Puri",
    ],
    longTailKeywords: [
      "how to reach Annapurna Resort behind Puri Lighthouse",
      "WhatsApp booking enquiry Annapurna Resort by PML",
    ],
    searchIntent: "Navigational",
    targetAudience: "Guests ready to call, message on WhatsApp, submit a stay enquiry, or open Google Maps",
    relatedQuestions: [
      "How can I book a stay at Annapurna Resort?",
      "Can I contact the resort through WhatsApp?",
      "How do I reach the resort using Google Maps?",
    ],
    semanticEntities: [
      "+91 90318 62064",
      "19.7902243, 85.8059492",
      "Google Maps directions",
      "Stay enquiry form",
    ],
    internalLinkTargets: ["/", "/about", "/gallery", "/things-to-do-in-puri"],
  },
  "/stay-near-puri-beach": {
    path: "/stay-near-puri-beach",
    primaryTopic:
      "Puri Beach, Lighthouse, Baliapanda & Jagannath Temple Nearby Stay Guide",
    primaryKeyword: "stay near Puri Beach and Jagannath Temple",
    secondaryKeywords: [
      "hotel near Sri Jagannath Temple Puri",
      "stay in Baliapanda Puri",
      "resort near Puri Lighthouse",
      "hotel near Prachi Chowk Puri",
      "resort near Puri Railway Station",
    ],
    longTailKeywords: [
      "stay near Swargadwar Puri",
      "accommodation near Marine Drive Puri",
      "walking distance from Puri Sea Beach",
      "family resort near Baliapanda Puri",
    ],
    searchIntent: "Local / Transactional",
    targetAudience:
      "Travellers searching for accommodation near Puri Sea Beach, Puri Lighthouse, Baliapanda, and Sri Jagannath Temple",
    relatedQuestions: [
      "How far is Annapurna Resort by PML from Puri Sea Beach?",
      "Which landmarks are closest to the resort in Baliapanda?",
      "How far is Sri Jagannath Temple from Annapurna Resort by PML?",
      "How do guests reach the resort from Puri Railway Station?",
    ],
    semanticEntities: [
      "Puri Sea Beach",
      "Golden Beach Puri",
      "Puri Lighthouse",
      "Baliapanda",
      "Prachi Chowk",
      "Sri Jagannath Temple",
      "Swargadwar Beach",
      "Puri Railway Station",
      "Marine Drive Coastal Route",
    ],
    internalLinkTargets: [
      "/",
      "/room-prices",
      "/things-to-do-in-puri",
      "/contact",
      "/gallery",
    ],
  },
};
