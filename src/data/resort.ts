export const RESORT_INFO = {
  name: "Annapurna Resort by PML",
  shortName: "Annapurna Resort",
  tagline: "Coastal Serenity Steps from Puri Golden Beach",
  domain: "https://annapurnaresortbypml.com",
  category: "Resort & Coastal Accommodation",
  address: {
    street: "118, Himmat Singh Park Lane, Backside of Lighthouse, Near Prachi Chowk",
    locality: "Baliapanda Housing Board Colony",
    city: "Puri",
    state: "Odisha",
    postalCode: "752001",
    country: "India",
    full: "118, Himmat Singh Park Lane, Backside of Lighthouse, Near Prachi Chowk, Baliapanda Housing Board Colony, Puri, Odisha 752001, India",
  },
  coordinates: {
    lat: 19.7902243,
    lng: 85.8059492,
  },
  phone: {
    primary: "+91 90318 62064",
    primaryRaw: "+919031862064",
    whatsappRaw: "919031862064",
    secondary: "+91 95216 07240",
    secondaryRaw: "+919521607240",
  },
  hours: "24-Hour Front Desk & Guest Assistance",
  googleMapsUrl:
    "https://www.google.com/maps/place/Annapurna+resort+by+Pml/@19.7845302,85.7993768,3001m/data=!3m1!1e3!4m21!1m11!3m10!1s0x3a19c50006aedb83:0xc6d7f43aad85e90f!2sAnnapurna+resort+by+Pml!5m2!4m1!1i2!8m2!3d19.7902243!4d85.8059492!10e7!16s%2Fg%2F11vy_8kvyt!3m8!1s0x3a19c50006aedb83:0xc6d7f43aad85e90f!5m2!4m1!1i2!8m2!3d19.7902243!4d85.8059492!16s%2Fg%2F11vy_8kvyt?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  googleDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=19.7902243,85.8059492",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Annapurna+resort+by+Pml,+Puri&ll=19.7902243,85.8059492&z=16&output=embed",
  whatsappDefaultMessage:
    "Hello Annapurna Resort by PML, I would like to enquire about room availability and booking.",
} as const;

export interface HeroSlide {
  id: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  label: string;
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "exterior",
    desktopSrc: "/images/hero/anupurna-facade-desktop.webp",
    mobileSrc: "/images/hero/anupurna-facade-mobile.jpg",
    alt: "Symmetrical exterior facade and entrance of Annapurna Resort by PML in Baliapanda, Puri",
    label: "Annapurna Resort Exterior Facade",
  },
  {
    id: "rooms",
    desktopSrc: "/images/hero/annapurna-hero-2.webp",
    mobileSrc: "/images/hero/annapurna-hero-2-mobile.webp",
    alt: "Clean, comfortable guest bedroom with dark wood headboard and crisp bedding at Annapurna Resort by PML",
    label: "Comfortable Guest Rooms",
  },
  {
    id: "surroundings",
    desktopSrc: "/images/hero/annapurna-hero-3.webp",
    mobileSrc: "/images/hero/annapurna-hero-3-mobile.webp",
    alt: "Puri Golden Beach shoreline along the Bay of Bengal near Annapurna Resort by PML",
    label: "Steps from Golden Beach",
  },
];

export const VERIFIED_HIGHLIGHTS = [
  {
    title: "Steps from Golden Beach",
    description: "Just a 2 to 3-minute walk (around 100–200 m) to Puri Sea Beach.",
    icon: "beach",
  },
  {
    title: "24-Hour Front Desk",
    description: "Attentive lobby and guest support available round the clock.",
    icon: "clock",
  },
  {
    title: "Family-Friendly Comfort",
    description: "Clean rooms with TV, electric kettle, geyser, and crisp linens.",
    icon: "home",
  },
  {
    title: "Near Jagannath Temple",
    description: "Conveniently situated about 2 km from Sri Jagannath Temple, Puri.",
    icon: "compass",
  },
  {
    title: "Wi-Fi & Power Backup",
    description: "Wireless connectivity and backup power for an uninterrupted stay.",
    icon: "wifi",
  },
  {
    title: "CCTV & In-Room Dining",
    description: "Common-area CCTV security paired with convenient in-room dining.",
    icon: "shield",
  },
] as const;

