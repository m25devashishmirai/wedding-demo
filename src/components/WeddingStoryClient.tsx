"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Play, Sparkles, X } from "lucide-react";
import { WeddingStory } from "@/data/weddings";
import { formatDateLocale } from "@/lib/currency";
import { useApp } from "./AppContext";
import { ImageMaskReveal, Reveal } from "./MotionPrimitives";

export function WeddingStoryClient({ story }: { story: WeddingStory }) {
  const { intlLocale, openConcierge } = useApp();
  const [filmModalOpen, setFilmModalOpen] = useState(false);

  return (
    <article className="bg-[var(--surface-ivory)]">
      {/* Cinematic Story Header */}
      <header className="relative min-h-[78svh] w-full flex flex-col justify-end bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] overflow-hidden">
        <Image
          src={story.coverImage}
          alt={story.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16120f]/85 via-[#16120f]/25 to-[#16120f]/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 pt-32 pb-16">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-[var(--accent-gold)]">
            {story.venue} · {story.location}, {story.country}
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.04]">
            {story.couple}
          </h1>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-light text-[var(--ink-on-dark-muted)]">
            {story.title}
          </p>
        </div>
      </header>

      {/* Meta Strip */}
      <section className="border-b border-[var(--line-subtle)] bg-[var(--surface-cream)]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">Date</p>
            <p className="mt-1 font-medium text-[var(--ink-primary)]">
              {formatDateLocale(story.date, intlLocale)}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">Guests</p>
            <p className="mt-1 font-medium text-[var(--ink-primary)]">{story.guestCount} loved ones</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">Style</p>
            <p className="mt-1 font-medium text-[var(--ink-primary)]">{story.style}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">Coverage</p>
            <p className="mt-1 font-medium text-[var(--ink-primary)]">{story.coverageType}</p>
          </div>
        </div>
      </section>

      {/* Story Narrative & Events */}
      <section className="mx-auto max-w-7xl px-6 sm:px-8 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-7 space-y-6">
          <p className="eyebrow">The Celebration</p>
          <p className="font-display text-3xl sm:text-4xl font-light leading-snug text-[var(--ink-primary)]">
            {story.excerpt}
          </p>
          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            {story.storyParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 space-y-8">
          <div className="rounded-[var(--radius-md)] border border-[var(--line-subtle)] bg-[var(--surface-cream)] p-6">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
              Events Documented
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-primary)]">
              {story.events.map((ev) => (
                <li key={ev} className="flex items-center gap-3">
                  <span className="h-1 w-1 rounded-full bg-[var(--accent-gold-deep)]" />
                  {ev}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--line-subtle)] p-6">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
              Creative Credits
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              {story.vendors.map((v) => (
                <div key={v.role} className="flex justify-between gap-4 border-b border-[var(--line-subtle)] pb-2 last:border-0">
                  <dt className="text-[var(--ink-muted)]">{v.role}</dt>
                  <dd className="text-end font-medium text-[var(--ink-primary)]">{v.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* Highlight Film Feature */}
      <section className="mx-auto max-w-7xl px-6 sm:px-8 pb-20">
        <button
          type="button"
          onClick={() => setFilmModalOpen(true)}
          data-cursor="Play"
          className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-espresso)] cursor-pointer"
        >
          <Image
            src={story.filmPoster}
            alt={`Highlight film preview for ${story.couple}`}
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover opacity-80 transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center text-[var(--ink-on-dark)]">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/60 bg-black/30 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
              <Play className="h-6 w-6 ms-1 fill-current" />
            </span>
            <span className="mt-4 text-[11px] uppercase tracking-[0.24em]">
              Watch Highlight Film · {story.filmDuration}
            </span>
          </div>
        </button>
      </section>

      {/* Curated Gallery */}
      <section className="mx-auto max-w-7xl px-6 sm:px-8 pb-24 space-y-10">
        {story.gallery.map((img, idx) => (
          <ImageMaskReveal key={idx} delay={idx * 0.05}>
            <div
              className={`relative w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)] ${
                img.aspect === "portrait"
                  ? "aspect-[4/5] max-w-2xl mx-auto"
                  : "aspect-[16/10]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </ImageMaskReveal>
        ))}
      </section>

      {/* Couple Quote + Plan Something Similar CTA */}
      <section className="bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 text-center">
          <blockquote className="font-display text-3xl sm:text-4xl font-light leading-snug">
            “{story.quote.text}”
          </blockquote>
          <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
            {story.quote.author}
          </p>

          <div className="mt-12 pt-10 border-t border-[var(--line-on-dark)]">
            <p className="text-sm text-[var(--ink-on-dark-muted)]">
              Inspired by {story.couple}’s {story.style.toLowerCase()} celebration in {story.location}?
            </p>
            <button
              type="button"
              onClick={() =>
                openConcierge({
                  fullscreen: true,
                  payload: {
                    storyTitle: `${story.couple} (${story.venue})`,
                    location: `${story.location}, ${story.country}`,
                    style: story.style,
                    prompt: `We loved ${story.couple}'s ${story.style.toLowerCase()} wedding at ${story.venue} in ${story.location}, ${story.country}. We'd like to plan something with a similar atmosphere!`,
                  },
                })
              }
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-gold)] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--surface-espresso)] hover:bg-[var(--surface-ivory)] transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Plan something similar
            </button>
          </div>
        </div>
      </section>

      {/* Film Preview Modal */}
      <AnimatePresence>
        {filmModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Wedding film preview"
          >
            <div className="relative max-w-4xl w-full rounded-[var(--radius-md)] border border-white/15 bg-[var(--surface-espresso)] p-6 sm:p-8 text-[var(--ink-on-dark)] text-center">
              <button
                type="button"
                onClick={() => setFilmModalOpen(false)}
                aria-label="Close film preview"
                className="absolute top-4 end-4 rounded-full border border-white/20 p-2 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-sm)]">
                <Image
                  src={story.filmPoster}
                  alt={story.coverAlt}
                  fill
                  sizes="90vw"
                  className="object-cover opacity-65"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                  <p className="eyebrow text-[var(--accent-gold)]">Demo Film Reel Placeholder</p>
                  <p className="mt-3 font-display text-3xl sm:text-4xl font-light">
                    {story.couple} — {story.filmDuration}
                  </p>
                  <p className="mt-3 max-w-md text-xs text-[var(--ink-on-dark-muted)] leading-relaxed">
                    Replace this modal with a Vimeo or YouTube embed URL in{" "}
                    <code className="text-[var(--accent-gold)]">src/data/weddings.ts</code> when deploying for a live studio.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
