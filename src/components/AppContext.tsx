"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { CurrencyCode, CURRENCY_LIST } from "@/lib/currency";
import { LocaleCode, LOCALES, LOCALE_LIST, t as translate } from "@/lib/i18n";

export interface ConciergeContextPayload {
  prompt?: string;
  storyTitle?: string;
  location?: string;
  style?: string;
}

interface AppContextValue {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  dir: "ltr" | "rtl";
  intlLocale: string;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  t: (key: string) => string;
  conciergeOpen: boolean;
  conciergeFullscreen: boolean;
  conciergePayload: ConciergeContextPayload | null;
  openConcierge: (options?: { fullscreen?: boolean; payload?: ConciergeContextPayload }) => void;
  closeConcierge: () => void;
  setConciergeFullscreen: (value: boolean) => void;
  clearConciergePayload: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>("en");
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [conciergeFullscreen, setConciergeFullscreen] = useState(false);
  const [conciergePayload, setConciergePayload] = useState<ConciergeContextPayload | null>(null);

  // Hydrate saved language/currency preferences
  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem("me_locale") as LocaleCode | null;
      if (savedLocale && LOCALE_LIST.includes(savedLocale)) {
        setLocaleState(savedLocale);
      }
      const savedCurrency = localStorage.getItem("me_currency") as CurrencyCode | null;
      if (savedCurrency && CURRENCY_LIST.includes(savedCurrency)) {
        setCurrencyState(savedCurrency);
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  // Sync HTML dir and lang attributes for accessibility and Arabic RTL layout
  useEffect(() => {
    const meta = LOCALES[locale];
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
  }, [locale]);

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next);
    try {
      localStorage.setItem("me_locale", next);
    } catch {
      // ignore
    }
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      localStorage.setItem("me_currency", next);
    } catch {
      // ignore
    }
  }, []);

  const openConcierge = useCallback(
    (options?: { fullscreen?: boolean; payload?: ConciergeContextPayload }) => {
      if (options?.payload) {
        setConciergePayload(options.payload);
      }
      if (typeof options?.fullscreen === "boolean") {
        setConciergeFullscreen(options.fullscreen);
      }
      setConciergeOpen(true);
    },
    []
  );

  const closeConcierge = useCallback(() => {
    setConciergeOpen(false);
  }, []);

  const clearConciergePayload = useCallback(() => {
    setConciergePayload(null);
  }, []);

  const t = useCallback((key: string) => translate(locale, key), [locale]);

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        dir: LOCALES[locale].dir,
        intlLocale: LOCALES[locale].intlLocale,
        currency,
        setCurrency,
        t,
        conciergeOpen,
        conciergeFullscreen,
        conciergePayload,
        openConcierge,
        closeConcierge,
        setConciergeFullscreen,
        clearConciergePayload,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside <AppProvider>");
  }
  return ctx;
}
