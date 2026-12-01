import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";

/** Localised canonical + hreflang alternates for a path like "/loans". */
export function alternatesFor(locale: string, path: string): Metadata["alternates"] {
  const clean = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = `/${l}${clean}`;
  languages["x-default"] = `/${routing.defaultLocale}${clean}`;
  return { canonical: `/${locale}${clean}`, languages };
}

type PageKey = "loans" | "howToApply" | "about" | "contact" | "apply" | "faq" | "privacy" | "terms";

/** Standard metadata for a static page using messages → meta.pages.<key>. */
export async function pageMetadata(locale: string, key: PageKey, path: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta.pages" });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: { title, description, url: `/${locale}${path}` },
  };
}

function hoursSpec() {
  const { weekdays, saturday, sunday } = siteConfig.hours;
  const specs: { dayOfWeek: string[]; opens: string; closes: string }[] = [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: weekdays.open, closes: weekdays.close },
    { dayOfWeek: ["Saturday"], opens: saturday.open, closes: saturday.close },
  ];
  if (sunday) specs.push({ dayOfWeek: ["Sunday"], opens: sunday.open, closes: sunday.close });
  return specs.map((s) => ({ "@type": "OpeningHoursSpecification", ...s }));
}

export function organizationJsonLd(locale: string): Record<string, unknown> {
  const sameAs = Object.values(siteConfig.socials).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["FinancialService", "LocalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: `${siteConfig.url}/${locale}`,
    logo: `${siteConfig.url}/icon.svg`,
    image: `${siteConfig.url}/${locale}/opengraph-image`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "TZS",
    currenciesAccepted: "TZS",
    areaServed: { "@type": "Country", name: "Tanzania" },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng },
    openingHoursSpecification: hoursSpec(),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
