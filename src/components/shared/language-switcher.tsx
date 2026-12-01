"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Globe + EN | SW. Switches language while staying on the same page (and keeps query params). */
export function LanguageSwitcher({ className, tone = "default" }: { className?: string; tone?: "default" | "band" }) {
  const t = useTranslations("language");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    const search = typeof window !== "undefined" ? window.location.search : "";
    startTransition(() => {
      router.replace(pathname + search, { locale: next, scroll: false });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn("flex items-center gap-1 text-sm font-semibold", isPending && "opacity-60", className)}
    >
      <Globe aria-hidden="true" className={cn("mr-0.5 size-4", tone === "band" ? "text-band-foreground/80" : "text-muted-foreground")} />
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 ? (
            <span aria-hidden="true" className={tone === "band" ? "text-band-foreground/50" : "text-muted-foreground/60"}>
              |
            </span>
          ) : null}
          <button
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-current={l === locale ? "true" : undefined}
            className={cn(
              "inline-flex min-h-8 min-w-8 items-center justify-center rounded-md px-1.5 uppercase transition-colors",
              l === locale
                ? tone === "band"
                  ? "text-gold"
                  : "text-primary"
                : tone === "band"
                  ? "text-band-foreground/80 hover:text-band-foreground"
                  : "text-muted-foreground hover:text-foreground",
            )}
          >
            {l}
            <span className="sr-only"> ({t(l)})</span>
          </button>
        </span>
      ))}
    </div>
  );
}
