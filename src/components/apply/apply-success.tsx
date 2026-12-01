"use client";

import { CheckCircle2, FileCheck2, Home } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function ApplySuccess({ reference, name }: { reference: string; name: string }) {
  const t = useTranslations("apply.success");
  const steps = t.raw("next") as string[];

  return (
    <div role="status" className="rounded-3xl border bg-card p-6 text-center shadow-soft sm:p-10 dark:shadow-none">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/12 text-success">
        <CheckCircle2 className="size-9" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-3xl font-bold">{t("title")}</h2>
      <p className="mt-2 text-lg text-muted-foreground">{t("text", { name })}</p>

      <div className="mx-auto mt-8 max-w-sm rounded-2xl border-2 border-dashed border-gold/60 bg-gold/8 p-5">
        <p className="text-sm font-semibold text-muted-foreground">{t("reference")}</p>
        <p className="mt-1 font-mono text-2xl font-bold tracking-wider select-all">{reference}</p>
        <p className="mt-2 text-xs text-muted-foreground">{t("referenceHint")}</p>
      </div>

      <div className="mx-auto mt-10 max-w-lg text-left">
        <h3 className="text-lg font-bold">{t("nextTitle")}</h3>
        <ol className="mt-4 space-y-4">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="pt-0.5 text-sm leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/">
            <Home aria-hidden="true" />
            {t("home")}
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/how-to-apply#requirements">
            <FileCheck2 aria-hidden="true" />
            {t("requirements")}
          </Link>
        </Button>
      </div>
    </div>
  );
}
