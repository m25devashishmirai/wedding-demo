/**
 * Centralized brand configuration for Maison Éterna.
 * Update this single file to rebrand the studio name, contact info,
 * social handles, and hero media across the entire website.
 */
export const SITE = {
  name: "Maison Éterna",
  shortName: "MÉ",
  tagline: "Timeless Wedding Photography, Cinema & Planning Consultation",
  description:
    "An international luxury wedding photography, film, and planning consultation house crafting editorial heirloom imagery across Italy, France, Greece, Dubai, India, Bali, the Maldives, and New York.",
  foundedYear: 2016,
  studios: ["Paris", "Milan", "Dubai", "Udaipur"],
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "concierge@maisoneterna.com",
  phone: "+33 1 42 68 53 00",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "33142685300",
  whatsappPrefill:
    "Hello Maison Éterna, we would love to enquire about wedding photography and films for our celebration.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  socials: [
    { label: "Instagram", href: "https://instagram.com/maisoneterna" },
    { label: "Pinterest", href: "https://pinterest.com/maisoneterna" },
    { label: "Vimeo", href: "https://vimeo.com/maisoneterna" },
    { label: "Journal", href: "/journal" },
  ],
  stats: [
    { value: 240, suffix: "+", labelKey: "stats.weddings" },
    { value: 28, suffix: "", labelKey: "stats.countries" },
    { value: 10, suffix: "", labelKey: "stats.years" },
    { value: 18, suffix: "", labelKey: "stats.awards" },
  ],
  /**
   * Optional hero video URL (MP4/WebM). Leave empty to use the slow
   * editorial Ken Burns image sequence fallback (zero CLS, instant load).
   */
  heroVideoUrl: "",
  heroSlides: [
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85",
      alt: "Bride and groom embracing beneath sunlit floral arches at a European villa wedding",
      caption: "Villa Balbiano, Lake Como",
    },
    {
      src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=2200&q=85",
      alt: "Intimate golden-hour wedding portrait of couple walking through historic gardens",
      caption: "Château de Tourreau, Provence",
    },
    {
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2200&q=85",
      alt: "Celebratory candlelit wedding reception surrounded by warm florals and champagne",
      caption: "Taj Lake Palace, Udaipur",
    },
  ],
} as const;

export function getWhatsAppUrl(customText?: string): string {
  const message = encodeURIComponent(customText || SITE.whatsappPrefill);
  const digits = SITE.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${message}`;
}
