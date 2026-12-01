/**
 * Jamii Microcredit — single source of truth for brand constants.
 *
 * Everything a non-developer might need to change (phone numbers, rates,
 * licence number, stats, map, socials) lives here. Nothing in this file is
 * user-facing *copy*: translatable text lives in /messages/{en,sw}.json.
 *
 * ⚠️  Values marked PLACEHOLDER must be replaced before launch. See README.md → "Pre-launch checklist".
 */

export type InterestMethod = "flat" | "reducing";

export const siteConfig = {
  name: "Jamii Microcredit",
  shortName: "Jamii",
  /** Public production URL, used for canonical links, sitemap and Open Graph. PLACEHOLDER */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jamiimicrocredit.co.tz",

  // ── Pricing ──────────────────────────────────────────────────────────────
  interestRateMonthly: 0.035, // 3.5% per month
  // TODO: confirm with Jamii which method they use ("flat" or "reducing" balance).
  interestMethod: "flat" as InterestMethod,
  minLoan: 100_000, // TZS, PLACEHOLDER
  maxLoan: 50_000_000, // TZS, PLACEHOLDER
  minTermMonths: 1,
  maxTermMonths: 36,
  /** Typical time from approval to money received. PLACEHOLDER */
  disbursementHours: { min: 24, max: 72 },

  // ── Contact ──────────────────────────────────────────────────────────────
  phone: "+255 7XX XXX XXX", // PLACEHOLDER (display format)
  phoneSecondary: "+255 6XX XXX XXX", // PLACEHOLDER
  whatsapp: "2557XXXXXXXX", // PLACEHOLDER, international format, digits only, no "+"
  email: "info@jamiimicrocredit.co.tz", // PLACEHOLDER
  address: {
    street: "Plot XX, Street Name", // PLACEHOLDER
    city: "Dar es Salaam",
    region: "Dar es Salaam",
    postalCode: "P.O. Box XXXX", // PLACEHOLDER
    country: "Tanzania",
    countryCode: "TZ",
  },
  /** Head office coordinates, used for the embedded map and structured data. PLACEHOLDER (central Dar es Salaam) */
  geo: { lat: -6.8161, lng: 39.2803 },
  /** Optional: paste a Google Maps "Embed a map" src URL. If empty, one is built from `geo`. */
  mapEmbedUrl: "",
  hours: {
    weekdays: { open: "08:00", close: "17:00" },
    saturday: { open: "08:00", close: "13:00" },
    sunday: null as null | { open: string; close: string }, // null = closed
  },

  /** Branches shown on the Contact page. PLACEHOLDER */
  branches: [
    {
      id: "head-office",
      city: "Dar es Salaam",
      address: "Plot XX, Street Name, Dar es Salaam",
      phone: "+255 7XX XXX XXX",
      isHeadOffice: true,
    },
    // {
    //   id: "arusha",
    //   city: "Arusha",
    //   address: "Plot XX, Street Name, Arusha",
    //   phone: "+255 7XX XXX XXX",
    //   isHeadOffice: false,
    // },
    // {
    //   id: "mwanza",
    //   city: "Mwanza",
    //   address: "Plot XX, Street Name, Mwanza",
    //   phone: "+255 7XX XXX XXX",
    //   isHeadOffice: false,
    // },
  ],

  // ── Compliance ───────────────────────────────────────────────────────────
  licenceNumber: "[PLACEHOLDER]", // BoT licence number, shown after "Licence No."

  // ── Repayment details (shown in "Disbursement & Repayment") ──────────────
  repayment: {
    lipaNamba: "", // PLACEHOLDER, e.g. "123456"
    bankName: "", // PLACEHOLDER, e.g. "CRDB Bank"
    accountNumber: "", // PLACEHOLDER
  },

  mobileMoney: ["M-Pesa", "Mixx by Yas (Tigo Pesa)", "Airtel Money", "HaloPesa"],

  socials: {
    facebook: "", // PLACEHOLDER: full URLs. Empty = icon hidden
    instagram: "",
    x: "",
    linkedin: "",
  },

  /**
   * Home page stats bar.
   * ⚠️ PLACEHOLDER FIGURES: replace with real, verifiable numbers before launch.
   */
  stats: { customers: 12_000, disbursedTZS: 25_000_000_000, branches: 3, years: 8 },
} as const;

export type SiteConfig = typeof siteConfig;

/** `tel:` href from a display phone number. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** wa.me link with an optional pre-filled message. */
export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mapEmbedSrc(): string {
  if (siteConfig.mapEmbedUrl) return siteConfig.mapEmbedUrl;
  const { lat, lng } = siteConfig.geo;
  return `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
}

export function mapDirectionsHref(): string {
  const { lat, lng } = siteConfig.geo;
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