export const STAY_COMFORTS = [
  {
    tag: "Rooms",
    title: "AC & Non-AC Stay Options",
    description:
      "Clean, practical guest rooms suited for couples, solo travellers, and families visiting Puri.",
    image: "/images/facilities/ac-non-ac-rooms.jpg",
    imageAlt:
      "Bright coastal guest bedroom with split AC, crisp white bedding, and teak wood furniture at Annapurna Resort by PML",
  },
  {
    tag: "In-Room",
    title: "TV, Kettle & Geyser",
    description:
      "Everyday room essentials including television, electric kettle, and hot-water geyser.",
    image: "/images/facilities/tv-kettle-geyser.jpg",
    imageAlt:
      "Wall-mounted flat-screen TV above a teak console with electric kettle and ceramic teacups in a guest room",
  },
  {
    tag: "Connectivity",
    title: "Complimentary Wi-Fi",
    description:
      "Stay connected during your coastal holiday or temple pilgrimage in Baliapanda.",
    image: "/images/facilities/complimentary-wifi.jpg",
    imageAlt:
      "Sunlit coastal resort room desk with laptop, tea mug, and dual-band Wi-Fi router on a wooden shelf",
  },
  {
    tag: "Service",
    title: "24-Hour Front Desk",
    description:
      "Round-the-clock lobby support for late arrivals, early check-ins, and travel queries.",
    image: "/images/facilities/front-desk-24hr.jpg",
    imageAlt:
      "Welcoming coastal resort reception counter with smiling front-desk attendant ready for 24-hour guest support",
  },
  {
    tag: "Dining",
    title: "Food & In-Room Dining",
    description:
      "Convenient meal availability and attentive room service after beach or temple outings.",
    image: "/images/facilities/in-room-dining.jpg",
    imageAlt:
      "Freshly prepared Indian in-room dining meal served on a wooden tray inside a sunlit guest room",
  },
  {
    tag: "Safety",
    title: "Power Backup & CCTV",
    description:
      "Dependable power backup and common-area CCTV surveillance for peace of mind.",
    image: "/images/facilities/power-backup-cctv.jpg",
    imageAlt:
      "Well-lit resort corridor at twilight with warm wall lighting and discreet ceiling CCTV security camera",
  },
] as const;

export const RESORT_EXPERIENCES = [
  {
    category: "Exterior",
    title: "Annapurna Resort Facade",
    description:
      "Located in peaceful Baliapanda Housing Board Colony behind the Puri Lighthouse, offering an easy-to-find welcoming entrance moments from the beach.",
    image: "/images/resort/exterior/resort-exterior-01.webp",
    alt: "Actual exterior building and Annapurna Resort signage in Baliapanda, Puri",
    href: "/about",
  },
  {
    category: "Accommodation",
    title: "Comfortable AC Guest Rooms",
    description:
      "Clean, well-maintained guest rooms designed for families and leisure travellers, equipped with AC, crisp bedding, television, geyser, and electric kettle.",
    image: "/images/resort/rooms/resort-room-01.webp",
    alt: "Clean AC guest room interior with double bed at Annapurna Resort by PML",
    href: "/gallery",
  },
  {
    category: "Hospitality",
    title: "In-Room Dining & Hospitality",
    description:
      "Warm, courteous service with convenient food options and in-room dining so you can unwind after exploring Puri.",
    image: "/images/gallery/resort-property.webp",
    alt: "Landscaped courtyard pathway and guest area at Annapurna Resort by PML",
    href: "/contact",
  },
  {
    category: "Surroundings",
    title: "Puri Sea Beach View",
    description:
      "Steps from Puri's Golden Beach—enjoy refreshing Bay of Bengal views and a 2 to 3-minute walk down to the sandy shoreline.",
    image: "/images/resort/surroundings/resort-beach-view-01.webp",
    alt: "View of Puri Sea Beach and coastal palm trees from Annapurna Resort by PML",
    href: "/gallery",
  },
  {
    category: "Atmosphere",
    title: "Evening Courtyard Serenity",
    description:
      "Return from temple darshan or evening beach walks to a calm, lantern-lit residential courtyard setting in Baliapanda.",
    image: "/images/resort-cta.webp",
    alt: "Twilight courtyard pathway at Annapurna Resort by PML in Puri",
    href: "/gallery",
  },
  {
    category: "Location",
    title: "Behind Puri Lighthouse",
    description:
      "Tucked on Himmat Singh Park Lane near Prachi Chowk—away from main-road congestion yet minutes from Puri landmarks.",
    image: "/images/hero-resort-desktop.webp",
    alt: "Coastal architecture and palm courtyard at Annapurna Resort by PML",
    href: "/contact",
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Prime Beachside Access",
    description:
      "Located on Himmat Singh Park Lane behind the Puri Lighthouse, placing Puri Sea Beach within a 2–3 minute walk.",
  },
  {
    title: "Courteous & Helpful Staff",
    description:
      "Guests consistently appreciate our polite front-desk team and responsive room service for a stress-free stay.",
  },
  {
    title: "Essential Modern Comforts",
    description:
      "Reliable Wi-Fi, 24-hour front desk assistance, power backup, CCTV security, and in-room dining options.",
  },
  {
    title: "Ideal Base for Puri",
    description:
      "Close to Prachi Chowk and roughly 2 km from Sri Jagannath Temple, making both beach leisure and temple visits effortless.",
  },
  {
    title: "Quiet Baliapanda Setting",
    description:
      "Set inside a peaceful residential housing board colony away from crowded main-road traffic noise.",
  },
  {
    title: "Direct 24/7 Enquiry",
    description:
      "Reach our Puri front desk directly by phone or WhatsApp for clear availability and arrival guidance.",
  },
] as const;

