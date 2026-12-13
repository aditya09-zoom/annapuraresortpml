import type { FaqItem } from "@/components/ui/FaqAccordion";

export interface RoomPriceCategory {
  readonly id: string;
  readonly name: string;
  readonly acLabel: string;
  readonly isAc: boolean;
  readonly mattressConfig: string;
  readonly shortSummary: string;
  readonly indicativeRate: number;
  readonly indicativeRateFormatted: string;
  readonly rateBasis: string;
  readonly taxNote: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly verifiedFeatures: readonly string[];
}

export interface CleartripSnapshotRow {
  readonly roomType: string;
  readonly plan: "Room Only" | "With Breakfast";
  readonly indicativePrice: string;
  readonly taxesAndFees: string;
}

export interface RoomGalleryImage {
  readonly src: string;
  readonly alt: string;
}

export interface RoomGalleryCategory {
  readonly id: string;
  readonly title: string;
  readonly images: readonly RoomGalleryImage[];
}

export const ROOM_GALLERY_CATEGORIES: readonly RoomGalleryCategory[] = [
  {
    id: "deluxe-double-ac-gallery",
    title: "Deluxe Double Bed Room (AC)",
    images: [
      {
        src: "/images/resort/rooms/resort-room-01.webp",
        alt: "Clean AC double guest room interior at Annapurna Resort by PML",
      },
      {
        src: "/images/resort/rooms/93e2f195-12a2-41d8-97a6-a125562cea49.webp",
        alt: "Front view of AC double guest room with upholstered headboard and vanity dresser",
      },
      {
        src: "/images/resort/rooms/c49e6a9e-1779-462a-810b-9f301762ce6c.webp",
        alt: "AC guest room interior showing flat-screen TV, curtained window, and double bed",
      },
    ],
  },
  {
    id: "deluxe-double-ac-mattress-gallery",
    title: "Deluxe Double Bed Room AC with Mattress",
    images: [
      {
        src: "/images/resort/rooms/030e08d6-c106-468e-9ef0-8f99b4c0daf0.webp",
        alt: "AC double guest room with wall-mounted television, dressing mirror, and blue bed runner",
      },
      {
        src: "/images/resort/rooms/a0af7af9-9880-481d-acbd-aeaa43dc7df7.webp",
        alt: "AC bedroom with teal bed runner, open window, dressing mirror, and seating",
      },
      {
        src: "/images/resort/rooms/d666de4d-96c0-4802-bf24-bc6a411f942a.webp",
        alt: "Guest bedroom with teal bed runner, ottoman bench, and draped window curtains",
      },
    ],
  },
  {
    id: "standard-double-non-ac-gallery",
    title: "Standard Double Bed Room (Non AC)",
    images: [
      {
        src: "/images/resort/rooms/202008141231082860-b86c03f4-3dc0-440c-85f6-f9dad5b05213.webp",
        alt: "Guest bedroom with double bed, cushioned lounge settee sofa, and dressing mirror",
      },
      {
        src: "/images/resort/rooms/dfff0a42-be1d-4913-8a6f-bf678dfdf78f.webp",
        alt: "Sunlit guest room with pillows, glass coffee table, and coastal window view",
      },
      {
        src: "/images/gallery/resort-interior.webp",
        alt: "Guest room interior seating and comfort atmosphere at Annapurna Resort by PML",
      },
    ],
  },
  {
    id: "single-bed-gallery",
    title: "Single Bed Room",
    images: [
      {
        src: "/images/rooms/single-bed-1.jpg",
        alt: "Single bed guest room with crisp white linens, bedside lamp, and wall-mounted TV",
      },
      {
        src: "/images/rooms/single-bed-2.jpg",
        alt: "Single bed coastal room with AC unit, teak desk, electric kettle, and dressing mirror",
      },
      {
        src: "/images/rooms/single-bed-3.jpg",
        alt: "Sunlit single bed room with wooden ceiling rafters, armchair, and palm-view window",
      },
    ],
  },
] as const;

export const ROOM_PRICE_HERO_IMAGE = {
  src: "/images/resort/rooms/93e2f195-12a2-41d8-97a6-a125562cea49.webp",
  alt: "AC double guest room with upholstered headboard, blue bed runner, and vanity dresser at Annapurna Resort by PML in Puri",
} as const;

