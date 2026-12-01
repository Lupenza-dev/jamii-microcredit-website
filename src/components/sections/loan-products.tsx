import { ArrowRight, Check } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { loans } from "@/data/loans";
import { Link } from "@/i18n/navigation";
import { monthlyRate } from "@/lib/format";
import { cn } from "@/lib/utils";

export async function LoanProducts({ headingAs = "h2", className }: { headingAs?: "h1" | "h2"; className?: string }) {
  const t = await getTranslations();
  const locale = await getLocale();
  const rate = monthlyRate(locale);
  const ItemHeading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="loans" aria-labelledby="loans-title" className={cn("section", className)}>
      <div className="container-page">
        <SectionHeading
          id="loans-title"
          as={headingAs}
          eyebrow={t("loans.eyebrow")}
          title={t("loans.title")}
          description={t("loans.description")}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loans.map((loan, i) => {
            const highlights = t.raw(`loans.items.${loan.key}.highlights`) as string[];
            const title = t(`loans.items.${loan.key}.title`);
            return (
              <FadeIn as="li" key={loan.key} delay={i * 0.06} className="flex">
                <article className="card-lift group relative flex w-full flex-col rounded-2xl border bg-card p-6 shadow-soft dark:shadow-none">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <loan.icon className="size-6" aria-hidden="true" />
                  </span>
                  <ItemHeading className="mt-5 text-xl font-bold">{title}</ItemHeading>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`loans.items.${loan.key}.short`)}</p>
                  <ul className="mt-5 space-y-2.5">
                    {highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <p className="mb-4 inline-flex rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-text">
                      {t("common.fromRate", { rate })}
                    </p>
                    <Link
                      href={`/loans/${loan.slug}`}
                      className="flex items-center gap-1.5 text-sm font-bold text-primary after:absolute after:inset-0 after:rounded-2xl hover:underline"
                    >
                      {t("common.learnMore")}
                      <span className="sr-only">: {title}</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