export const NEARBY_ATTRACTIONS = [
  {
    name: "Puri Sea Beach (Golden Beach)",
    distance: "~100–200 m (2–3 min walk)",
    description: "Clean sandy shoreline on the Bay of Bengal ideal for sunrise and evening walks.",
  },
  {
    name: "Puri Lighthouse",
    distance: "Adjacent (Backside)",
    description: "Iconic coastal landmark right beside Himmat Singh Park Lane in Baliapanda.",
  },
  {
    name: "Prachi Chowk",
    distance: "Nearby",
    description: "Local junction connecting Baliapanda to Puri's main markets and transit routes.",
  },
  {
    name: "Sri Jagannath Temple",
    distance: "~2 km",
    description: "One of India's sacred Char Dham pilgrimage sites in the heart of Puri.",
  },
  {
    name: "Puri Railway Station",
    distance: "Easy Auto / Cab Access",
    description: "Directly reachable via Prachi Chowk with readily available local autos and cabs.",
  },
  {
    name: "Marine Drive Coastal Route",
    distance: "Short Coastal Drive",
    description: "Scenic coastal stretch connecting Puri toward Chandrabhaga and Konark.",
  },
] as const;

export const GUEST_IMPRESSIONS = [
  {
    tag: "Beach Access",
    title: "2–3 Min Walk to Beach",
    description:
      "Guests consistently highlight the effortless walking distance to Puri Sea Beach and Golden Beach for morning and evening strolls.",
  },
  {
    tag: "Staff & Service",
    title: "Polite & Helpful Staff",
    description:
      "Visitors frequently appreciate the courteous front desk team and attentive room service throughout their stay.",
  },
  {
    tag: "Atmosphere",
    title: "Peaceful Coastal Setting",
    description:
      "Travellers value the quiet Baliapanda surroundings behind the Puri Lighthouse away from main-road bustle.",
  },
  {
    tag: "Guest Rooms",
    title: "Clean & Comfortable Rooms",
    description:
      "Families and leisure guests note practical, well-maintained rooms with everyday essentials like TV, geyser, and kettle.",
  },
  {
    tag: "Connectivity",
    title: "Convenient Temple Access",
    description:
      "Pilgrims appreciate being roughly 2 km from Sri Jagannath Temple with easy local auto-rickshaw connectivity.",
  },
  {
    tag: "Dining & Value",
    title: "In-Room Dining & Value",
    description:
      "Guests note convenient food availability, in-room dining options, and dependable value for a Puri coastal stay.",
  },
] as const;

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "Exterior" | "Interiors" | "Property" | "Surroundings";
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "resort-building",
    src: "/images/resort/exterior/resort-exterior-01.webp",
    alt: "Annapurna Resort by PML building exterior and entrance sign in Baliapanda, Puri",
    title: "Resort Building & Entrance",
    category: "Exterior",
    caption: "Actual exterior view of Annapurna Resort on Himmat Singh Park Lane, Baliapanda.",
  },
  {
    id: "resort-ac-room",
    src: "/images/resort/rooms/resort-room-01.webp",
    alt: "Clean AC guest room with double bed at Annapurna Resort by PML",
    title: "AC Guest Room Interior",
    category: "Interiors",
    caption: "Clean, well-kept AC room with fresh bedding, window ventilation, and essentials.",
  },
  {
    id: "resort-beach-view",
    src: "/images/resort/surroundings/resort-beach-view-01.webp",
    alt: "Puri Sea Beach and Bay of Bengal coastal view from Annapurna Resort by PML",
    title: "Bay of Bengal View",
    category: "Surroundings",
    caption: "Direct view toward Puri Golden Beach, just a 2 to 3-minute walk from our gate.",
  },
  {
    id: "exterior",
    src: "/images/gallery/resort-exterior.webp",
    alt: "Annapurna Resort by PML coastal facade and courtyard concept",
    title: "Coastal Facade & Courtyard",
    category: "Exterior",
    caption: "Peaceful coastal setting situated behind the Puri Lighthouse.",
  },
  {
    id: "interior",
    src: "/images/gallery/resort-interior.webp",
    alt: "Guest room interior seating and comfort atmosphere",
    title: "Guest Room Comfort",
    category: "Interiors",
    caption: "Practical family-friendly accommodation with TV, geyser, and electric kettle.",
  },
  {
    id: "property",
    src: "/images/gallery/resort-property.webp",
    alt: "Landscaped walkway and courtyard at Annapurna Resort by PML",
    title: "Property Grounds & Walkways",
    category: "Property",
    caption: "Calm residential pathways offering a relaxed atmosphere in Puri.",
  },
  {
    id: "surroundings",
    src: "/images/gallery/resort-surroundings.webp",
    alt: "Puri Sea Beach Golden Beach shoreline steps from Annapurna Resort by PML",
    title: "Puri Golden Beach Shoreline",
    category: "Surroundings",
    caption: "Morning coastline on the Bay of Bengal within 100–200 metres.",
  },
  {
    id: "evening-courtyard",
    src: "/images/resort-cta.webp",
    alt: "Twilight lantern-lit courtyard walkway at Annapurna Resort by PML",
    title: "Twilight Courtyard Walkway",
    category: "Property",
    caption: "Quiet evening ambiance with warm walkway lighting in Baliapanda.",
  },
  {
    id: "coastal-facade",
    src: "/images/hero-resort-desktop.webp",
    alt: "Main coastal facade and palm-lined grounds at Annapurna Resort by PML",
    title: "Palm-Lined Coastal Setting",
    category: "Exterior",
    caption: "Breezy coastal architecture located behind the iconic Puri Lighthouse.",
  },
  {
    id: "resort-night-facade",
    src: "/images/resort/rooms/3d8e9ca0-75d2-4249-91f0-04172d74f3e1.webp",
    alt: "Illuminated night exterior facade and glowing Annapurna Resort sign in Puri",
    title: "Evening Resort Facade",
    category: "Exterior",
    caption: "Warmly lit building exterior and entrance welcoming guests after dusk.",
  },
  {
    id: "deluxe-ac-room-blue",
    src: "/images/resort/rooms/030e08d6-c106-468e-9ef0-8f99b4c0daf0.webp",
    alt: "AC double guest room with wall-mounted television, dressing mirror, and blue bed runner at Annapurna Resort by PML",
    title: "Deluxe AC Double Room",
    category: "Interiors",
    caption: "Spacious AC bedroom featuring crisp white linens, wall-mounted TV, and dressing mirror.",
  },
  {
    id: "deluxe-ac-room-front",
    src: "/images/resort/rooms/93e2f195-12a2-41d8-97a6-a125562cea49.webp",
    alt: "Front view of AC double guest room with upholstered headboard and vanity dresser",
    title: "AC Room & Vanity Area",
    category: "Interiors",
    caption: "Clean, well-lit room with dark wood furnishings, bedside telephone, and AC.",
  },
  {
    id: "deluxe-ac-room-tv",
    src: "/images/resort/rooms/c49e6a9e-1779-462a-810b-9f301762ce6c.webp",
    alt: "AC guest room interior showing flat-screen TV, curtained window, and double bed",
    title: "Room Entertainment & AC",
    category: "Interiors",
    caption: "Comfortable guest room equipped with flat-screen television and window air conditioning.",
  },
  {
    id: "coastal-ac-room-teal",
    src: "/images/resort/rooms/a0af7af9-9880-481d-acbd-aeaa43dc7df7.webp",
    alt: "AC bedroom with teal bed runner, open window, dressing mirror, and seating",
    title: "Breezy AC Guest Room",
    category: "Interiors",
    caption: "Air-conditioned room with open window ventilation and crisp cotton bedding.",
  },
  {
    id: "classic-ac-room-teal",
    src: "/images/resort/rooms/d666de4d-96c0-4802-bf24-bc6a411f942a.webp",
    alt: "Guest bedroom with teal bed runner, ottoman bench, and draped window curtains",
    title: "Classic Guest Suite",
    category: "Interiors",
    caption: "Peaceful bedroom setup with cushioned bench, side table, and full-length curtains.",
  },
  {
    id: "sunlit-teal-room",
    src: "/images/resort/rooms/dfff0a42-be1d-4913-8a6f-bf678dfdf78f.webp",
    alt: "Sunlit AC guest room with teal pillows, glass coffee table, and coastal window view",
    title: "Sunlit Double Bedroom",
    category: "Interiors",
    caption: "Natural daylight filtering through grilled windows with a glass-top coffee table.",
  },
  {
    id: "family-room-settee",
    src: "/images/resort/rooms/202008141231082860-b86c03f4-3dc0-440c-85f6-f9dad5b05213.webp",
    alt: "Guest bedroom with double bed, cushioned lounge settee sofa, and dressing mirror",
    title: "Family Room with Lounge Sofa",
    category: "Interiors",
    caption: "Extra seating with a comfortable settee sofa and attached washroom access.",
  },
  {
    id: "reception-front-desk",
    src: "/images/resort/rooms/9767a278-ce9c-4593-a12b-9700b48818e1.webp",
    alt: "24-hour front desk reception counter and guest waiting lounge at Annapurna Resort by PML",
    title: "24-Hour Front Desk & Lobby",
    category: "Property",
    caption: "Welcoming reception desk and lounge seating for round-the-clock guest assistance.",
  },
  {
    id: "resort-dining-room",
    src: "/images/resort/rooms/0e917b91-14a6-436e-a8b2-c265ab2eb20d.avif",
    alt: "Air-conditioned resort dining room with wooden ceiling and set dining tables",
    title: "Air-Conditioned Dining Room",
    category: "Property",
    caption: "Clean indoor dining space with warm lighting and comfortable group seating.",
  },
  {
    id: "dining-hall-seating",
    src: "/images/resort/rooms/c3d4c8ae-ad4d-42eb-b0de-651312726e2a.avif",
    alt: "Resort dining area with prepared place settings and service counter",
    title: "Guest Dining & Meal Service",
    category: "Property",
    caption: "Freshly arranged dining tables for families and travellers staying at the resort.",
  },
  {
    id: "family-dining-space",
    src: "/images/resort/rooms/c429422c-42d1-42a1-95b5-0f5a53ada755.avif",
    alt: "Wide view of the resort dining hall with multiple tables and wall fans",
    title: "Spacious Family Dining Hall",
    category: "Property",
    caption: "Well-ventilated dining hall supporting convenient resort meals and room service.",
  },
  {
    id: "resort-corridor-bright",
    src: "/images/resort/rooms/4b0fbac2dd8111eaaa8e0242ac110002.webp",
    alt: "Clean tiled guest floor corridor with natural window light at Annapurna Resort by PML",
    title: "Clean Guest Floor Corridor",
    category: "Property",
    caption: "Well-lit, tidy guest room hallway with common-area CCTV surveillance.",
  },
  {
    id: "resort-corridor-rooms",
    src: "/images/resort/rooms/a8d5a8f5-10f9-48a0-82e5-a0c9ede2e731.webp",
    alt: "Upper-floor tiled walkway between guest rooms with secure dark wood doors",
    title: "Upper-Floor Room Passage",
    category: "Property",
    caption: "Quiet residential room wing leading to clean AC and Non-AC accommodations.",
  },
  {
    id: "window-beach-horizon",
    src: "/images/resort/rooms/552e654addfd11eaa59e0242ac110003.webp",
    alt: "View of Bay of Bengal ocean waves and coconut palms seen through a resort window",
    title: "Window View of Puri Sea Beach",
    category: "Surroundings",
    caption: "Refreshing Bay of Bengal shoreline and palm treeline visible moments from the resort.",
  },
];