export const ROOM_PRICE_CTA_IMAGE = {
  src: "/images/resort/rooms/a0af7af9-9880-481d-acbd-aeaa43dc7df7.webp",
  alt: "Breezy air-conditioned guest room at Annapurna Resort by PML, Baliapanda, Puri",
} as const;

export const ROOM_PRICE_CATEGORIES: readonly RoomPriceCategory[] = [
  {
    id: "standard-double-non-ac",
    name: "Standard Double Bed Room Non AC",
    acLabel: "Non AC",
    isAc: false,
    mattressConfig: "Double bed setup",
    shortSummary:
      "Simple, comfortable Non-AC double bed room suited for budget-friendly stays in Baliapanda, Puri.",
    indicativeRate: 2699,
    indicativeRateFormatted: "₹2,699",
    rateBasis: "Indicative direct snapshot • per room / per night",
    taxNote:
      "Reference snapshot rate only. Final tariff varies by check-in dates, occupancy, availability, and taxes.",
    image:
      "/images/resort/rooms/202008141231082860-b86c03f4-3dc0-440c-85f6-f9dad5b05213.webp",
    imageAlt:
      "Standard Double Bed Room Non AC with double bed and seating at Annapurna Resort by PML, Puri",
    verifiedFeatures: [
      "Clean double bed accommodation",
      "Fresh linens & hot-water geyser",
      "Television & electric kettle",
      "Complimentary Wi-Fi access",
      "24-hour front desk & power backup",
      "CCTV coverage in common areas",
    ],
  },
  {
    id: "deluxe-double-ac",
    name: "Deluxe Double Bed Room AC",
    acLabel: "AC Room",
    isAc: true,
    mattressConfig: "Double bed setup",
    shortSummary:
      "Air-conditioned double bed guest room designed for restful coastal comfort after exploring Puri.",
    indicativeRate: 2799,
    indicativeRateFormatted: "₹2,799",
    rateBasis: "Indicative direct snapshot • per room / per night",
    taxNote:
      "Reference snapshot rate only. Final tariff varies by check-in dates, occupancy, availability, and taxes.",
    image: "/images/resort/rooms/resort-room-01.webp",
    imageAlt:
      "Deluxe Double Bed Room AC interior with crisp bedding at Annapurna Resort by PML, Puri",
    verifiedFeatures: [
      "Air-conditioned double bed room",
      "Fresh linens & hot-water geyser",
      "Television & electric kettle",
      "Complimentary Wi-Fi & in-room dining",
      "24-hour front desk & power backup",
      "CCTV coverage in common areas",
    ],
  },
  {
    id: "deluxe-double-ac-mattress",
    name: "Deluxe Double Bed Room AC with Mattress",
    acLabel: "AC + Mattress",
    isAc: true,
    mattressConfig: "Double bed with extra mattress",
    shortSummary:
      "Air-conditioned deluxe double bed room paired with an extra mattress setup for families and small groups.",
    indicativeRate: 3299,
    indicativeRateFormatted: "₹3,299",
    rateBasis: "Indicative direct snapshot • per room / per night",
    taxNote:
      "Reference snapshot rate only. Final tariff varies by check-in dates, occupancy, availability, and taxes.",
    image: "/images/resort/rooms/030e08d6-c106-468e-9ef0-8f99b4c0daf0.webp",
    imageAlt:
      "Deluxe Double Bed Room AC with extra mattress capacity at Annapurna Resort by PML, Puri",
    verifiedFeatures: [
      "Air-conditioned deluxe room",
      "Double bed + extra mattress configuration",
      "Television, vanity & electric kettle",
      "Hot-water geyser & fresh linens",
      "Complimentary Wi-Fi & food service",
      "24-hour front desk & power backup",
    ],
  },
] as const;

export const CLEARTRIP_SNAPSHOT_META = {
  sourceLabel: "Third-Party OTA Snapshot (Cleartrip)",
  stayWindow: "23–24 December 2026 • 1 Night • 2 Guests",
  disclaimer:
    "Historical third-party platform snapshot shown strictly for reference. Third-party rates and taxes differ from direct enquiries and do not represent Annapurna Resort's fixed live official tariff.",
} as const;

