import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Check date availability, book a consultation call, or message the Maison Éterna concierge team.",
};

export default function ContactPage() {
  return <ContactClient />;
}
