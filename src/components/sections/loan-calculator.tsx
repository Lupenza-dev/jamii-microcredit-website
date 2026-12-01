"use client";

import { ArrowRight, Info } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { siteConfig } from "@/config/site";
import { getLoanByKey, loans, type LoanKey } from "@/data/loans";
import { Link } from "@/i18n/navigation";
import { formatNumber, formatPercent, formatTZS } from "@/lib/format";
import { calculateLoan, clamp } from "@/lib/loan-calculator";

const AMOUNT_STEP = 50_000;

interface LoanCalculatorProps {
  defaultType?: LoanKey;
  defaultAmount?: number;
  defaultMonths?: number;
  /** Hide the loan type select (e.g. on a product detail page) */
  lockType?: boolean;
}

export function LoanCalculator({ defaultType = "business", defaultAmount, defaultMonths, lockType = false }: LoanCalculatorProps) {
  const t = useTranslations("calculator");
  const tl = useTranslations("loans.items");
  const tc = useTranslations("common");
  const locale = useLocale();
  const ids = { type: useId(), amount: useId() };

  const [type, setType] = useState<LoanKey>(defaultType);
  const product = getLoanByKey(type) ?? loans[0];
  const minAmount = Math.max(siteConfig.minLoan, product.minAmount);
  const maxAmount = Math.min(siteConfig.maxLoan, product.maxAmount);
  const minMonths = siteConfig.minTermMonths;
  const maxMonths = Math.min(siteConfig.maxTermMonths, product.maxTermMonths);

  const [amount, setAmount] = useState(defaultAmount ?? 2_000_000);
  const [months, setMonths] = useState(defaultMonths ?? 12);
  const [amountText, setAmountText] = useState<string | null>(null);

  const safeAmount = clamp(amount, minAmount, maxAmount);
  const safeMonths = clamp(months, minMonths, maxMonths);
  const rate = siteConfig.interestRateMonthly;

  const result = useMemo(
    () => calculateLoan({ principal: safeAmount, monthlyRate: rate, months: safeMonths, method: siteConfig.interestMethod }),
    [safeAmount, safeMonths, rate],
  );

  const principalPct = result.totalRepayment > 0 ? (safeAmount / result.totalRepayment) * 100 : 100;
  const applyHref = { pathname: "/apply", query: { type, amount: String(safeAmount), term: String(safeMonths) } };

  function onTypeChange(value: string) {
    const next = getLoanByKey(value);
    if (!next) return;
    setType(next.key);
  }

  function commitAmountText(raw: string) {
    const digits = Number(raw.replace(/[^\d]/g, ""));
    if (Number.isFinite(digits) && digits > 0) setAmount(clamp(digits, minAmount, maxAmount));
    setAmountText(null);
  }

  return (
    <div className="grid overflow-hidden rounded-3xl border bg-card shadow-lift lg:grid-cols-[1.25fr_1fr] dark:shadow-none">
      {/* Inputs */}
      <div className="flex flex-col gap-8 p-6 sm:p-8">
        {!lockType ? (
          <div className="flex flex-col gap-2">
            <Label htmlFor={ids.type} className="font-semibold">
              {t("loanType")}
            </Label>
            <Select value={type} onValueChange={onTypeChange}>
              <SelectTrigger id={ids.type} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {loans.map((l) => (
                  <SelectItem key={l.key} value={l.key}>
                    {tl(`${l.key}.title`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <Label htmlFor={ids.amount} className="font-semibold">
              {t("amount")}
            </Label>
            <div className="relative w-44">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs font-semibold text-muted-foreground">
                TZS
              </span>
              <Input
                id={ids.amount}
                inputMode="numeric"
                aria-label={t("amountInput")}
                className="pl-11 text-right font-semibold tabular-nums"
                value={amountText ?? formatNumber(safeAmount, locale)}
                onChange={(e) => setAmountText(e.target.value)}
                onBlur={(e) => commitAmountText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitAmountText((e.target as HTMLInputElement).value);
                }}
              />
            </div>
          </div>
          <Slider
            thumbLabel={t("amount")}
            thumbValueText={formatTZS(safeAmount, locale)}
            min={minAmount}
            max={maxAmount}
            step={AMOUNT_STEP}
            value={[safeAmount]}
            onValueChange={([v]) => {
              setAmount(v);
              setAmountText(null);
            }}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
            <span>{formatTZS(minAmount, locale)}</span>
            <span>{formatTZS(maxAmount, locale)}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-end justify-between gap-3">
            <Label className="font-semibold">
              {t("term")}
            </Label>
            <span className="rounded-lg bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground tabular-nums">
              {tc("months", { count: safeMonths })}
            </span>
          </div>
          <Slider
            thumbLabel={t("term")}
            thumbValueText={tc("months", { count: safeMonths })}
            min={minMonths}
            max={maxMonths}
            step={1}
            value={[safeMonths]}
            onValueChange={([v]) => setMonths(v)}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{tc("months", { count: minMonths })}</span>
            <span>{tc("months", { count: maxMonths })}</span>
          </div>
        </div>

        <p className="flex items-center gap-2 rounded-xl bg-muted px-4 py-3 text-sm">
          <span className="font-semibold">{t("rate")}:</span>
          <span>{t("rateValue", { rate: formatPercent(rate, locale) })}</span>
          <span className="text-muted-foreground">· {t(`methods.${siteConfig.interestMethod}`)}</span>
        </p>
      </div>

      {/* Results */}
      <div className="flex flex-col bg-band p-6 text-band-foreground sm:p-8" aria-live="polite">
        <h3 className="text-sm font-semibold tracking-wide text-band-foreground/80 uppercase">{t("results")}</h3>
        <p className="mt-4 text-sm text-band-foreground/80">{t("monthly")}</p>
        <p className="font-heading text-4xl font-extrabold tabular-nums sm:text-5xl">
          {formatTZS(result.monthlyInstallment, locale)}
        </p>

        <dl className="mt-6 space-y-3 border-t border-band-foreground/15 pt-6 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-band-foreground/80">{t("principal")}</dt>
            <dd className="font-semibold tabular-nums">{formatTZS(safeAmount, locale)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-band-foreground/80">{t("totalInterest")}</dt>
            <dd className="font-semibold tabular-nums">{formatTZS(result.totalInterest, locale)}</dd>
          </div>
          <div className="flex justify-between gap-4 text-base">
            <dt className="font-semibold">{t("totalRepayment")}</dt>
            <dd className="font-bold tabular-nums">{formatTZS(result.totalRepayment, locale)}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold text-band-foreground/80">{t("breakdown")}</p>
          <div
            className="flex h-3 overflow-hidden rounded-full bg-band-foreground/15"
            role="img"
            aria-label={`${t("principalShare")} ${Math.round(principalPct)}%, ${t("interestShare")} ${Math.round(100 - principalPct)}%`}
          >
            <div className="h-full bg-band-foreground transition-[width] duration-300" style={{ width: `${principalPct}%` }} />
            <div className="h-full flex-1 bg-gold" />
          </div>
          <div className="mt-2 flex justify-between text-xs text-band-foreground/85">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-band-foreground" aria-hidden="true" />
              {t("principalShare")} {Math.round(principalPct)}%
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-gold" aria-hidden="true" />
              {t("interestShare")} {Math.round(100 - principalPct)}%
            </span>
          </div>
        </div>

        <Button asChild variant="gold" size="lg" className="mt-8 w-full">
          <Link href={applyHref}>
            {t("cta")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <p className="mt-4 flex gap-2 text-xs leading-relaxed text-band-foreground/80">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {t("disclaimer")}
        </p>
      </div>
    </div>
  );
}
