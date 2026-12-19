import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { AppProvider } from "@/components/AppContext";
import {
  CustomCursor,
  EditorialPreloader,
  SmoothScrollProvider,
} from "@/components/MotionPrimitives";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ConciergeWidget } from "@/components/ConciergeWidget";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "luxury wedding photography",
    "destination wedding films",
    "Lake Como wedding photographer",
    "Udaipur palace wedding cinema",
    "Provence wedding photographer",
    "editorial wedding studio",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: SITE.heroSlides[0].src, width: 1600, height: 1066, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [SITE.heroSlides[0].src],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    areaServed: [
      "Italy",
      "France",
      "Greece",
      "United Arab Emirates",
      "India",
      "Indonesia",
      "Maldives",
      "United States",
    ],
    serviceType: [
      "Luxury Wedding Photography",
      "Wedding Cinema & Films",
      "Wedding Planning Consultation",
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[var(--accent-gold)] selection:text-[var(--surface-ivory)]">
        <AppProvider>
          <SmoothScrollProvider>
            {/* Subtle film grain overlay */}
            <div className="film-grain" aria-hidden="true" />
            <EditorialPreloader />
            <CustomCursor />
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
            <CookieBanner />
            <ConciergeWidget />
          </SmoothScrollProvider>
        </AppProvider>
      </body>
    </html>
  );
}
