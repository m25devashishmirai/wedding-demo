"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";
import { WEDDINGS } from "@/data/weddings";
import { PACKAGES, PRESS_LOGOS, TESTIMONIALS } from "@/data/packages";
import { JOURNAL_POSTS } from "@/data/journal";
import { formatMoney, formatDateLocale } from "@/lib/currency";
import { useApp } from "./AppContext";
import {
  AnimatedCounter,
  ImageMaskReveal,
  MagneticButton,
  Reveal,
} from "./MotionPrimitives";
import { DestinationMap } from "./DestinationMap";

export function HomeClient() {
  const { t, currency, intlLocale, openConcierge } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);

  // Subtle hero parallax on scroll
  const { scrollY } = useScroll();
  const heroTextY = useTransform(scrollY, [0, 600], [0, shouldReduceMotion ? 0 : 75]);
  const heroImgScale = useTransform(scrollY, [0, 600], [1, shouldReduceMotion ? 1 : 1.07]);

  // Cycle Ken Burns hero slides gracefully
  useEffect(() => {
    if (SITE.heroVideoUrl || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SITE.heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const featuredWeddings = WEDDINGS.filter((w) => w.featured);
  const currentSlide = SITE.heroSlides[slideIdx];

  return (
    <div className="overflow-x-clip">
      {/* ═══ 1. FULL-BLEED CINEMATIC HERO ═══ */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-end bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] overflow-hidden">
        <motion.div
          style={{ scale: heroImgScale }}
          className="absolute inset-0"
          aria-hidden="true"
        >
          {SITE.heroVideoUrl ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={SITE.heroSlides[0].src}
              className="h-full w-full object-cover"
            >
              <source src={SITE.heroVideoUrl} type="video/mp4" />
            </video>
          ) : (
            <AnimatePresence mode="sync">
              <motion.div
                key={currentSlide.src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover animate-ken-burns"
                />
              </motion.div>
            </AnimatePresence>
          )}
          {/* Warm editorial scrims ensuring crisp WCAG contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#16120f]/82 via-[#16120f]/30 to-[#16120f]/35" />
        </motion.div>

        <motion.div
          style={{ y: heroTextY }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 pt-32 pb-16 sm:pb-24"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[var(--accent-gold)]"
          >
            {t("hero.eyebrow")}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-4xl font-display text-[clamp(2.85rem,6.5vw,5.75rem)] font-light leading-[1.03] tracking-[-0.02em]"
          >
            {t("hero.title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5 }}
            className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-on-dark-muted)]"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <MagneticButton
              onClick={() => openConcierge({ fullscreen: false })}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--surface-ivory)] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink-primary)] hover:bg-[var(--accent-gold)] hover:text-[var(--surface-ivory)] transition-colors duration-300 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("hero.ctaPrimary")}
            </MagneticButton>

            <Link
              href="/portfolio"
              className="editorial-link text-[12px] uppercase tracking-[0.18em] text-[var(--ink-on-dark)] py-2"
            >
              {t("hero.ctaSecondary")} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          {/* Subtle Hero Slide Caption & Progress Dots */}
          <div className="mt-14 flex items-center justify-between gap-4 border-t border-white/15 pt-5 text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]">
            <span className="truncate">{currentSlide.caption}</span>
            <div className="flex items-center gap-2">
              {SITE.heroSlides.map((s, idx) => (
                <button
                  key={s.caption}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Show hero image ${idx + 1}: ${s.caption}`}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === slideIdx ? "w-7 bg-[var(--accent-gold)]" : "w-1.5 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══ 2. ANIMATED STUDIO COUNTERS ═══ */}
      <section className="border-b border-[var(--line-subtle)] bg-[var(--surface-ivory)]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {SITE.stats.map((stat, idx) => (
              <Reveal key={stat.labelKey} delay={idx * 0.06} className="text-center sm:text-start">
                <p className="font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  {t(stat.labelKey)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 3. PRESS / AS FEATURED IN ═══ */}
      <section className="border-b border-[var(--line-subtle)] bg-[var(--surface-cream)]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-9">
          <p className="text-center text-[10px] uppercase tracking-[0.26em] text-[var(--ink-muted)] mb-6">
            {t("home.pressEyebrow")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PRESS_LOGOS.map((logo) => (
              <span
                key={logo}
                className="font-display text-sm sm:text-base tracking-[0.18em] text-[var(--ink-secondary)] opacity-75 hover:opacity-100 transition-opacity"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 4. FEATURED REAL WEDDINGS (Editorial Gallery) ═══ */}
      <section className="bg-[var(--surface-ivory)] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="eyebrow">{t("home.featuredEyebrow")}</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[var(--ink-primary)]">
                {t("home.featuredTitle")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/portfolio"
                className="editorial-link text-xs uppercase tracking-[0.18em] text-[var(--ink-primary)] pb-1"
              >
                {t("home.viewAllStories")} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {featuredWeddings.map((wedding, idx) => (
              <article
                key={wedding.slug}
                className={idx % 2 === 1 ? "md:mt-16" : ""}
              >
                <Link
                  href={`/weddings/${wedding.slug}`}
                  data-cursor="View"
                  className="group block focus-visible:outline-offset-4"
                >
                  <ImageMaskReveal delay={idx * 0.08}>
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)]">
                      <Image
                        src={wedding.coverImage}
                        alt={wedding.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-1000 ease-[var(--ease-editorial)] group-hover:scale-[1.045]"
                      />
                    </div>
                  </ImageMaskReveal>

                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[var(--line-subtle)] pb-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold-deep)]">
                        {wedding.location}, {wedding.country} · {wedding.style}
                      </p>
                      <h3 className="mt-1.5 font-display text-3xl font-light text-[var(--ink-primary)] group-hover:text-[var(--accent-gold-deep)] transition-colors">
                        {wedding.couple}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {wedding.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 5. PINNED SIGNATURE APPROACH ═══ */}
      <section className="bg-[var(--surface-blush)] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
              <Reveal>
                <p className="eyebrow">{t("home.approachEyebrow")}</p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light leading-[1.08] text-[var(--ink-primary)]">
                  {t("home.approachTitle")}
                </h2>
                <p className="mt-6 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                  {t("home.approachBody")}
                </p>
                <div className="mt-8 space-y-4 border-t border-[var(--line-subtle)] pt-6 text-sm text-[var(--ink-secondary)]">
                  <div className="flex items-start gap-4">
                    <span className="font-display text-xl text-[var(--accent-gold-deep)]">01</span>
                    <div>
                      <p className="font-medium text-[var(--ink-primary)]">Light-First Direction</p>
                      <p className="mt-0.5 text-xs leading-relaxed">
                        Every timeline is sculpted around sun angles, architecture, and unhurried presence.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="font-display text-xl text-[var(--accent-gold-deep)]">02</span>
                    <div>
                      <p className="font-medium text-[var(--ink-primary)]">Digital & Analog Union</p>
                      <p className="mt-0.5 text-xs leading-relaxed">
                        Paired medium-format film, 35mm stills, and Super 8 reels for enduring texture.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="font-display text-xl text-[var(--accent-gold-deep)]">03</span>
                    <div>
                      <p className="font-medium text-[var(--ink-primary)]">Cultural Fluency</p>
                      <p className="mt-0.5 text-xs leading-relaxed">
                        Experienced across South Asian, Middle Eastern, European, and multi-faith weekends.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Link
                    href="/about"
                    className="editorial-link text-xs uppercase tracking-[0.18em] text-[var(--ink-primary)]"
                  >
                    Meet the studio <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <ImageMaskReveal>
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-sm)]">
                  <Image
                    src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85"
                    alt="Candlelit floral wedding reception table crafted in warm ivory linen"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </ImageMaskReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <ImageMaskReveal delay={0.1}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-sm)]">
                    <Image
                      src="https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1100&q=85"
                      alt="Bride in soft veil illuminated by natural window light"
                      fill
                      sizes="(max-width: 640px) 100vw, 29vw"
                      className="object-cover"
                    />
                  </div>
                </ImageMaskReveal>
                <ImageMaskReveal delay={0.18} className="sm:mt-12">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-sm)]">
                    <Image
                      src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1100&q=85"
                      alt="Intimate couple embrace in timeless editorial framing"
                      fill
                      sizes="(max-width: 640px) 100vw, 29vw"
                      className="object-cover"
                    />
                  </div>
                </ImageMaskReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. INTERACTIVE DESTINATION MAP ═══ */}
      <section className="bg-[var(--surface-ivory)] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow">{t("home.destinationsEyebrow")}</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[var(--ink-primary)]">
              {t("home.destinationsTitle")}
            </h2>
          </Reveal>
          <DestinationMap />
        </div>
      </section>

      {/* ═══ 7. PACKAGES TEASER (Currency-aware) ═══ */}
      <section className="border-y border-[var(--line-subtle)] bg-[var(--surface-cream)] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">{t("home.packagesEyebrow")}</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
                {t("home.packagesTitle")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/experience"
                className="editorial-link text-xs uppercase tracking-[0.18em] text-[var(--ink-primary)] pb-1"
              >
                {t("home.packagesCta")} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PACKAGES.slice(0, 3).map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.08}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[var(--radius-md)] border p-8 transition-all duration-300 ${
                    pkg.featured
                      ? "border-[var(--accent-gold)] bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] shadow-lg"
                      : "border-[var(--line-subtle)] bg-[var(--surface-ivory)] text-[var(--ink-primary)] hover:border-[var(--line-strong)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] uppercase tracking-[0.2em] ${
                          pkg.featured ? "text-[var(--accent-gold)]" : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {pkg.duration}
                      </span>
                      {pkg.featured && (
                        <span className="rounded-full bg-[var(--accent-gold)]/20 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                          Signature
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-3xl font-light">{pkg.name}</h3>
                    <p
                      className={`mt-2 text-sm ${
                        pkg.featured ? "text-[var(--ink-on-dark-muted)]" : "text-[var(--ink-secondary)]"
                      }`}
                    >
                      {pkg.tagline}
                    </p>
                    <p
                      className={`mt-6 pt-6 border-t text-[11px] uppercase tracking-[0.16em] ${
                        pkg.featured
                          ? "border-[var(--line-on-dark)] text-[var(--ink-on-dark-muted)]"
                          : "border-[var(--line-subtle)] text-[var(--ink-muted)]"
                      }`}
                    >
                      Starting from
                    </p>
                    <p className="mt-1 font-display text-4xl font-light">
                      {formatMoney(pkg.startingUSD, currency)}
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/experience"
                      className={`editorial-link text-[11px] uppercase tracking-[0.18em] ${
                        pkg.featured ? "text-[var(--accent-gold)]" : "text-[var(--ink-primary)]"
                      }`}
                    >
                      View details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 8. TESTIMONIALS ═══ */}
      <section className="bg-[var(--surface-ivory)] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal className="text-center max-w-xl mx-auto mb-16">
            <p className="eyebrow">{t("home.testimonialsEyebrow")}</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
              {t("home.testimonialsTitle")}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.author} delay={idx * 0.08}>
                <blockquote className="flex h-full flex-col justify-between border-t border-[var(--line-strong)] pt-7">
                  <p className="font-display text-2xl font-light leading-snug text-[var(--ink-primary)]">
                    “{item.quote}”
                  </p>
                  <footer className="mt-8">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-primary)]">
                      {item.author}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">{item.location}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 9. JOURNAL PREVIEW ═══ */}
      <section className="border-t border-[var(--line-subtle)] bg-[var(--surface-blush)]/65 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="eyebrow">{t("home.journalEyebrow")}</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
                {t("home.journalTitle")}
              </h2>
            </Reveal>
            <Link
              href="/journal"
              className="editorial-link text-xs uppercase tracking-[0.18em] text-[var(--ink-primary)] pb-1"
            >
              {t("home.journalCta")} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_POSTS.slice(0, 3).map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <Link href={`/journal/${post.slug}`} data-cursor="Read" className="group block">
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)]">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
                    {post.category} · {formatDateLocale(post.date, intlLocale)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-light leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-gold-deep)] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)] line-clamp-2">
                    {post.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 10. FINAL ENQUIRY CTA ═══ */}
      <section className="relative bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] py-28 sm:py-36 overflow-hidden">
        <div
          className="absolute inset-0 opacity-18 bg-[radial-gradient(circle_at_70%_30%,#b89b6a_0%,transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-6 sm:px-8 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              {t("home.finalEyebrow")}
            </p>
            <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.04]">
              {t("home.finalTitle")}
            </h2>
            <p className="mt-6 mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-on-dark-muted)]">
              {t("home.finalBody")}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton
                onClick={() => openConcierge({ fullscreen: true })}
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-gold)] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--surface-espresso)] hover:bg-[var(--surface-ivory)] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {t("home.finalCta")}
              </MagneticButton>
              <Link
                href="/contact"
                className="rounded-full border border-[var(--line-on-dark)] px-8 py-4 text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark)] hover:bg-white/10 transition-colors"
              >
                {t("home.finalSecondary")}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
