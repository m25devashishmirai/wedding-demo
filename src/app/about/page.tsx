import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TEAM, AWARDS, PRESS_LOGOS } from "@/data/packages";
import { SITE } from "@/lib/site";
import { ImageMaskReveal, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Meet the photographers, filmmakers, and planning consultants behind Maison Éterna.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-[var(--surface-ivory)]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-20 border-b border-[var(--line-subtle)]">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">The House · Est. {SITE.foundedYear}</p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.05] text-[var(--ink-primary)]">
              Quiet observers of love, light, and belonging.
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              Founded in Paris with creative studios in Milan, Dubai, and Udaipur, {SITE.name} brings fashion-editorial discipline together with documentary warmth. We believe the most unforgettable wedding photographs are the ones you barely noticed being taken.
            </p>
          </Reveal>
        </div>

        {/* Hero Editorial Image */}
        <div className="mt-14">
          <ImageMaskReveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)]">
              <Image
                src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=2000&q=85"
                alt="Editorial sunlit wedding couple portrait captured by Maison Éterna"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </ImageMaskReveal>
        </div>

        {/* Team */}
        <section className="mt-28">
          <Reveal className="max-w-2xl mb-14">
            <p className="eyebrow">The Creative Team</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
              Partners in craft and calm.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TEAM.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.08}>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)]">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
                  {member.role} · {member.base}
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-light text-[var(--ink-primary)]">
                  {member.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {member.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section className="mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-[var(--line-subtle)] pt-20">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Recognition</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
              Honors & Features
            </h2>
          </Reveal>
          <div className="lg:col-span-8 divide-y divide-[var(--line-subtle)]">
            {AWARDS.map((award) => (
              <div
                key={award.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5"
              >
                <div>
                  <h3 className="font-display text-2xl font-light text-[var(--ink-primary)]">
                    {award.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">{award.org}</p>
                </div>
                <span className="font-display text-xl text-[var(--accent-gold-deep)]">
                  {award.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Press Strip */}
        <section className="mt-20 rounded-[var(--radius-md)] bg-[var(--surface-cream)] p-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--ink-muted)] mb-6">
            Published Globally In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PRESS_LOGOS.map((p) => (
              <span
                key={p}
                className="font-display text-sm sm:text-base tracking-[0.18em] text-[var(--ink-secondary)]"
              >
                {p}
              </span>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/contact"
              className="editorial-link text-xs uppercase tracking-[0.18em] text-[var(--ink-primary)]"
            >
              Start a conversation <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
