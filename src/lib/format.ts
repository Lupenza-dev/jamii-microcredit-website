import { siteConfig } from "@/config/site";

const intlLocale = (locale: string) => (locale === "sw" ? "sw-TZ" : "en-TZ");

/** e.g. "TZS 1,500,000" */
export function formatTZS(amount: number, locale: string): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "currency",
    currency: "TZS",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  })
    .format(Math.round(amount))
    .replace(/ /g, " ");
}

/** Plain grouped number, e.g. "1,500,000" */
export function formatNumber(value: number, locale: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 0, ...options }).format(value);
}

/** e.g. "3.5%" */
export function formatPercent(rate: number, locale: string): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "percent",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
    .format(rate)
    .replace(/ /g, " ");
}

/** The site's headline monthly rate, formatted for the locale. */
export function monthlyRate(locale: string): string {
  return formatPercent(siteConfig.interestRateMonthly, locale);
}
