import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { siteConfig } from "@/config/site";
import type { FaqId } from "@/data/faqs";
import { Link } from "@/i18n/navigation";
import { formatTZS, monthlyRate } from "@/lib/format";

/** Values interpolated into FAQ answers. */
export async function faqValues() {
  const locale = await getLocale();
  return {
    min: formatTZS(siteConfig.minLoan, locale),
    max: formatTZS(siteConfig.maxLoan, locale),
    rate: monthlyRate(locale),
    methods: new Intl.ListFormat(locale === "sw" ? "sw" : "en", { type: "conjunction" }).format(siteConfig.mobileMoney),
    minHours: siteConfig.disbursementHours.min,
    maxHours: siteConfig.disbursementHours.max,
  };
}

export async function FaqList({ ids, idPrefix = "faq" }: { ids: readonly FaqId[]; idPrefix?: string }) {
  const t = await getTranslations("faq.items");
  const v = await faqValues();
  return (
    <Accordion type="single" collapsible className="flex flex-col gap-3">
      {ids.map((id) => (
        <AccordionItem
          key={id}
          value={`${idPrefix}-${id}`}
          className="rounded-2xl border bg-card px-5 shadow-soft last:border-b dark:shadow-none"
        >
          <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">{t(`${id}.q`)}</AccordionTrigger>
          <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
            {t(`${id}.a`, v)}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export async function FaqSection({ ids }: { ids: readonly FaqId[] }) {
  const t = await getTranslations("faq");
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading id="faq-title" align="left" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
          <Link href="/faq" className="mt-6 inline-flex items-center gap-1.5 font-bold text-primary hover:underline">
            {t("viewAll")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <FaqList ids={ids} />
      </div>
    </section>
  );
}
