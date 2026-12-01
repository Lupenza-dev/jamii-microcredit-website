"use client";

import { useLocale, useTranslations } from "next-intl";
import { Counter } from "@/components/shared/motion";
import { siteConfig } from "@/config/site";
import { formatNumber } from "@/lib/format";

export function StatsBar() {
  const t = useTranslations("stats");
  const locale = useLocale();
  const { customers, disbursedTZS, branches, years } = siteConfig.stats;

  const compact = (n: number) =>
    `TZS ${formatNumber(n, locale, { notation: "compact", maximumFractionDigits: 1 })}`;

  const items = [
    { key: "customers", value: customers, format: (n: number) => `${formatNumber(n, locale)}+` },
    { key: "disbursed", value: disbursedTZS, format: compact },
    { key: "branches", value: branches, format: (n: number) => formatNumber(n, locale) },
    { key: "years", value: years, format: (n: number) => `${formatNumber(n, locale)}+` },
  ] as const;

  return (
    <section aria-label={t("label")} className="border-y bg-band text-band-foreground">
      <div className="container-page">
        <dl className="grid grid-cols-2 divide-band-foreground/15 lg:grid-cols-4 lg:divide-x">
          {items.map((item) => (
            <div key={item.key} className="flex flex-col items-center gap-1 px-4 py-8 text-center">
              <dt className="order-2 text-sm text-band-foreground/80">{t(item.key)}</dt>
              <dd className="order-1 font-heading text-3xl font-extrabold tabular-nums sm:text-4xl">
                <Counter value={item.value} format={item.format} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
