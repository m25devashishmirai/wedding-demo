export interface JournalPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  paragraphs: string[];
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "designing-your-wedding-timeline-around-light",
    title: "Designing Your Wedding Timeline Around Natural Light",
    category: "Planning Notes",
    readTime: "5 min read",
    date: "2026-10-12",
    coverImage:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85",
    coverAlt: "Warm golden hour light illuminating a bride and groom outdoors",
    excerpt:
      "Why shifting a ceremony by forty-five minutes transforms the warmth, mood, and intimacy of every single photograph.",
    paragraphs: [
      "The difference between harsh, squinty vows and luminous, sculptural portraiture is rarely the camera—it is timing. When we review a venue, we map the sun’s arc across limestone walls, courtyard trees, and dining terraces long before finalizing the run of show.",
      "For European summer weddings, we recommend beginning ceremonies roughly ninety minutes before sunset. Guests stay comfortably cool, shadows elongate gracefully, and cocktail hour effortlessly glides into golden hour.",
      "For multi-day cultural celebrations, protecting twenty unhurried minutes between wardrobe changes lets us capture quiet family portraits without ever pulling you away from your guests.",
    ],
  },
  {
    slug: "digital-and-analog-film-pairing",
    title: "Why We Still Carry Medium-Format Film & Super 8",
    category: "Craft & Cinema",
    readTime: "4 min read",
    date: "2026-09-04",
    coverImage:
      "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1400&q=85",
    coverAlt: "Soft film-inspired bridal veil portrait in window light",
    excerpt:
      "How grain, deliberate pacing, and analog color palettes elevate digital wedding archives into tactile heirlooms.",
    paragraphs: [
      "Film slows the heartbeat of a wedding day. With only twelve frames on a medium-format roll, every press of the shutter becomes a quiet act of intention.",
      "Paired with reliable digital coverage for low-light dance floors and fast-moving rituals, analog stills and Super 8 reels weave unmistakable warmth and nostalgia throughout your final story.",
    ],
  },
  {
    slug: "planning-a-three-day-destination-weekend",
    title: "The Art of Pacing a Three-Day Destination Wedding",
    category: "Destinations",
    readTime: "6 min read",
    date: "2026-07-19",
    coverImage:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
    coverAlt: "Long candlelit dinner table prepared for a destination wedding",
    excerpt:
      "Lessons from Lake Como, Provence, and Udaipur on giving guests room to breathe—and creating unforgettable memories.",
    paragraphs: [
      "The most beloved destination weddings balance grand evening crescendos with restful, sun-drenched afternoons. Resist the urge to over-schedule every hour.",
      "Anchor the weekend with an effortless welcome gathering, let the main wedding day unfold cleanly, and close with a slow farewell brunch where guests can truly savor the setting together.",
    ],
  },
  {
    slug: "heirloom-linen-albums-that-endure",
    title: "Curating an Heirloom Linen Album for Generations",
    category: "Heirlooms",
    readTime: "4 min read",
    date: "2026-05-28",
    coverImage:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85",
    coverAlt: "Intimate black-and-white style wedding portrait",
    excerpt:
      "Choosing tactile European linens, matte museum paper, and breathing room over overcrowded spreads.",
    paragraphs: [
      "Screens change every few years; museum-grade cotton rag paper bound in Belgian linen only grows richer with age.",
      "When sequencing your album, we treat each spread like an art book—generous ivory margins, deliberate pacing, and silent visual pauses that let emotion resonate.",
    ],
  },
];
