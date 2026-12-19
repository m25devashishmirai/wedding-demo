"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { CURRENCY_LIST } from "@/lib/currency";
import { useApp } from "./AppContext";
import { Reveal } from "./MotionPrimitives";

const CONSULTATION_SLOTS = [
  "10:00",
  "11:30",
  "14:00",
  "16:30",
  "19:00",
];

export function ContactClient() {
  const { currency, openConcierge } = useApp();
  const detectedTimezone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    } catch {
      return "UTC";
    }
  }, []);

  const [form, setForm] = useState({
    names: "",
    email: "",
    phone: "",
    weddingDate: "",
    location: "",
    guestCount: "",
    services: "Photo & Film",
    budget: "",
    budgetCurrency: currency,
    events: "",
    style: "Editorial / Classic",
    referral: "",
    consultationDay: "",
    consultationSlot: "",
    timezone: detectedTimezone,
    notes: "",
    consent: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ id: string; emailMode: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.consent) {
      setError("Please confirm consent so we may store your details and reply to your enquiry.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact-form",
          names: form.names,
          email: form.email,
          phone: form.phone,
          weddingDate: form.weddingDate,
          location: form.location,
          guestCount: form.guestCount,
          services: form.services,
          budget: form.budget ? `${form.budgetCurrency} ${form.budget}` : "",
          events: form.events,
          style: form.style,
          referral: form.referral,
          preferredContactTime:
            form.consultationDay && form.consultationSlot
              ? `${form.consultationDay} at ${form.consultationSlot}`
              : form.consultationSlot || "Flexible",
          timezone: form.timezone,
          notes: form.notes,
          consentGiven: true,
          transcript: [],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit your enquiry. Please try again.");
      }
      setSuccess({ id: data.lead.id, emailMode: data.emailResult?.mode || "demo-logged" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-[var(--surface-ivory)] min-h-screen">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Left Intro & Fast Channels */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="eyebrow">Enquire</p>
              <h1 className="mt-3 font-display text-5xl sm:text-6xl font-light leading-[1.06] text-[var(--ink-primary)]">
                Begin your celebration with a conversation.
              </h1>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                We reply personally to every enquiry within 24 business hours. Prefer a guided chat? Our AI concierge can gather your details conversationally in minutes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => openConcierge({ fullscreen: true })}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--surface-espresso)] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Open AI Wedding Concierge
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--line-strong)] px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-primary)] hover:bg-[var(--surface-linen)] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="border-t border-[var(--line-subtle)] pt-8 space-y-4 text-sm text-[var(--ink-secondary)]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">Direct Email</p>
                <a href={`mailto:${SITE.email}`} className="mt-1 block text-[var(--ink-primary)] hover:underline">
                  {SITE.email}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">Studio Hubs</p>
                <p className="mt-1 text-[var(--ink-primary)]">{SITE.studios.join(" · ")}</p>
              </div>
            </div>
          </Reveal>

          {/* Right Form */}
          <div className="lg:col-span-7">
            {success ? (
              <div className="rounded-[var(--radius-md)] border border-[var(--accent-gold)] bg-[var(--surface-cream)] p-10 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--accent-gold-deep)]" />
                <h2 className="font-display text-4xl font-light text-[var(--ink-primary)]">
                  Thank you, {form.names || "lovely couple"}.
                </h2>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Your enquiry reference is <strong>{success.id}</strong>. Our studio team will respond personally within 24 hours.
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  Email notification mode: {success.emailMode === "demo-logged" ? "Logged preview in Studio Portal (Demo)" : success.emailMode}
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="mt-4 rounded-full border border-[var(--line-strong)] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-[var(--radius-md)] border border-[var(--line-subtle)] bg-[var(--surface-cream)]/60 p-7 sm:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Your Names *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.names}
                      onChange={(e) => setForm({ ...form, names: e.target.value })}
                      placeholder="Elena & Matteo"
                      className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="elena@example.com"
                      className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+44 7700 900077"
                      className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Wedding Date / Season
                    </label>
                    <input
                      type="text"
                      value={form.weddingDate}
                      onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
                      placeholder="June 2027"
                      className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Destination / Venue
                    </label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Tuscany, Italy"
                      className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Estimated Guest Count
                    </label>
                    <input
                      type="text"
                      value={form.guestCount}
                      onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                      placeholder="120"
                      className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Services Needed
                    </label>
                    <select
                      value={form.services}
                      onChange={(e) => setForm({ ...form, services: e.target.value })}
                      className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:outline-none"
                    >
                      <option>Photography Only</option>
                      <option>Cinema / Film Only</option>
                      <option>Photo & Film</option>
                      <option>Multi-Day Destination Weekend</option>
                      <option>Planning & Creative Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                      Approx. Budget Range
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={form.budgetCurrency}
                        onChange={(e) => setForm({ ...form, budgetCurrency: e.target.value as typeof currency })}
                        aria-label="Budget currency"
                        className="border-b border-[var(--line-strong)] bg-transparent py-2.5 text-xs focus:outline-none"
                      >
                        {CURRENCY_LIST.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        placeholder="15,000 – 25,000"
                        className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Timezone-Aware Consultation Picker */}
                <div className="rounded-[var(--radius-sm)] border border-[var(--line-subtle)] bg-[var(--surface-ivory)] p-5 space-y-4">
                  <div className="flex items-center gap-2 text-[var(--accent-gold-deep)]">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span className="text-[11px] uppercase tracking-[0.18em]">
                      Optional Consultation Request ({form.timezone})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="date"
                      value={form.consultationDay}
                      onChange={(e) => setForm({ ...form, consultationDay: e.target.value })}
                      aria-label="Preferred consultation date"
                      className="rounded-md border border-[var(--line-subtle)] bg-transparent px-3 py-2 text-sm focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-2">
                      {CONSULTATION_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm({ ...form, consultationSlot: slot })}
                          className={`rounded-full px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                            form.consultationSlot === slot
                              ? "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)]"
                              : "border border-[var(--line-subtle)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                    Tell Us Your Story & Vision
                  </label>
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share your events (mehndi, sangeet, ceremony, reception), style inspiration, or planner name…"
                    className="w-full rounded-sm border border-[var(--line-subtle)] bg-transparent p-3 text-sm focus:border-[var(--accent-gold-deep)] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 text-xs leading-relaxed text-[var(--ink-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-1 accent-[var(--surface-espresso)]"
                  />
                  <span>
                    I consent to {SITE.name} storing my enquiry details solely to respond and check availability. Read our{" "}
                    <Link href="/privacy" className="underline text-[var(--ink-primary)]">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[var(--surface-espresso)] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? "Sending enquiry…" : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
