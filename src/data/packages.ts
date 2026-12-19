export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  startingUSD: number;
  maxRangeUSD: number;
  duration: string;
  team: string;
  idealFor: string;
  highlights: string[];
  featured?: boolean;
}

export const PACKAGES: PackageItem[] = [
  {
    id: "signature-photo",
    name: "Signature Photography",
    tagline: "Editorial stills in digital & analog film",
    startingUSD: 8500,
    maxRangeUSD: 14000,
    duration: "Up to 10 hours · Single day",
    team: "2 Photographers",
    idealFor: "Intimate destination weddings & classic single-day celebrations",
    highlights: [
      "Full coverage from morning preparations to dance floor",
      "Optional 35mm & medium-format 120 film rolls",
      "Curated 7-day sneak peek gallery",
      "650+ hand-edited high-resolution heirloom images",
      "Private online gallery with archival print store",
    ],
  },
  {
    id: "heirloom-duo",
    name: "Photo & Cinema Duo",
    tagline: "Our most commissioned creative union",
    startingUSD: 16500,
    maxRangeUSD: 26000,
    duration: "Up to 12 hours + Welcome event",
    team: "2 Photographers · 2 Filmmakers",
    idealFor: "Couples seeking cohesive still imagery and cinema from one studio",
    featured: true,
    highlights: [
      "Unified art direction across stills and motion",
      "3–5 minute cinematic highlight film + full speeches & ceremony",
      "Optional Super 8 analog reel for nostalgic texture",
      "Light-first timeline consultation with your planner",
      "7-day photo preview & archival linen album design credit",
    ],
  },
  {
    id: "destination-weekend",
    name: "Multi-Day Destination Weekend",
    tagline: "Complete editorial archive for 2 to 4 days",
    startingUSD: 24000,
    maxRangeUSD: 42000,
    duration: "2–4 days · Unlimited hours",
    team: "6-Person Photo & Cinema Unit",
    idealFor: "South Asian, Middle Eastern & European multi-event destination weekends",
    highlights: [
      "Welcome dinner, mehndi, sangeet, ceremony, reception & brunch",
      "Dedicated producer & lighting director on site",
      "Feature-length documentary film (18–25 min) + teaser reel",
      "Priority 48-hour press & family highlights selection",
      "Two handcrafted Italian linen heirloom albums",
    ],
  },
  {
    id: "planning-consultation",
    name: "Planning & Creative Consultation",
    tagline: "Calm direction before the celebration begins",
    startingUSD: 4500,
    maxRangeUSD: 11000,
    duration: "6–18 months advisory",
    team: "Lead Creative Director",
    idealFor: "Couples seeking visual cohesion, venue advice & planner curation",
    highlights: [
      "Destination & venue light-feasibility reviews",
      "Bespoke aesthetic direction & floral/lighting mood deck",
      "Introductions to vetted international planners & florists",
      "Minute-by-minute editorial timeline architecture",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Enquiry",
    description:
      "Share your date, destination, guest count, and vision through our concierge or enquiry form. We reply personally within 24 hours.",
  },
  {
    step: "02",
    title: "Consultation",
    description:
      "Meet our Creative Director over video for 30 minutes to explore full real-wedding galleries, discuss rhythm, and confirm fit.",
  },
  {
    step: "03",
    title: "Planning & Light Design",
    description:
      "We collaborate with your planner months ahead to shape golden-hour portraits, spatial framing, and effortless transitions.",
  },
  {
    step: "04",
    title: "The Wedding Weekend",
    description:
      "Quiet, intuitive presence from morning espresso to midnight confetti—capturing grandeur alongside unguarded warmth.",
  },
  {
    step: "05",
    title: "Delivery & Heirlooms",
    description:
      "Receive a curated preview within 7 days, your complete gallery and cinema within 8–10 weeks, and bespoke archival linen albums.",
  },
];

export const FAQS = [
  {
    question: "How far in advance should we enquire?",
    answer:
      "Because we accept only eighteen commissions annually, most couples reach out 9 to 18 months ahead. We do reserve two intimate dates each season for shorter-notice elopements.",
  },
  {
    question: "How are international travel fees calculated?",
    answer:
      "Travel, accommodation, and local transfers are quoted transparently at cost once your venue and schedule are confirmed—with zero hidden destination markups.",
  },
  {
    question: "Do you capture analog film and Super 8?",
    answer:
      "Yes. Medium-format 120 film, 35mm stills, and Super 8 motion reels can be woven into any photography or cinema collection for luminous grain and timeless texture.",
  },
  {
    question: "Can you cover multi-day cultural weddings?",
    answer:
      "Deeply and fluently. Our teams regularly travel for Indian, Arab, Persian, Jewish, East Asian, and multi-faith celebrations across multiple venues and rituals.",
  },
  {
    question: "What is your booking and payment schedule?",
    answer:
      "A 35% retainer secures your date exclusively. The remaining balance is divided across two simple milestones before the wedding weekend.",
  },
  {
    question: "When will we receive our photographs and film?",
    answer:
      "A curated preview arrives within 7 days of your celebration. Your complete edited gallery and cinema archive are delivered within 8 to 10 weeks.",
  },
];

export const PRESS_LOGOS = [
  "VOGUE WEDDINGS",
  "HARPER’S BAZAAR BRIDE",
  "OVER THE MOON",
  "STYLE ME PRETTY",
  "MARTHA STEWART WEDDINGS",
  "THE LANE",
];

export const TESTIMONIALS = [
  {
    quote:
      "Maison Éterna made us feel entirely at ease. Every single frame feels serene, honest, and impossibly editorial—like our weekend was lifted straight from cinema.",
    author: "Elena & Matteo",
    location: "Villa Balbiano, Lake Como",
  },
  {
    quote:
      "Across four days and five ceremonies in Udaipur, their team carried remarkable calm and cultural sensitivity. Our families still cry watching the film.",
    author: "Ananya & Kabir",
    location: "Taj Lake Palace, Udaipur",
  },
  {
    quote:
      "From advising our planner on sunset light to delivering a breath-taking gallery in record time, they exceeded every expectation we held.",
    author: "Camille & Julien",
    location: "Château de Tourreau, Provence",
  },
];

export const TEAM = [
  {
    name: "Clara Moreau",
    role: "Founder & Lead Photographer",
    base: "Paris & Milan",
    bio: "Trained in fine-art editorial portraiture, Clara founded Maison Éterna to unite fashion-house composition with deeply human wedding storytelling.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Rohan Mehta",
    role: "Director of Cinema",
    base: "Dubai & Udaipur",
    bio: "A former documentary filmmaker whose Super 8 and digital narratives emphasize sound design, family voices, and poetic pacing.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Lina Haddad",
    role: "Head of Client Experience & Consultation",
    base: "Paris & Dubai",
    bio: "Fluent in English, French, and Arabic, Lina guides international couples and planners through timelines, travel logistics, and calm creative direction.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
  },
];

export const AWARDS = [
  { year: "2026", title: "Vogue Weddings Top Global Studios", org: "Condé Nast" },
  { year: "2025", title: "Best Destination Wedding Film", org: "International Wedding Cinema Guild" },
  { year: "2025", title: "Harper’s Bazaar Bride A-List", org: "Harper’s Bazaar" },
  { year: "2024", title: "Editorial Photographer of the Year", org: "Over The Moon Honors" },
];