export const HOME_FAQS = [
  {
    question: "Where is Annapurna Resort by PML located in Puri?",
    answer:
      "We are located at 118, Himmat Singh Park Lane, Backside of Lighthouse, near Prachi Chowk, Baliapanda Housing Board Colony, Puri, Odisha 752001.",
  },
  {
    question: "How far is the resort from Puri Sea Beach (Golden Beach)?",
    answer:
      "Puri Sea Beach is approximately 100 to 200 metres away—about a 2 to 3-minute walk from the resort.",
  },
  {
    question: "How far is Sri Jagannath Temple from Annapurna Resort by PML?",
    answer:
      "Sri Jagannath Temple is roughly 2 km from the resort, easily reachable by auto-rickshaw or local cab.",
  },
  {
    question: "What essential amenities are provided during the stay?",
    answer:
      "Rooms and property facilities include Wi-Fi, television, electric kettle, geyser, 24-hour front desk support, power backup, CCTV surveillance, and in-room dining options.",
  },
  {
    question: "How can I book a room or enquire about availability?",
    answer:
      "You can call us directly on +91 90318 62064, message us on WhatsApp using the booking buttons on this site, or submit an enquiry on our Contact page.",
  },
];

export const ABOUT_FAQS = [
  {
    question: "Who is Annapurna Resort by PML ideal for?",
    answer:
      "Our resort is well suited for families, couples, pilgrims visiting Sri Jagannath Temple, and leisure travellers seeking a quiet stay near Puri Golden Beach.",
  },
  {
    question: "Is the front desk open 24 hours?",
    answer:
      "Yes, we provide 24-hour front desk and lobby assistance to support guest arrivals, departures, and local travel queries.",
  },
  {
    question: "Is food available at the resort?",
    answer:
      "Yes, guests have access to food options and convenient in-room dining during their stay.",
  },
  {
    question: "What security and backup facilities are available?",
    answer:
      "The property maintains 24-hour front desk presence, CCTV surveillance in common areas, and power backup for uninterrupted comfort.",
  },
];

