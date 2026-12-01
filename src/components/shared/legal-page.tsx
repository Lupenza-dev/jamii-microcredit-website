import { AlertTriangle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHero } from "./page-hero";

/** Last legal review date. PLACEHOLDER: update when the lawyer-reviewed text is published. */
const LAST_UPDATED = new Date("2026-01-01");

export async function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const t = await getTranslations();
  const locale = await getLocale();
  const sections = t.raw(`legal.${kind}.sections`) as { title: string; body: string }[];
  const date = new Intl.DateTimeFormat(locale === "sw" ? "sw-TZ" : "en-TZ", { dateStyle: "long" }).format(LAST_UPDATED);

  return (
    <>
      <PageHero
        title={t(`meta.pages.${kind}.title`)}
        description={t("legal.updated", { date })}
        crumbs={[{ label: t(`meta.pages.${kind}.title`) }]}
      />
      <section className="section">
        <div className="container-page max-w-3xl">
          <p className="mb-10 flex gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm font-medium">
            <AlertTriangle className="size-5 shrink-0 text-gold-text" aria-hidden="true" />
            {t("legal.placeholder")}
          </p>
          <div className="flex flex-col gap-8">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-xl font-bold">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
