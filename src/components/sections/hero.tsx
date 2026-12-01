import { ArrowRight, BadgeCheck, Calculator, CheckCircle2, MapPin, ReceiptText, ShieldCheck, Zap } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { formatTZS, monthlyRate } from "@/lib/format";
import { calculateLoan } from "@/lib/loan-calculator";

export async function Hero() {
  const t = await getTranslations("hero");
  const tc = await getTranslations("common");
  const locale = await getLocale();
  const rate = monthlyRate(locale);

  const trust = [
    { key: "licensed", icon: ShieldCheck },
    { key: "fast", icon: Zap },
    { key: "noHidden", icon: ReceiptText },
    { key: "local", icon: MapPin },
  ] as const;

  // Mock-up figures, computed with the real calculator so they are always consistent.
  const sample = { amount: 2_500_000, months: 12 };
  const sampleResult = calculateLoan({
    principal: sample.amount,
    monthlyRate: siteConfig.interestRateMonthly,
    months: sample.months,
    method: siteConfig.interestMethod,
  });

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 size-[520px] rounded-full bg-primary/10 blur-3xl dark:bg-primary/15"
      />
      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-soft">
            <BadgeCheck className="size-4 text-primary" aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h1 id="hero-title" className="text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.6rem]">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t("subtitle")}</p>

          <p className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gold text-gold-foreground">
              <span className="text-sm font-extrabold">%</span>
            </span>
            <span className="text-base font-semibold text-foreground sm:text-lg">{t("rateBadge", { rate })}</span>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="gold">
              <Link href="/apply">
                {tc("applyNow")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            {/* <Button asChild size="lg" variant="outline">
              <a href="#calculator">
                <Calculator aria-hidden="true" />
                {tc("calculateLoan")}
              </a>
            </Button> */}
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap">
            {trust.map(({ key, icon: Icon }) => (
              <li key={key} className="flex items-center gap-2 text-sm font-medium text-foreground/85">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {t(`trust.${key}`)}
              </li>
            ))}
          </ul>
        </div>

        {/* Loan summary card mock-up */}
        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-primary/15 dark:bg-primary/10" />
          <div className="relative rounded-3xl border bg-card p-6 shadow-lift sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t("card.title")}</p>
                <p className="mt-1 text-lg font-bold">{t("card.product")}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                {t("card.status")}
              </span>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-muted p-4">
                <dt className="text-xs text-muted-foreground">{t("card.amount")}</dt>
                <dd className="mt-1 font-heading text-lg font-bold">{formatTZS(sample.amount, locale)}</dd>
              </div>
              <div className="rounded-2xl bg-muted p-4">
                <dt className="text-xs text-muted-foreground">{t("card.term")}</dt>
                <dd className="mt-1 font-heading text-lg font-bold">{tc("months", { count: sample.months })}</dd>
              </div>
              <div className="col-span-2 rounded-2xl bg-band p-5 text-band-foreground">
                <dt className="text-xs text-band-foreground/80">{t("card.monthly")}</dt>
                <dd className="mt-1 font-heading text-3xl font-extrabold">
                  {formatTZS(sampleResult.monthlyInstallment, locale)}
                </dd>
                <dd className="mt-2 text-xs text-band-foreground/80">
                  {t("card.rate")}: {rate} · {tc("perMonth")}
                </dd>
              </div>
            </dl>

            {/* <div className="mt-6 flex items-center gap-3 rounded-2xl border border-dashed p-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-gold/20 text-gold-text">
                <Zap className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium">{t("card.disbursed")}</span>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
