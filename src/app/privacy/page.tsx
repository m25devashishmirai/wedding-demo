import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, protects, and uses wedding enquiry information.`,
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 bg-[var(--surface-ivory)] min-h-screen">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 space-y-8">
        <p className="eyebrow">Legal & Privacy</p>
        <h1 className="font-display text-5xl font-light text-[var(--ink-primary)]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">Last updated: December 2026</p>

        <div className="space-y-6 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">1. Information We Collect</h2>
            <p>
              When you submit an enquiry via our contact form or our AI wedding concierge, we only store the details you voluntarily provide—such as your names, wedding date or season, destination, guest count, preferred services, approximate budget range, and contact information—after receiving your explicit consent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">2. How We Use It</h2>
            <p>
              Your enquiry is used exclusively to check studio availability, prepare bespoke proposals, coordinate consultation calls, and send your confirmation email. We never sell or share your personal details with third-party marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">3. Cookies & Local Preferences</h2>
            <p>
              We store lightweight browser preferences for your selected language, currency, and cookie consent choice so your experience remains seamless across pages.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">4. Your Rights & Removal Requests</h2>
            <p>
              You may request access to, correction of, or deletion of your enquiry data at any time by writing to{" "}
              <a href={`mailto:${SITE.email}`} className="underline text-[var(--ink-primary)]">
                {SITE.email}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="pt-8 border-t border-[var(--line-subtle)]">
          <Link href="/" className="editorial-link text-xs uppercase tracking-[0.18em]">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
