"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Film, X } from "lucide-react";
import { WEDDINGS, WeddingStory } from "@/data/weddings";
import { Reveal } from "./MotionPrimitives";

const STYLES = ["All", "Classic", "Boho", "Minimal", "Traditional"] as const;
const TYPES = ["All", "Photo", "Film", "Photo & Film"] as const;

export function PortfolioClient() {
  const locations = useMemo(
    () => ["All", ...Array.from(new Set(WEDDINGS.map((w) => w.country)))],
    []
  );

  const [locationFilter, setLocationFilter] = useState("All");
  const [styleFilter, setStyleFilter] = useState<(typeof STYLES)[number]>("All");
  const [typeFilter, setTypeFilter] = useState<(typeof TYPES)[number]>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return WEDDINGS.filter((w) => {
      if (locationFilter !== "All" && w.country !== locationFilter) return false;
      if (styleFilter !== "All" && w.style !== styleFilter) return false;
      if (typeFilter !== "All" && w.coverageType !== typeFilter) return false;
      return true;
    });
  }, [locationFilter, styleFilter, typeFilter]);

  // Keyboard navigation for full-screen lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filtered.length]);

  const activeStory: WeddingStory | null =
    lightboxIdx !== null && filtered[lightboxIdx] ? filtered[lightboxIdx] : null;

  return (
    <div className="pt-32 pb-24 bg-[var(--surface-ivory)] min-h-screen">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Selected Archive</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--ink-primary)]">
            Real Weddings & Films
          </h1>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            Explore intimate elopements, historic villa weekends, and multi-day cultural celebrations photographed and filmed around the world.
          </p>
        </Reveal>

        {/* Filters */}
        <div className="mt-12 flex flex-col gap-5 border-y border-[var(--line-subtle)] py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="me-2 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Destination
            </span>
            {locations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocationFilter(loc)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] transition-colors cursor-pointer ${
                  locationFilter === loc
                    ? "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)]"
                    : "border border-[var(--line-subtle)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)]"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="me-1 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                Style
              </span>
              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value as (typeof STYLES)[number])}
                aria-label="Filter by wedding style"
                className="rounded-full border border-[var(--line-subtle)] bg-transparent px-3.5 py-1.5 text-xs text-[var(--ink-primary)] cursor-pointer focus:outline-none"
              >
                {STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="me-1 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                Type
              </span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as (typeof TYPES)[number])}
                aria-label="Filter by coverage type"
                className="rounded-full border border-[var(--line-subtle)] bg-transparent px-3.5 py-1.5 text-xs text-[var(--ink-primary)] cursor-pointer focus:outline-none"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-3xl text-[var(--ink-primary)]">
              No stories match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setLocationFilter("All");
                setStyleFilter("All");
                setTypeFilter("All");
              }}
              className="mt-5 rounded-full bg-[var(--surface-espresso)] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((story, idx) => (
                <motion.article
                  key={story.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)]">
                    <Link
                      href={`/weddings/${story.slug}`}
                      data-cursor={story.coverageType === "Film" ? "Play" : "View"}
                      className="block h-full w-full"
                    >
                      <Image
                        src={story.coverImage}
                        alt={story.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-1000 ease-[var(--ease-editorial)] group-hover:scale-105"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`Quick view ${story.couple} in lightbox`}
                      className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-ivory)]/90 text-[var(--ink-primary)] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity shadow-md cursor-pointer"
                    >
                      <Expand className="h-4 w-4" />
                    </button>

                    {story.coverageType !== "Photo" && (
                      <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-espresso)]/75 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-on-dark)] backdrop-blur-sm">
                        <Film className="h-3 w-3" aria-hidden="true" />
                        {story.filmDuration}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
                        {story.location}, {story.country} · {story.style}
                      </p>
                      <Link
                        href={`/weddings/${story.slug}`}
                        className="mt-1 block font-display text-2xl font-light text-[var(--ink-primary)] hover:text-[var(--accent-gold-deep)] transition-colors"
                      >
                        {story.couple}
                      </Link>
                    </div>
                    <Link
                      href={`/weddings/${story.slug}`}
                      aria-label={`Open ${story.couple} story`}
                      className="text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Full-Screen Keyboard-Navigable Lightbox */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14110f]/95 p-4 sm:p-8 text-[var(--ink-on-dark)] backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeStory.couple} gallery preview`}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 end-5 rounded-full border border-white/20 p-2.5 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) =>
                  i === null ? null : (i - 1 + filtered.length) % filtered.length
                )
              }
              aria-label="Previous wedding"
              className="absolute start-3 sm:start-6 rounded-full border border-white/20 p-2.5 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="max-w-4xl w-full flex flex-col items-center">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-sm)]">
                <Image
                  src={activeStory.coverImage}
                  alt={activeStory.coverAlt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 flex flex-col sm:flex-row w-full items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                    {activeStory.venue} · {activeStory.location}, {activeStory.country}
                  </p>
                  <h2 className="font-display text-3xl font-light mt-1">
                    {activeStory.couple} — {activeStory.title}
                  </h2>
                </div>
                <Link
                  href={`/weddings/${activeStory.slug}`}
                  onClick={() => setLightboxIdx(null)}
                  className="rounded-full bg-[var(--surface-ivory)] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-primary)] hover:bg-[var(--accent-gold)] hover:text-[var(--surface-ivory)] transition-colors whitespace-nowrap"
                >
                  Open full story
                </Link>
              </div>
              <p className="mt-3 text-[11px] text-[var(--ink-on-dark-muted)]">
                Use ← / → arrow keys to browse · Esc to close
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length))
              }
              aria-label="Next wedding"
              className="absolute end-3 sm:end-6 rounded-full border border-white/20 p-2.5 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
