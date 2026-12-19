import type { Metadata } from "next";
import { PortfolioClient } from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio — Real Weddings & Films",
  description:
    "Explore editorial destination weddings and films across Lake Como, Provence, Udaipur, Santorini, Dubai, and Bali.",
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
