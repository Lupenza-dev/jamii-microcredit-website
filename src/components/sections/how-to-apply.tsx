import { ArrowRight, Building2, FileCheck2, Laptop, ListChecks, PhoneCall, Search, Wallet } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig, telHref } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const steps = [
  { key: "choose", icon: ListChecks },
  { key: "prepare", icon: FileCheck2 },
  { key: "apply", icon: Laptop },
  { key: "assessment", icon: Search },
  { key: "receive", icon: Wallet },
] as const;

export async function HowToApply({ className, showWays = true }: { className?: string; showWays?: boolean }) {
  const t = await getTranslations("howToApply");

  const ways = [
    { key: "online", icon: Laptop, href: "/apply", external: false, cta: t("ways.online.cta") },
    { key: "call", icon: PhoneCall, href: telHref(siteConfig.phone), external: true, cta: t("ways.call.cta", { phone: siteConfig.phone }) },
    { key: "branch", icon: Building2, href: "/contact#branches", external: false, cta: t("ways.branch.cta") },
  ] as const;

  return (
    <section id="how-to-apply" aria-labelledby="how-title" className={cn("section", className)}>
      <div className="container-page">
        <SectionHeading id="how-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
          <span
            aria-hidden="true"
            className="absolute top-7 right-[10%] left-[10%] hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-gold/60 md:block"
          />
          {steps.map(({ key, icon: Icon }, i) => (
            <FadeIn as="li" key={key} delay={i * 0.08} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl border-4 border-background bg-primary text-primary-foreground shadow-soft">
                <Icon className="size-6" aria-hidden="true" />
                <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-gold text-xs font-extrabold text-gold-foreground">
                  {i + 1}
                </span>
              </span>
              <div>
                <h3 className="text-lg font-bold">{t(`steps.${key}.title`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`steps.${key}.text`)}</p>
              </div>
            </FadeIn>
          ))}
        </ol>

        {showWays ? (
          <>
            <h3 className="mt-20 text-center text-2xl font-bold">{t("waysTitle")}</h3>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {ways.map(({ key, icon: Icon, href, external, cta }) => {
                const linkClass =
                  "flex items-center gap-1.5 text-sm font-bold text-primary after:absolute after:inset-0 after:rounded-2xl hover:underline";
                return (
                  <li key={key} className="card-lift group relative flex flex-col rounded-2xl border bg-card p-6 shadow-soft dark:shadow-none">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-gold/15 text-gold-text">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h4 className="mt-4 text-lg font-bold">{t(`ways.${key}.title`)}</h4>
                    <p className="mt-1.5 mb-5 text-sm text-muted-foreground">{t(`ways.${key}.text`)}</p>
                    <div className="mt-auto">
                      {external ? (
                        <a href={href} className={linkClass}>
                          {cta}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link href={href} className={linkClass}>
                          {cta}
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
}
