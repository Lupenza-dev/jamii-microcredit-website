import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CalculatorSection } from "@/components/sections/calculator-section";
import { ContactCta } from "@/components/sections/contact-cta";
import { DisbursementRepayment } from "@/components/sections/disbursement-repayment";
import { FaqSection } from "@/components/sections/faq-section";
import { Hero } from "@/components/sections/hero";
import { HowToApply } from "@/components/sections/how-to-apply";
import { LoanProducts } from "@/components/sections/loan-products";
import { Requirements } from "@/components/sections/requirements";
import { StatsBar } from "@/components/sections/stats-bar";
import { Testimonials } from "@/components/sections/testimonials";
import { VisionMission } from "@/components/sections/vision-mission";
import { WhyChoose } from "@/components/sections/why-choose";
import { homeFaqs } from "@/data/faqs";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor(locale, "/") };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      {/* <StatsBar /> */}
      <LoanProducts />
      {/* <CalculatorSection /> */}
      <HowToApply />
      <Requirements />
      <DisbursementRepayment />
      <WhyChoose />
      <Testimonials />
      {/* <VisionMission /> */}
      {/* <FaqSection ids={homeFaqs} /> */}
      {/* <ContactCta /> */}
    </>
  );
}
