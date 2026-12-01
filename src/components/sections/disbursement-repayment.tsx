import { Banknote, Building2, CalendarClock, CheckCircle2, Clock, Landmark, PiggyBank, Smartphone, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export async function DisbursementRepayment({ className }: { className?: string }) {
  const t = await getTranslations("disbursement");
  const { lipaNamba, bankName, accountNumber } = siteConfig.repayment;
  const hasPayDetails = Boolean(lipaNamba || bankName || accountNumber);

  const repaymentOptions = [
    { key: "mobile", icon: Smartphone },
    { key: "bank", icon: Landmark },
    { key: "salary", icon: Banknote },
    { key: "branch", icon: Building2 },
  ] as const;

  return (
    <section id="disbursement" aria-labelledby="disb-title" className={cn("section", className)}>
      <div className="container-page">
        <SectionHeading id="disb-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Disbursement */}
          <article className="flex flex-col rounded-2xl border bg-card p-6 shadow-soft sm:p-8 dark:shadow-none">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <Banknote className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold">{t("disbursementTitle")}</h3>
            <p className="mt-2 text-muted-foreground">{t("disbursementText")}</p>

            <p className="mt-6 flex items-center gap-3 rounded-xl bg-gold/12 p-4 font-semibold">
              <Clock className="size-5 shrink-0 text-gold-text" aria-hidden="true" />
              {t("timeline", { min: siteConfig.disbursementHours.min, max: siteConfig.disbursementHours.max })}
            </p>

            <h4 className="mt-6 text-sm font-bold text-muted-foreground">{t("channels")}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              <li className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium">
                <Landmark className="size-4 text-primary" aria-hidden="true" />
                {t("bankTransfer")}
              </li>
              {siteConfig.mobileMoney.map((m) => (
                <li key={m} className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium">
                  <Smartphone className="size-4 text-primary" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </article>

          {/* Repayment */}
          <article className="flex flex-col rounded-2xl border bg-card p-6 shadow-soft sm:p-8 dark:shadow-none">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <PiggyBank className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold">{t("repaymentTitle")}</h3>
            <p className="mt-2 text-muted-foreground">{t("repaymentText")}</p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {repaymentOptions.map(({ key, icon: Icon }) => (
                <li key={key} className="flex items-center gap-3 rounded-xl bg-muted/60 p-3 text-sm font-medium">
                  <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  {t(`options.${key}`)}
                </li>
              ))}
            </ul>

            <p className="mt-4 flex items-center gap-2 text-sm font-medium">
              <CalendarClock className="size-4 text-primary" aria-hidden="true" />
              {t("schedules")}
            </p>
            <p className="mt-4 flex gap-3 rounded-xl border border-success/30 bg-success/8 p-4 text-sm">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              {t("early")}
            </p>

            <div className="mt-6 rounded-xl border border-dashed p-4">
              <h4 className="text-sm font-bold">{t("payDetails")}</h4>
              {hasPayDetails ? (
                <dl className="mt-3 grid gap-2 text-sm">
                  {lipaNamba ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{t("lipaNamba")}</dt>
                      <dd className="font-mono font-semibold">{lipaNamba}</dd>
                    </div>
                  ) : null}
                  {bankName ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{t("bank")}</dt>
                      <dd className="font-semibold">{bankName}</dd>
                    </div>
                  ) : null}
                  {accountNumber ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{t("account")}</dt>
                      <dd className="font-mono font-semibold">{accountNumber}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : (
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                  {t("detailsPending")}
                </p>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
