import { ArrowRight, Calculator, CheckCircle2, Clock, Coins, Percent, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LoanCalculator } from "@/components/sections/loan-calculator";
import { CtaBand } from "@/components/shared/cta-band";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { getLoanBySlug, loans } from "@/data/loans";
import { requirements } from "@/data/requirements";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { formatTZS, monthlyRate } from "@/lib/format";
import { calculateLoan } from "@/lib/loan-calculator";
import { alternatesFor } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => loans.map((l) => ({ locale, slug: l.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/loans/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const loan = getLoanBySlug(slug);
  if (!loan) return {};
  const t = await getTranslations({ locale, namespace: `loans.items.${loan.key}` });
  const title = t("title");
  const description = t("short");
  return {
    title,
    description,
    alternates: alternatesFor(locale, `/loans/${loan.slug}`),
    openGraph: { title, description, url: `/${locale}/loans/${loan.slug}` },
  };
}

export default async function LoanDetailPage({ params }: PageProps<"/[locale]/loans/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loan = getLoanBySlug(slug);
  if (!loan) notFound();

  const t = await getTranslations();
  const k = `loans.items.${loan.key}` as const;
  const name = t(`${k}.title`);
  const rate = monthlyRate(locale);
  const features = t.raw(`${k}.features`) as string[];
  const whoFor = t.raw(`${k}.whoFor`) as string[];
  const faqs = t.raw(`${k}.faq`) as { q: string; a: string }[];
  const maxAmount = Math.min(loan.maxAmount, siteConfig.maxLoan);
  const maxTerm = Math.min(loan.maxTermMonths, siteConfig.maxTermMonths);

  const example = calculateLoan({
    principal: loan.example.amount,
    monthlyRate: siteConfig.interestRateMonthly,
    months: loan.example.months,
    method: siteConfig.interestMethod,
  });

  const facts = [
    { icon: Percent, label: t("loanDetail.rate"), value: t("common.fromRate", { rate }) },
    { icon: Coins, label: t("loanDetail.maxAmount"), value: formatTZS(maxAmount, locale) },
    { icon: Clock, label: t("loanDetail.maxTerm"), value: t("common.months", { count: maxTerm }) },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "LoanOrCredit",
    name,
    description: t(`${k}.short`),
    url: `${siteConfig.url}/${locale}/loans/${loan.slug}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    currency: "TZS",
    amount: { "@type": "MonetaryAmount", currency: "TZS", minValue: loan.minAmount, maxValue: maxAmount },
    loanTerm: { "@type": "QuantitativeValue", maxValue: maxTerm, unitCode: "MON" },
  };

  return (
    <>
      <JsonLd data={productJsonLd} />
      <PageHero
        eyebrow={t("loans.eyebrow")}
        title={name}
        description={t(`${k}.tagline`)}
        crumbs={[{ href: "/loans", label: t("nav.loans") }, { label: name }]}
        aside={
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-gold/25" />
            <Image
              src={loan.image}
              alt=""
              width={800}
              height={600}
              priority
              className="relative w-full rounded-3xl object-cover shadow-lift"
            />
          </div>
        }
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="gold">
            <Link href={{ pathname: "/apply", query: { type: loan.key } }}>
              {t("common.applyNow")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {/* <Button asChild size="lg" variant="outline">
            <a href="#loan-calculator">
              <Calculator aria-hidden="true" />
              {t("common.calculateLoan")}
            </a>
          </Button> */}
        </div>
      </PageHero>

      {/* Key facts */}
      <section aria-label={name} className="border-b">
        <dl className="container-page grid gap-4 py-8 sm:grid-cols-3">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-2xl border bg-card p-5">
              <dt className="contents">
                <span className="row-span-2 flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-sm text-muted-foreground">{label}</span>
              </dt>
              <dd className="col-start-2 font-heading text-lg font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Description, who it's for, features */}
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-lg leading-relaxed text-foreground/90">{t(`${k}.description`)}</p>
            <h2 className="mt-12 text-2xl font-bold">{t("loanDetail.features")}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex gap-3 rounded-2xl border bg-card p-4">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="flex flex-col gap-6">
            <div className="rounded-2xl bg-band p-6 text-band-foreground">
              <h2 className="flex items-center gap-2 text-xl font-bold text-band-foreground">
                <UserCheck className="size-5 text-gold" aria-hidden="true" />
                {t("loanDetail.whoFor")}
              </h2>
              <ul className="mt-4 space-y-3">
                {whoFor.map((w) => (
                  <li key={w} className="flex gap-2.5 text-sm text-band-foreground/90">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-bold">{t("loanDetail.requirements")}</h2>
              <ul className="mt-4 space-y-2.5">
                {requirements[loan.key].map((id) => (
                  <li key={id} className="flex gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {t(`requirements.items.${id}`)}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-semibold text-muted-foreground">{t("loanDetail.requirementsAll")}</p>
              <ul className="mt-3 space-y-2.5">
                {requirements.all.map((id) => (
                  <li key={id} className="flex gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {t(`requirements.items.${id}`)}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Example calculation + calculator */}
      {/* <section id="loan-calculator" aria-labelledby="example-title" className="section bg-tint">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="example-title" className="text-3xl font-bold">{t("loanDetail.exampleTitle")}</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {t("loanDetail.exampleText", {
                amount: formatTZS(loan.example.amount, locale),
                months: t("common.months", { count: loan.example.months }),
                rate,
              })}
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border bg-card p-4">
                <dt className="text-sm text-muted-foreground">{t("calculator.monthly")}</dt>
                <dd className="mt-1 font-heading text-xl font-bold text-primary">{formatTZS(example.monthlyInstallment, locale)}</dd>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <dt className="text-sm text-muted-foreground">{t("calculator.totalInterest")}</dt>
                <dd className="mt-1 font-heading text-xl font-bold">{formatTZS(example.totalInterest, locale)}</dd>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <dt className="text-sm text-muted-foreground">{t("calculator.totalRepayment")}</dt>
                <dd className="mt-1 font-heading text-xl font-bold">{formatTZS(example.totalRepayment, locale)}</dd>
              </div>
            </dl>
            <p className="mt-10 mb-6 font-semibold">{t("loanDetail.exampleCta")}</p>
          </div>
          <LoanCalculator
            defaultType={loan.key}
            defaultAmount={loan.example.amount}
            defaultMonths={loan.example.months}
            lockType
          />
        </div>
      </section> */}

      {/* FAQ */}
      <section aria-labelledby="loan-faq-title" className="section">
        <div className="container-page max-w-3xl">
          <h2 id="loan-faq-title" className="text-center text-3xl font-bold">{t("loanDetail.faq", { name })}</h2>
          <Accordion type="single" collapsible className="mt-10 flex flex-col gap-3">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`q-${i}`} className="rounded-2xl border bg-card px-5 last:border-b">
                <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Other loans */}
      <section aria-labelledby="other-loans" className="section bg-tint">
        <div className="container-page">
          <h2 id="other-loans" className="text-center text-2xl font-bold">{t("loanDetail.otherLoans")}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {loans
              .filter((l) => l.key !== loan.key)
              .map((l) => (
                <li key={l.key}>
                  <Link
                    href={`/loans/${l.slug}`}
                    className="card-lift flex h-full items-start gap-4 rounded-2xl border bg-card p-5"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      <l.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold">{t(`loans.items.${l.key}.title`)}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{t(`loans.items.${l.key}.short`)}</span>
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={t("loanDetail.ctaTitle", { name })}
        text={t("loanDetail.ctaText")}
        applyHref={{ pathname: "/apply", query: { type: loan.key } }}
      />
    </>
  );
}
