import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalculatorSection } from "@/components/sections/calculator-section";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { loans } from "@/data/loans";
import { Link } from "@/i18n/navigation";
import { formatTZS, monthlyRate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/loans">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "loans", "/loans");
}

export default async function LoansPage({ params }: PageProps<"/[locale]/loans">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const rate = monthlyRate(locale);

  return (
    <>
      <PageHero
        eyebrow={t("loans.eyebrow")}
        title={t("loansPage.title")}
        description={t("loansPage.description")}
        crumbs={[{ label: t("nav.loans") }]}
      >
        <p className="mt-6 inline-flex rounded-full bg-gold/15 px-4 py-2 text-sm font-bold text-gold-text">
          {t("common.fromRate", { rate })}
        </p>
      </PageHero>

      <section aria-label={t("loansPage.title")} className="section">
        <div className="container-page flex flex-col gap-10">
          {loans.map((loan, i) => {
            const title = t(`loans.items.${loan.key}.title`);
            const highlights = t.raw(`loans.items.${loan.key}.highlights`) as string[];
            return (
              <article
                key={loan.key}
                className="grid overflow-hidden rounded-3xl border bg-card shadow-soft md:grid-cols-2 dark:shadow-none"
              >
                <div className={i % 2 === 1 ? "md:order-2" : undefined}>
                  <Image
                    src={loan.image}
                    alt=""
                    width={800}
                    height={600}
                    className="h-full max-h-80 w-full object-cover md:max-h-none"
                  />
                </div>
                <div className="flex flex-col p-6 sm:p-10">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                    <loan.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-3xl font-bold">{title}</h2>
                  <p className="mt-2 font-medium text-gold-text">{t(`loans.items.${loan.key}.tagline`)}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{t(`loans.items.${loan.key}.short`)}</p>
                  <ul className="mt-5 space-y-2">
                    {highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild>
                      <Link href={`/loans/${loan.slug}`}>
                        {t("common.learnMore")}
                        <span className="sr-only">: {title}</span>
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={{ pathname: "/apply", query: { type: loan.key } }}>{t("common.applyNow")}</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="compare-title" className="section pt-0">
        <div className="container-page">
          <SectionHeading id="compare-title" title={t("loansPage.compareTitle")} />
          <div className="mt-10 overflow-x-auto rounded-2xl border bg-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-muted/70">
                <tr>
                  <th scope="col" className="p-4 font-bold">{t("loansPage.product")}</th>
                  <th scope="col" className="p-4 font-bold">{t("loansPage.bestFor")}</th>
                  <th scope="col" className="p-4 font-bold">{t("loanDetail.maxAmount")}</th>
                  <th scope="col" className="p-4 font-bold">{t("loanDetail.maxTerm")}</th>
                  <th scope="col" className="p-4 font-bold">{t("loanDetail.rate")}</th>
                </tr>
              </thead>
              <tbody>
                {loans.map((loan) => (
                  <tr key={loan.key} className="border-t">
                    <th scope="row" className="p-4 font-semibold">
                      <Link href={`/loans/${loan.slug}`} className="inline-flex items-center gap-2 text-primary hover:underline">
                        <loan.icon className="size-4" aria-hidden="true" />
                        {t(`loans.items.${loan.key}.title`)}
                      </Link>
                    </th>
                    <td className="p-4 text-muted-foreground">{t(`loansPage.bestForValues.${loan.key}`)}</td>
                    <td className="p-4 tabular-nums">{formatTZS(Math.min(loan.maxAmount, siteConfig.maxLoan), locale)}</td>
                    <td className="p-4">{t("common.months", { count: loan.maxTermMonths })}</td>
                    <td className="p-4 font-semibold text-gold-text">{t("common.fromRate", { rate })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CalculatorSection />
      <CtaBand title={t("howToApplyPage.ctaTitle")} text={t("howToApplyPage.ctaText")} />
    </>
  );
}
