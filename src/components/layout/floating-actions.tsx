import { FileText, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { siteConfig, telHref, whatsappHref } from "@/config/site";
import { Link } from "@/i18n/navigation";

/**
 * Mobile (< md): sticky bottom bar with Call · WhatsApp · Apply.
 * Tablet/desktop (≥ md): floating WhatsApp button bottom-right.
 */
export async function FloatingActions() {
  const t = await getTranslations();
  const wa = whatsappHref(t("whatsapp.prefill"));

  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("whatsapp.button")}
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-[#0b3d1f] shadow-lift transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/50 md:flex"
      >
        <WhatsAppIcon className="size-7" />
      </a>

      <nav
        aria-label={t("mobileBar.label")}
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="grid grid-cols-3">
          <li>
            <a href={telHref(siteConfig.phone)} className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-foreground">
              <Phone className="size-5 text-primary" aria-hidden="true" />
              {t("mobileBar.call")}
            </a>
          </li>
          <li>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-foreground">
              <WhatsAppIcon className="size-5 text-[#1fae55] dark:text-[#25D366]" />
              {t("mobileBar.whatsapp")}
            </a>
          </li>
          <li className="p-2">
            <Link href="/apply" className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gold text-sm font-bold text-gold-foreground">
              <FileText className="size-4" aria-hidden="true" />
              {t("mobileBar.apply")}
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