export const CLEARTRIP_SNAPSHOT_ROWS: readonly CleartripSnapshotRow[] = [
  {
    roomType: "Non AC Room",
    plan: "Room Only",
    indicativePrice: "₹1,839",
    taxesAndFees: "+ ₹122 taxes & fees",
  },
  {
    roomType: "Non AC Room",
    plan: "With Breakfast",
    indicativePrice: "₹2,134",
    taxesAndFees: "+ ₹152 taxes & fees",
  },
  {
    roomType: "AC Deluxe Room",
    plan: "Room Only",
    indicativePrice: "₹1,986",
    taxesAndFees: "+ ₹152 taxes & fees",
  },
  {
    roomType: "AC Deluxe Room",
    plan: "With Breakfast",
    indicativePrice: "₹2,281",
    taxesAndFees: "+ ₹152 taxes & fees",
  },
] as const;

export const MAKEMYTRIP_REFERENCE_CATEGORIES = [
  {
    roomType: "Standard Fan",
    note: "Category listed on third-party portal; live price requires direct confirmation with our front desk.",
  },
  {
    roomType: "AC Standard Room",
    note: "Category listed on third-party portal; live price requires direct confirmation with our front desk.",
  },
] as const;

export const ROOM_PRICE_FAQS: readonly FaqItem[] = [
  {
    question: "What is the price of a Non AC room at Annapurna Resort?",
    answer:
      "In our indicative direct booking reference snapshot, the Standard Double Bed Room Non AC appears at ₹2,699 per room per night, while a historical third-party Cleartrip snapshot (23–24 Dec 2026, 2 guests) displayed Non AC Room Only at ₹1,839 (+ ₹122 taxes and fees). Please call or WhatsApp +91 90318 62064 to confirm the current tariff for your check-in dates.",
  },
  {
    question: "What is the price of an AC room at Annapurna Resort?",
    answer:
      "Indicative direct reference snapshots list the Deluxe Double Bed Room AC at ₹2,799 and the Deluxe Double Bed Room AC with Mattress at ₹3,299 per night, while a historical Cleartrip snapshot showed AC Deluxe Room Only at ₹1,986 (+ ₹152 taxes and fees). Live tariffs depend on dates and room availability.",
  },
  {
    question: "What is the difference between Standard and Deluxe rooms?",
    answer:
      "The Standard Double Bed Room Non AC offers comfortable non-air-conditioned accommodation with essential in-room comforts such as hot-water geyser, TV, kettle, and Wi-Fi. Deluxe rooms add air conditioning, and the Deluxe Double Bed Room AC with Mattress includes an extra mattress configuration for added sleeping capacity.",
  },
  {
    question: "Are room prices charged per night?",
    answer:
      "Yes, indicative room tariffs shown on this page are per room, per night. Multi-night stays, peak travel dates, or extra-person requirements should be confirmed directly with our 24-hour front desk.",
  },
  {
    question: "Are taxes included in the displayed room price?",
    answer:
      "Taxes and platform charges may be applied separately depending on whether you enquire directly or view a third-party listing—for example, historical Cleartrip snapshots listed additional taxes and fees of ₹122 to ₹152 per night. Always confirm the total payable amount before finalizing your booking.",
  },
  {
    question: "Is breakfast included in the room tariff?",
    answer:
      "Breakfast inclusion depends on the booking plan and date of stay. While third-party snapshots list separate Room Only and With Breakfast plans, please check directly with our front desk regarding current meal-inclusive options and in-room dining during your stay.",
  },
  {
    question: "How can I check room availability?",
    answer:
      "You can check real-time room availability anytime by calling +91 90318 62064, sending a WhatsApp message with your check-in and check-out dates, or submitting an enquiry on our Contact page.",
  },
  {
    question: "Can I book a room directly with Annapurna Resort?",
    answer:
      "Yes. You can connect directly with the Annapurna Resort by PML front desk over phone or WhatsApp (+91 90318 62064) to confirm room category availability, current tariffs, extra-mattress requests, and group requirements.",
  },
  {
    question: "Do room prices change depending on check-in dates?",
    answer:
      "Yes. Room tariffs vary according to travel season, weekends, festivals in Puri (such as Rath Yatra), occupancy count, and live inventory. Reference snapshot prices should always be treated as indicative.",
  },
  {
    question: "What are the check-in and check-out timings?",
    answer:
      "Check-in and check-out timings depend on your confirmed reservation terms and seasonal schedule. Our 24-hour front desk is happy to confirm exact timings and early-arrival requests before you travel to Puri.",
  },
] as const;
