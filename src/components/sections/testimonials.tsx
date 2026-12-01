import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonialsArePlaceholders } from "@/data/testimonials";
import { TestimonialsCarousel } from "./testimonials-carousel";

export async function Testimonials() {
  const t = await getTranslations("testimonials");
  return (
    <section aria-labelledby="testimonials-title" className="section overflow-hidden">
      <div className="container-page">
        <SectionHeading id="testimonials-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
        {testimonialsArePlaceholders ? (
          <p className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <Info className="size-3.5 shrink-0" aria-hidden="true" />
            {t("sampleNotice")}
          </p>
        ) : null}
        <div className="mt-10">
          <TestimonialsCarousel />
        </div>
      </div>
    </section>
  );
}
