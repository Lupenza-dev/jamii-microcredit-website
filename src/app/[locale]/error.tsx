"use client";

import { RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  return (
    <section className="section">
      <div className="container-page flex max-w-xl flex-col items-center text-center">
        <h1 className="text-3xl font-bold">{t("title")}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t("text")}</p>
        <Button size="lg" className="mt-8" onClick={reset}>
          <RotateCcw aria-hidden="true" />
          {t("retry")}
        </Button>
      </div>
    </section>
  );
}
