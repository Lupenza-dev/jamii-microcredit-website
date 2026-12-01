import { Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ApplyForm } from "@/components/apply/apply-form";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { PageHero } from "@/components/shared/page-hero";
import { siteConfig, telHref, whatsappHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/apply">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "apply", "/apply");
}

export default async function ApplyPage({ params }: PageProps<"/[locale]/apply">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <PageHero title={t("apply.title")} description={t("apply.description")} crumbs={[{ label: t("common.applyNow") }]} />
      <section className="section pt-10 sm:pt-12">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0">
            {/* useSearchParams (prefill) requires a Suspense boundary for static rendering */}
            <Suspense fallback={<div className="h-[600px] animate-pulse rounded-3xl bg-muted" />}>
              <ApplyForm />
            </Suspense>
          </div>
          <aside className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-band p-6 text-band-foreground">
              <ShieldCheck className="size-7 text-gold" aria-hidden="true" />
              <p className="mt-3 text-sm leading-relaxed text-band-foreground/90">{t("apply.secure")}</p>
              <p className="mt-3 text-xs text-band-foreground/75">{t("footer.licence", { licence: siteConfig.licenceNumber })}</p>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <p className="font-bold">{t("faq.stillTitle")}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t("faq.stillText")}</p>
              <a href={telHref(siteConfig.phone)} className="mt-4 flex items-center gap-2 font-semibold text-primary hover:underline">
                <Phone className="size-4" aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <a
                href={whatsappHref(t("whatsapp.prefill"))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                <WhatsAppIcon className="size-4" />
                {t("common.chatOnWhatsapp")}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
