import type { Metadata } from "next";
import { ExperienceClient } from "@/components/ExperienceClient";

export const metadata: Metadata = {
  title: "Experience & Packages",
  description:
    "Explore wedding photography, heirloom cinema, multi-day destination coverage, and planning consultation ranges in USD, EUR, GBP, AED, and INR.",
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
