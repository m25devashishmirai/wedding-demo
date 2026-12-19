export type WeddingStyle = "Classic" | "Boho" | "Minimal" | "Traditional";
export type CoverageType = "Photo" | "Film" | "Photo & Film";

export interface WeddingStory {
  slug: string;
  couple: string;
  title: string;
  location: string;
  country: string;
  venue: string;
  date: string;
  season: string;
  guestCount: number;
  style: WeddingStyle;
  coverageType: CoverageType;
  featured: boolean;
  coverImage: string;
  coverAlt: string;
  filmPoster: string;
  filmDuration: string;
  excerpt: string;
  storyParagraphs: string[];
  events: string[];
  gallery: { src: string; alt: string; aspect?: "portrait" | "landscape" }[];
  vendors: { role: string; name: string }[];
  quote: { text: string; author: string };
}

/**
 * Placeholder editorial wedding stories using high-resolution royalty-free
 * Unsplash photography. Replace image URLs and copy directly in this file.
 */
export const WEDDINGS: WeddingStory[] = [
  {
    slug: "elena-and-matteo-lake-como",
    couple: "Elena & Matteo",
    title: "Lakeside Vows at Villa Balbiano",
    location: "Lake Como",
    country: "Italy",
    venue: "Villa Balbiano",
    date: "2026-06-14",
    season: "Summer",
    guestCount: 110,
    style: "Classic",
    coverageType: "Photo & Film",
    featured: true,
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85",
    coverAlt: "Elena and Matteo embracing beneath floral arches on Lake Como",
    filmPoster:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1600&q=85",
    filmDuration: "04:18",
    excerpt:
      "Three sunlit days of Riva boat arrivals, cypress-lined vows, and a candlelit garden banquet overlooking the water.",
    storyParagraphs: [
      "Elena and Matteo envisioned a celebration that felt like an Italian summer film — unhurried mornings in silk robes, the hum of vintage wooden boats across glassy water, and an intimate dinner beneath hundreds of tapered beeswax candles.",
      "We worked alongside their Milanese planner six months prior to shift the ceremony forty minutes later so the courtyard bathed in honeyed backlight just as Elena stepped down the limestone terrace.",
      "Shot on medium-format digital alongside four rolls of Kodak Portra 400 and a Super 8 reel, the resulting archive pairs architectural stillness with raw laughter during midnight espresso martinis.",
    ],
    events: ["Welcome Riva Cruise", "Villa Ceremony", "Candlelit Dinner", "Lakefront Afterparty"],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
        alt: "Ceremony portrait beneath white florals at Villa Balbiano",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=85",
        alt: "Bride adjusting silk veil in soft window light",
        aspect: "portrait",
      },
      {
        src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85",
        alt: "Couple holding hands during sunset portrait walk",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
        alt: "Long candlelit reception table styled with ivory linen and garden roses",
        aspect: "landscape",
      },
    ],
    vendors: [
      { role: "Planner", name: "Atelier Luce Milano" },
      { role: "Florals", name: "Fiori di Como" },
      { role: "Gown", name: "Danielle Frankel" },
      { role: "Catering", name: "Da Vittorio Banqueting" },
    ],
    quote: {
      text: "They somehow stayed invisible all weekend yet gave us frames that feel straight out of a cinema archive we will pass to our grandchildren.",
      author: "Elena & Matteo",
    },
  },
  {
    slug: "camille-and-julien-provence",
    couple: "Camille & Julien",
    title: "Golden Stone & Lavender in Provence",
    location: "Provence",
    country: "France",
    venue: "Château de Tourreau",
    date: "2026-07-22",
    season: "Summer",
    guestCount: 85,
    style: "Boho",
    coverageType: "Photo & Film",
    featured: true,
    coverImage:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=85",
    coverAlt: "Camille and Julien walking hand in hand through warm Provençal gardens",
    filmPoster:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=85",
    filmDuration: "03:52",
    excerpt:
      "Organic olive-branch tablescapes, jazz beneath plane trees, and a warm Provençal breeze carrying laughter until dawn.",
    storyParagraphs: [
      "Set among quiet vineyards in southern France, Camille and Julien gathered eighty-five closest friends for a long weekend anchored in simplicity, natural linen, and seasonal Provençal cuisine.",
      "Every portrait unfolded softly between real moments — aperitifs in the courtyard, handwritten vows read in French and English, and barefoot dancing under warm string lights.",
    ],
    events: ["Courtyard Aperitif", "Garden Ceremony", "Long-Table Feast", "Jazz Afterparty"],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1400&q=85",
        alt: "Golden hour walk through the château grounds",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
        alt: "Couple silhouette at dusk beneath olive trees",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
        alt: "Intimate embrace in natural sunlit courtyard",
        aspect: "portrait",
      },
    ],
    vendors: [
      { role: "Planner", name: "Maison Azur Events" },
      { role: "Florals", name: "Atelier Sauge" },
      { role: "Stationery", name: "Papier Étoile" },
    ],
    quote: {
      text: "Every frame smells of warm stone, rosemary, and summer light. Truly effortless direction.",
      author: "Camille & Julien",
    },
  },
  {
    slug: "ananya-and-kabir-udaipur",
    couple: "Ananya & Kabir",
    title: "Royal Heritage Over Lake Pichola",
    location: "Udaipur",
    country: "India",
    venue: "Taj Lake Palace",
    date: "2026-11-18",
    season: "Autumn",
    guestCount: 240,
    style: "Traditional",
    coverageType: "Photo & Film",
    featured: true,
    coverImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85",
    coverAlt: "Ananya and Kabir in heritage royal attire during their Udaipur celebration",
    filmPoster:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85",
    filmDuration: "06:05",
    excerpt:
      "Four luminous days spanning marigold mehndi mornings, a lakeside sangeet, royal pheras at twilight, and brass-band warmth.",
    storyParagraphs: [
      "Ananya and Kabir brought together families from London, Mumbai, and Singapore for a four-day palace celebration honoring heritage without sacrificing quiet editorial elegance.",
      "Our six-person photo and cinema unit documented every ritual — from delicate henna details and tearful family blessings to the electric choreography of the sangeet night reflected across Lake Pichola.",
    ],
    events: ["Marigold Mehndi", "Lakeside Sangeet", "Haldi Morning", "Sunset Pheras", "Black-Tie Reception"],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=85",
        alt: "Editorial portrait of bride and groom in traditional attire",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
        alt: "Sparkling evening celebration toast with family and friends",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
        alt: "Opulent reception styling glowing in candlelight",
        aspect: "landscape",
      },
    ],
    vendors: [
      { role: "Planner", name: "Royal Loom Celebrations" },
      { role: "Couture", name: "Sabyasachi & Manish Malhotra" },
      { role: "Design", name: "Devika & Co." },
    ],
    quote: {
      text: "They understood every cultural nuance and still delivered galleries that belong inside Vogue India.",
      author: "Ananya & Kabir",
    },
  },
  {
    slug: "sofia-and-nikos-santorini",
    couple: "Sofia & Nikos",
    title: "Cliffside Minimalism in the Aegean",
    location: "Santorini",
    country: "Greece",
    venue: "Canaves Oia Epitome",
    date: "2026-09-05",
    season: "Autumn",
    guestCount: 62,
    style: "Minimal",
    coverageType: "Photo",
    featured: true,
    coverImage:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=85",
    coverAlt: "Minimalist bride and groom portrait against sunlit Mediterranean architecture",
    filmPoster:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=85",
    filmDuration: "03:20",
    excerpt:
      "Whitewashed geometry, crisp linen tailoring, and soft caldera light melting into an intimate seafood feast by the sea.",
    storyParagraphs: [
      "Inspired by sculptural Cycladic minimalism, Sofia and Nikos kept their floral palette strictly to white cosmos and wild olive branches so the architecture and deep Aegean horizon remained the centerpiece.",
    ],
    events: ["Catamaran Welcome", "Caldera Vows", "Seafront Dinner"],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85",
        alt: "Minimal bridal portrait glowing in Aegean sun",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
        alt: "Quiet embrace overlooking coastal horizon",
        aspect: "portrait",
      },
    ],
    vendors: [
      { role: "Planner", name: "Aegean Atelier" },
      { role: "Florals", name: "Kalypso Studio" },
    ],
    quote: {
      text: "Pure calm from start to finish. We felt completely present every second.",
      author: "Sofia & Nikos",
    },
  },
  {
    slug: "maya-and-omar-dubai",
    couple: "Maya & Omar",
    title: "Desert Twilight & Architectural Grace",
    location: "Dubai",
    country: "UAE",
    venue: "Bulgari Resort Dubai",
    date: "2026-02-12",
    season: "Winter",
    guestCount: 180,
    style: "Classic",
    coverageType: "Film",
    featured: false,
    coverImage:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85",
    coverAlt: "Candlelit evening reception atmosphere in Dubai",
    filmPoster:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85",
    filmDuration: "05:10",
    excerpt:
      "An editorial black-tie soirée framed by warm limestone arches, oud melodies, and sweeping marina views.",
    storyParagraphs: [
      "Blending Emirati hospitality with Italian architectural serenity, Maya and Omar welcomed 180 guests from across the Gulf and Europe for an evening of live strings, bespoke scenting, and couture fashion.",
    ],
    events: ["Private Nikah", "Cocktail Hour", "Grand Ballroom Reception"],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
        alt: "Evening toast inside candlelit reception",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
        alt: "Architectural floral dining table in Dubai",
        aspect: "landscape",
      },
    ],
    vendors: [
      { role: "Planner", name: "Maison Mirage Dubai" },
      { role: "Florals", name: "Verve Botanica" },
    ],
    quote: {
      text: "Our wedding film gave our parents goosebumps for three days straight.",
      author: "Maya & Omar",
    },
  },
  {
    slug: "chloe-and-ethan-bali",
    couple: "Chloe & Ethan",
    title: "Tropical Silence on the Uluwatu Cliffs",
    location: "Bali",
    country: "Indonesia",
    venue: "Alila Villas Uluwatu",
    date: "2026-08-29",
    season: "Summer",
    guestCount: 70,
    style: "Boho",
    coverageType: "Photo & Film",
    featured: false,
    coverImage:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=85",
    coverAlt: "Chloe and Ethan framed against dramatic twilight skies in Uluwatu",
    filmPoster:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1600&q=85",
    filmDuration: "04:02",
    excerpt:
      "Ocean mist, sculptural teak pavilions, and barefoot sunset vows overlooking the Indian Ocean.",
    storyParagraphs: [
      "Seeking warmth and stillness far from London, Chloe and Ethan celebrated with seventy loved ones perched high above the Indian Ocean with live acoustic guitars and Balinese lanterns.",
    ],
    events: ["Beach Welcome Drinks", "Cliffside Vows", "Oceanfront Dinner"],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
        alt: "Romantic cliffside dusk portrait",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85",
        alt: "Intimate couple walk in warm ocean light",
        aspect: "landscape",
      },
    ],
    vendors: [
      { role: "Planner", name: "Island Kin Events" },
      { role: "Florals", name: "Botanica Bali" },
    ],
    quote: {
      text: "They captured the quiet magic between all the big moments.",
      author: "Chloe & Ethan",
    },
  },
];

