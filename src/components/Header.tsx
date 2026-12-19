"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { useApp } from "./AppContext";
import { SITE } from "@/lib/site";
import { CURRENCY_LIST, CurrencyCode } from "@/lib/currency";
import { LOCALE_LIST, LOCALES, LocaleCode } from "@/lib/i18n";

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, currency, setCurrency, t, openConcierge } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const useLightText = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/portfolio", label: t("nav.portfolio") },
    { href: "/experience", label: t("nav.experience") },
    { href: "/about", label: t("nav.about") },
    { href: "/journal", label: t("nav.journal") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[50] transition-all duration-500 ${
          scrolled || !isHome || menuOpen
            ? "glass-header text-[var(--ink-primary)]"
            : "bg-gradient-to-b from-black/45 to-transparent text-[var(--ink-on-dark)]"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-offset-4"
            aria-label={`${SITE.name} Home`}
          >
            <span className="font-display text-2xl sm:text-[26px] tracking-[0.04em] font-light whitespace-nowrap">
              {SITE.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`editorial-link text-[12px] uppercase tracking-[0.16em] transition-opacity ${
                    active ? "opacity-100 font-medium" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language, Currency, Persistent CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <label className="sr-only" htmlFor="header-lang">
              Language
            </label>
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] opacity-85">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <select
                id="header-lang"
                value={locale}
                onChange={(e) => setLocale(e.target.value as LocaleCode)}
                className="bg-transparent cursor-pointer focus:outline-none py-1 pe-1"
                aria-label="Select language"
              >
                {LOCALE_LIST.map((code) => (
                  <option key={code} value={code} className="text-[var(--ink-primary)] bg-[var(--surface-ivory)]">
                    {LOCALES[code].label} · {LOCALES[code].nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            <span
              className={`h-4 w-px ${useLightText ? "bg-white/30" : "bg-[var(--line-strong)]"}`}
              aria-hidden="true"
            />

            <label className="sr-only" htmlFor="header-currency">
              Currency
            </label>
            <select
              id="header-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent text-[11px] uppercase tracking-[0.14em] opacity-85 cursor-pointer focus:outline-none py-1"
              aria-label="Select currency"
            >
              {CURRENCY_LIST.map((code) => (
                <option key={code} value={code} className="text-[var(--ink-primary)] bg-[var(--surface-ivory)]">
                  {code}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => openConcierge({ fullscreen: false })}
              className={`ms-2 rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-medium transition-all duration-300 cursor-pointer ${
                useLightText
                  ? "bg-[var(--surface-ivory)] text-[var(--ink-primary)] hover:bg-[var(--accent-gold)] hover:text-[var(--surface-ivory)]"
                  : "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)]"
              }`}
            >
              {t("nav.checkDate")}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => openConcierge({ fullscreen: true })}
              className={`rounded-full px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] font-medium transition-colors ${
                useLightText
                  ? "bg-[var(--surface-ivory)] text-[var(--ink-primary)]"
                  : "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)]"
              }`}
            >
              {t("nav.checkDate")}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="p-2"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 z-[48] bg-[var(--surface-ivory)] text-[var(--ink-primary)] px-6 py-10 overflow-y-auto lg:hidden flex flex-col justify-between"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-display text-4xl font-light border-b border-[var(--line-subtle)] pb-4"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-8 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line-subtle)] pb-4">
                <span className="text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  Language
                </span>
                <select
                  value={locale}
                  onChange={(e) => setLocale(e.target.value as LocaleCode)}
                  className="bg-transparent text-sm font-medium focus:outline-none"
                  aria-label="Mobile language selector"
                >
                  {LOCALE_LIST.map((code) => (
                    <option key={code} value={code}>
                      {LOCALES[code].nativeLabel}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line-subtle)] pb-4">
                <span className="text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  Currency
                </span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="bg-transparent text-sm font-medium focus:outline-none"
                  aria-label="Mobile currency selector"
                >
                  {CURRENCY_LIST.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-[var(--ink-muted)]">
                {SITE.studios.join(" · ")}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
