import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { loans } from "@/data/loans";
import { routing } from "@/i18n/routing";

const staticPaths = ["", "/loans", "/how-to-apply", "/about", "/contact", "/apply", "/faq", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...staticPaths, ...loans.map((l) => `/loans/${l.slug}`)];
  const lastModified = new Date();

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path.startsWith("/loans") || path === "/apply" ? 0.8 : 0.5,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${siteConfig.url}/${l}${path}`])),
      },
    })),
  );
}
