"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "./AppContext";
import { SITE, getWhatsAppUrl } from "@/lib/site";

export function Footer() {
  const { t, openConcierge } = useApp();

  return (
    <footer className="bg-[var(--surface-espresso)] text-[var(--ink-on-dark)]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 border-b border-[var(--line-on-dark)]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="font-display text-4xl font-light tracking-[0.04em] block">
              {SITE.name}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              {t("footer.tagline")}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              {SITE.studios.map((city, idx) => (
                <React.Fragment key={city}>
                  <span>{city}</span>
                  {idx < SITE.studios.length - 1 && (
                    <span className="h-1 w-1 rounded-full bg-[var(--accent-gold)]/50" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)]">
              Studio
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/portfolio" className="editorial-link opacity-85 hover:opacity-100">
                  {t("nav.portfolio")}
                </Link>
              </li>
              <li>
                <Link href="/experience" className="editorial-link opacity-85 hover:opacity-100">
                  {t("nav.experience")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="editorial-link opacity-85 hover:opacity-100">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link href="/journal" className="editorial-link opacity-85 hover:opacity-100">
                  {t("nav.journal")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="editorial-link opacity-85 hover:opacity-100">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)]">
              Enquiries
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="editorial-link opacity-85 hover:opacity-100"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link opacity-85 hover:opacity-100"
                >
                  WhatsApp Concierge <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openConcierge({ fullscreen: true })}
                  className="editorial-link text-[var(--accent-gold)] hover:opacity-100 cursor-pointer"
                >
                  {t("concierge.launcher")} (AI)
                </button>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)]">
              Follow
            </p>
            <ul className="space-y-3 text-sm">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  {s.href.startsWith("/") ? (
                    <Link href={s.href} className="editorial-link opacity-85 hover:opacity-100">
                      {s.label}
                    </Link>
                  ) : (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link opacity-85 hover:opacity-100"
                    >
                      {s.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--ink-on-dark-muted)]">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-[var(--ink-on-dark)] transition-colors">
              {t("cookie.policy")}
            </Link>
            <Link href="/admin" className="hover:text-[var(--ink-on-dark)] transition-colors">
              Studio Portal
            </Link>
            <span className="opacity-60">Demo imagery & placeholder copy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
