"use client";

import { useLocale, useTranslations } from "next-intl";
import type { FieldError } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { formatTZS } from "@/lib/format";

/** Renders a translated validation message from a zod message key. */
export function FormError({ error, id }: { error?: FieldError; id: string }) {
  const t = useTranslations("validation");
  const locale = useLocale();
  if (!error?.message) return null;

  const key = error.message;
  const values = {
    min: key === "termRange" ? String(siteConfig.minTermMonths) : formatTZS(siteConfig.minLoan, locale),
    max: key === "termRange" ? String(siteConfig.maxTermMonths) : formatTZS(siteConfig.maxLoan, locale),
  };
  const known = t.has(key);

  return (
    <p id={id} role="alert" className="text-sm font-medium text-destructive">
      {known ? t(key, values) : t("required")}
    </p>
  );
}
