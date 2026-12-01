import { ArrowRight, Eye, Handshake, HeartHandshake, Lightbulb, ScanEye, Scale, Target, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/shared/section-heading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const values = [
  { key: "integrity", icon: Scale },
  { key: "customer", icon: HeartHandshake },
  { key: "transparency", icon: ScanEye },
  { key: "community", icon: Users },
  { key: "innovation", icon: Lightbulb },
] as const;

export async function VisionMission({ variant = "short", className }: { variant?: "short" | "full"; className?: string }) {
  const t = await getTranslations("vision");
  const full = variant === "full";

  return (
    <section aria-labelledby="vision-title" className={cn("section bg-tint", className)}>
      <div className="container-page">
        <SectionHeading id="vision-title" eyebrow={t("eyebrow")} title={t("title")} />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="relative overflow-hidden rounded-2xl bg-band p-8 text-band-foreground">
            <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-60" />
            <div className="relative">
              <span className="flex size-12 items-center justify-center rounded-xl bg-gold text-gold-foreground">
                <Eye className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-bold text-band-foreground">{t("visionTitle")}</h3>
              <p className="mt-3 text-lg leading-relaxed text-band-foreground/90">{t("vision")}</p>
            </div>
          </article>
          <article className="rounded-2xl border bg-card p-8 shadow-soft dark:shadow-none">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <Target className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold">{t("missionTitle")}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t("mission")}</p>
          </article>
        </div>

        <h3 className="mt-14 text-center text-xl font-bold">{t("valuesTitle")}</h3>
        <ul className={cn("mt-6 grid gap-4", full ? "sm:grid-cols-2 lg:grid-cols-5" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5")}>
          {values.map(({ key, icon: Icon }) => (
            <li key={key} className="flex flex-col items-center rounded-2xl border bg-card p-5 text-center">
              <Icon className="size-7 text-primary" aria-hidden="true" />
              <span className="mt-3 font-bold">{t(`values.${key}.title`)}</span>
              {full ? <span className="mt-1.5 text-sm text-muted-foreground">{t(`values.${key}.text`)}</span> : null}
            </li>
          ))}
        </ul>

        {!full ? (
          <div className="mt-8 text-center">
            <Link href="/about" className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline">
              <Handshake className="size-4" aria-hidden="true" />
              {t("readMore")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
