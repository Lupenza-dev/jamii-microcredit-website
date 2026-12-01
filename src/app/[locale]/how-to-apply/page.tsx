import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DisbursementRepayment } from "@/components/sections/disbursement-repayment";
import { HowToApply } from "@/components/sections/how-to-apply";
import { Requirements } from "@/components/sections/requirements";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/how-to-apply">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "howToApply", "/how-to-apply");
}

export default async function HowToApplyPage({ params }: PageProps<"/[locale]/how-to-apply">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <PageHero
        eyebrow={t("howToApply.eyebrow")}
        title={t("howToApplyPage.title")}
        description={t("howToApplyPage.description")}
        crumbs={[{ label: t("nav.howToApply") }]}
      />
      <HowToApply />
      <Requirements />
      <DisbursementRepayment />
      <CtaBand title={t("howToApplyPage.ctaTitle")} text={t("howToApplyPage.ctaText")} />
    </>
  );
}
