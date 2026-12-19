"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, Minus, Sparkles } from "lucide-react";
import { PACKAGES, PROCESS_STEPS, FAQS } from "@/data/packages";
import { CURRENCY_LIST, CurrencyCode, formatRange } from "@/lib/currency";
import { useApp } from "./AppContext";
import { Reveal } from "./MotionPrimitives";

export function ExperienceClient() {
  const { currency, setCurrency, openConcierge } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-24 bg-[var(--surface-ivory)]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-[var(--line-subtle)]">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Experience & Collections</p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--ink-primary)]">
              Crafted around the rhythm of your weekend.
            </h1>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              Because we accept only eighteen celebrations each year, every collection below serves as an indicative starting range. Our team prepares a bespoke proposal tailored to your schedule and travel.
            </p>
          </Reveal>

          {/* Inline Currency Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--line-subtle)] bg-[var(--surface-cream)] p-1.5">
            {CURRENCY_LIST.map((code: CurrencyCode) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] transition-colors cursor-pointer ${
                  currency === code
                    ? "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 0.06}>
              <div
                className={`flex h-full flex-col justify-between rounded-[var(--radius-md)] border p-8 sm:p-10 ${
                  pkg.featured
                    ? "border-[var(--accent-gold)] bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] shadow-lg"
                    : "border-[var(--line-subtle)] bg-[var(--surface-cream)]/60 text-[var(--ink-primary)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] ${
                        pkg.featured ? "text-[var(--accent-gold)]" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {pkg.duration} · {pkg.team}
                    </span>
                    {pkg.featured && (
                      <span className="rounded-full bg-[var(--accent-gold)]/20 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                        Most Commissioned
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 font-display text-4xl font-light">{pkg.name}</h2>
                  <p
                    className={`mt-2 text-sm ${
                      pkg.featured ? "text-[var(--ink-on-dark-muted)]" : "text-[var(--ink-secondary)]"
                    }`}
                  >
                    {pkg.idealFor}
                  </p>

                  <div
                    className={`mt-7 pt-6 border-t ${
                      pkg.featured ? "border-[var(--line-on-dark)]" : "border-[var(--line-subtle)]"
                    }`}
                  >
                    <p
                      className={`text-[10px] uppercase tracking-[0.2em] ${
                        pkg.featured ? "text-[var(--ink-on-dark-muted)]" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      Indicative Investment Range ({currency})
                    </p>
                    <p className="mt-1 font-display text-3xl sm:text-4xl font-light">
                      {formatRange(pkg.startingUSD, pkg.maxRangeUSD, currency)}
                    </p>
                  </div>

                  <ul className="mt-7 space-y-3 text-sm">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.featured ? "text-[var(--accent-gold)]" : "text-[var(--accent-gold-deep)]"
                          }`}
                        />
                        <span className={pkg.featured ? "text-[var(--ink-on-dark)]/90" : "text-[var(--ink-secondary)]"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openConcierge({
                      fullscreen: false,
                      payload: {
                        prompt: `We are interested in the "${pkg.name}" collection (${formatRange(
                          pkg.startingUSD,
                          pkg.maxRangeUSD,
                          currency
                        )}). Could you check availability for our wedding?`,
                      },
                    })
                  }
                  className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    pkg.featured
                      ? "bg-[var(--accent-gold)] text-[var(--surface-espresso)] hover:bg-[var(--surface-ivory)]"
                      : "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)]"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Request bespoke proposal
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[var(--ink-muted)]">
          Travel, accommodation, and local transport are quoted transparently at cost. Currency conversions are approximate indicators.
        </p>

        {/* Process Timeline */}
        <section className="mt-28">
          <Reveal className="max-w-2xl mb-14">
            <p className="eyebrow">How We Work</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
              From first hello to heirloom album.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 0.06}>
                <div className="h-full border-t border-[var(--line-strong)] pt-6">
                  <span className="font-display text-3xl text-[var(--accent-gold-deep)]">
                    {s.step}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-light text-[var(--ink-primary)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Frequently Asked</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
              Quiet clarity before you enquire.
            </h2>
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[var(--line-subtle)] border-y border-[var(--line-subtle)]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-start cursor-pointer"
                  >
                    <span className="font-display text-2xl font-light text-[var(--ink-primary)]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-[var(--accent-gold-deep)]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
