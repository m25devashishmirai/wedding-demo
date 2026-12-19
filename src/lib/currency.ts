export type CurrencyCode = "USD" | "EUR" | "GBP" | "AED" | "INR";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromUSD: number;
  locale: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", label: "USD ($)", rateFromUSD: 1, locale: "en-US" },
  EUR: { code: "EUR", symbol: "€", label: "EUR (€)", rateFromUSD: 0.92, locale: "fr-FR" },
  GBP: { code: "GBP", symbol: "£", label: "GBP (£)", rateFromUSD: 0.79, locale: "en-GB" },
  AED: { code: "AED", symbol: "AED", label: "AED (د.إ)", rateFromUSD: 3.67, locale: "en-AE" },
  INR: { code: "INR", symbol: "₹", label: "INR (₹)", rateFromUSD: 84, locale: "en-IN" },
};

export const CURRENCY_LIST: CurrencyCode[] = ["USD", "EUR", "GBP", "AED", "INR"];

/**
 * Converts a USD baseline figure into the target currency and rounds cleanly
 * to editorial-friendly increments.
 */
export function convertFromUSD(amountUSD: number, currency: CurrencyCode): number {
  const raw = amountUSD * CURRENCIES[currency].rateFromUSD;
  if (currency === "INR") return Math.round(raw / 10000) * 10000;
  if (currency === "AED") return Math.round(raw / 500) * 500;
  return Math.round(raw / 100) * 100;
}

export function formatMoney(
  amountUSD: number,
  currency: CurrencyCode,
  options?: { compact?: boolean }
): string {
  const converted = convertFromUSD(amountUSD, currency);
  const cfg = CURRENCIES[currency];
  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency: cfg.code,
    maximumFractionDigits: 0,
    notation: options?.compact ? "compact" : "standard",
  }).format(converted);
}

export function formatRange(minUSD: number, maxUSD: number, currency: CurrencyCode): string {
  return `${formatMoney(minUSD, currency)} – ${formatMoney(maxUSD, currency)}`;
}

export function formatDateLocale(dateISO: string, locale: string): string {
  try {
    const date = new Date(dateISO);
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return dateISO;
  }
}
