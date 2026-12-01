import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/shared/section-heading";
import { LoanCalculator } from "./loan-calculator";

export async function CalculatorSection() {
  const t = await getTranslations("calculator");
  return (
    <section id="calculator" aria-labelledby="calculator-title" className="section bg-tint">
      <div className="container-page">
        <SectionHeading id="calculator-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
        <div className="mt-12">
          <LoanCalculator />
        </div>
      </div>
    </section>
  );
}
