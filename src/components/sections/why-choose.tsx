import { BadgePercent, HandHeart, MapPinned, Repeat, ShieldCheck, Timer } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { monthlyRate } from "@/lib/format";

const items = [
  { key: "pricing", icon: BadgePercent },
  { key: "fast", icon: Timer },
  { key: "flexible", icon: Repeat },
  { key: "local", icon: MapPinned },
  { key: "secure", icon: ShieldCheck },
  { key: "friendly", icon: HandHeart },
] as const;

export async function WhyChoose() {
  const t = await getTranslations("why");
  const rate = monthlyRate(await getLocale());

  return (
    <section aria-labelledby="why-title" className="section relative overflow-hidden bg-tint">
      <div className="container-page">
        <SectionHeading id="why-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, icon: Icon }, i) => (
            <FadeIn as="li" key={key} delay={(i % 3) * 0.06}>
              <div className="card-lift flex h-full gap-4 rounded-2xl border bg-card p-6 shadow-soft dark:shadow-none">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{t(`items.${key}.title`)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`items.${key}.text`, { rate })}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
