import { Phone } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FaqList } from "@/components/sections/faq-section";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { siteConfig, telHref, whatsappHref } from "@/config/site";
import { faqGroups, type FaqGroup } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";
import { faqValues } from "@/components/sections/faq-section";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "faq", "/faq");
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const groups = Object.keys(faqGroups) as FaqGroup[];
  const values = await faqValues();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      faqGroups[g].map((id) => ({
        "@type": "Question",
        name: t(`faq.items.${id}.q`),
        acceptedAnswer: { "@type": "Answer", text: t(`faq.items.${id}.a`, values) },
      })),
    ),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow={t("faq.eyebrow")}
        title={t("meta.pages.faq.title")}
        description={t("faq.description")}
        crumbs={[{ label: t("nav.faq") }]}
      />
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label={t("faq.eyebrow")} className="hidden lg:block">
            <ul className="sticky top-28 flex flex-col gap-1">
              {groups.map((g) => (
                <li key={g}>
                  <a href={`#faq-${g}`} className="block rounded-lg px-3 py-2 font-semibold text-muted-foreground hover:bg-muted hover:text-foreground">
                    {t(`faq.groups.${g}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-14">
            {groups.map((g) => (
              <section key={g} id={`faq-${g}`} aria-labelledby={`faq-${g}-title`}>
                <h2 id={`faq-${g}-title`} className="mb-6 text-2xl font-bold">
                  {t(`faq.groups.${g}`)}
                </h2>
                <FaqList ids={faqGroups[g]} idPrefix={g} />
              </section>
            ))}

            <div className="rounded-3xl bg-band p-8 text-band-foreground">
              <h2 className="text-2xl font-bold text-band-foreground">{t("faq.stillTitle")}</h2>
              <p className="mt-2 text-band-foreground/85">{t("faq.stillText")}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="gold" size="lg">
                  <a href={telHref(siteConfig.phone)}>
                    <Phone aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                </Button>
                <Button asChild variant="onBand" size="lg">
                  <a href={whatsappHref(t("whatsapp.prefill"))} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-5" />
                    {t("common.chatOnWhatsapp")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
