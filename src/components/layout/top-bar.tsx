import { Clock, Mail, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { siteConfig, telHref } from "@/config/site";

export async function TopBar() {
  const t = await getTranslations("hours");
  const { weekdays, saturday } = siteConfig.hours;

  return (
    <div className="hidden bg-band text-band-foreground md:block">
      <div className="container-page flex h-9 items-center justify-between gap-6 text-xs">
        <div className="flex items-center gap-6">
          <a href={telHref(siteConfig.phone)} className="inline-flex items-center gap-1.5 hover:underline">
            <Phone className="size-3.5" aria-hidden="true" />
            {siteConfig.phone}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-1.5 hover:underline">
            <Mail className="size-3.5" aria-hidden="true" />
            {siteConfig.email}
          </a>
          <span className="inline-flex items-center gap-1.5 text-band-foreground/85">
            <Clock className="size-3.5" aria-hidden="true" />
            {t("short", {
              weekdays: `${weekdays.open}–${weekdays.close}`,
              saturday: `${saturday.open}–${saturday.close}`,
            })}
          </span>
        </div>
        <LanguageSwitcher tone="band" className="lg:hidden" />
      </div>
    </div>
  );
}