export const GALLERY_FAQS = [
  {
    question: "Do the gallery photographs represent the resort's coastal setting?",
    answer:
      "Yes, our gallery showcases the resort's coastal architecture, guest room interiors, courtyard pathways, and the nearby Puri Golden Beach shoreline.",
  },
  {
    question: "Can I walk to the beach shown in the surroundings gallery?",
    answer:
      "Yes, Puri Sea Beach is just 100–200 metres from our gate on Himmat Singh Park Lane.",
  },
  {
    question: "How can I request specific room photos or availability for my dates?",
    answer:
      "Reach out to our front desk via WhatsApp or call +91 90318 62064 and our team will gladly share current room availability.",
  },
];

export const CONTACT_FAQS = [
  {
    question: "How can I book a stay at Annapurna Resort?",
    answer:
      "You can fill out the stay enquiry form on this page to send your dates directly via WhatsApp, message us on WhatsApp anytime, or call our 24-hour front desk on +91 90318 62064.",
  },
  {
    question: "How can I enquire about room availability?",
    answer:
      "Share your check-in and check-out dates, guest count, and number of rooms through our WhatsApp enquiry form or call +91 90318 62064 for prompt availability confirmation.",
  },
  {
    question: "Can I contact the resort through WhatsApp?",
    answer:
      "Yes. Both our enquiry form and the WhatsApp buttons across this website connect directly to our verified front desk WhatsApp number (+91 90318 62064) on mobile or WhatsApp Web.",
  },
  {
    question: "Where is Annapurna Resort located?",
    answer:
      "We are located at 118, Himmat Singh Park Lane, Backside of Lighthouse, Near Prachi Chowk, Baliapanda Housing Board Colony, Puri, Odisha 752001—about a 2 to 3-minute walk from Puri Sea Beach.",
  },
  {
    question: "How can I get directions to the resort?",
    answer:
      "Use the embedded map on this page or click 'Get Directions' to open turn-by-turn Google Maps navigation directly to coordinates 19.7902243, 85.8059492.",
  },
  {
    question: "Can I make a group booking?",
    answer:
      "Yes, select 'Group Booking' in our stay enquiry form with your expected number of guests and rooms, or call +91 90318 62064 to discuss group availability with our front desk.",
  },
  {
    question: "How can I ask about check-in and check-out details?",
    answer:
      "Our front desk operates 24 hours a day. Mention any early arrival or late departure preferences in the Special Request field or call +91 90318 62064 directly to confirm check-in and check-out timings for your dates.",
  },
];