export interface DestinationPin {
  id: string;
  name: string;
  region: string;
  coordinates: { x: number; y: number }; // Percentage coordinates on our stylized world map
  seasonBest: string;
  weddingsCount: number;
  highlight: string;
}

export const DESTINATIONS: DestinationPin[] = [
  {
    id: "new-york",
    name: "New York",
    region: "USA",
    coordinates: { x: 25, y: 36 },
    seasonBest: "May – Oct",
    weddingsCount: 24,
    highlight: "Architectural city black-tie & Hudson Valley estates",
  },
  {
    id: "france",
    name: "France",
    region: "Paris & Provence",
    coordinates: { x: 47, y: 33 },
    seasonBest: "May – Sep",
    weddingsCount: 46,
    highlight: "Château weekends, lavender courtyards & Riviera salons",
  },
  {
    id: "italy",
    name: "Italy",
    region: "Lake Como, Tuscany & Amalfi",
    coordinates: { x: 51, y: 37 },
    seasonBest: "Apr – Oct",
    weddingsCount: 68,
    highlight: "Historic villas, cypress hills & candlelit lemon groves",
  },
  {
    id: "greece",
    name: "Greece",
    region: "Santorini & Athens Riviera",
    coordinates: { x: 55, y: 40 },
    seasonBest: "May – Oct",
    weddingsCount: 29,
    highlight: "Cycladic minimalism & luminous Aegean sunsets",
  },
  {
    id: "dubai",
    name: "Dubai",
    region: "UAE",
    coordinates: { x: 63, y: 48 },
    seasonBest: "Nov – Apr",
    weddingsCount: 31,
    highlight: "Desert dusk luxury, architectural resorts & grand galas",
  },
  {
    id: "india",
    name: "Udaipur & Jaipur",
    region: "India",
    coordinates: { x: 70, y: 50 },
    seasonBest: "Oct – Mar",
    weddingsCount: 38,
    highlight: "Multi-day royal palace heritage & vibrant cultural rituals",
  },
  {
    id: "maldives",
    name: "Maldives",
    region: "Baa Atoll",
    coordinates: { x: 69, y: 63 },
    seasonBest: "Dec – Apr",
    weddingsCount: 14,
    highlight: "Private island elopements & serene barefoot luxury",
  },
  {
    id: "bali",
    name: "Bali",
    region: "Uluwatu & Ubud",
    coordinates: { x: 79, y: 66 },
    seasonBest: "Apr – Oct",
    weddingsCount: 19,
    highlight: "Ocean-cliff sanctuaries & warm tropical minimalism",
  },
];
