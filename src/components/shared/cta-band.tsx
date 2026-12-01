import { ArrowRight, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { siteConfig, telHref, whatsappHref } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { WhatsAppIcon } from "./brand-icons";

/** Compact call-to-action band used at the bottom of inner pages. */
export async function CtaBand({
  title,
  text,
  applyHref = "/apply",
}: {
  title: string;
  text: string;
  applyHref?: string | { pathname: string; query: Record<string, string> };
}) {
  const t = await getTranslations();
  return (
    <section className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-band px-6 py-12 text-band-foreground sm:px-12">
          <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-50" />
          <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full bg-gold/25 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold text-band-foreground">{title}</h2>
              <p className="mt-3 text-lg text-band-foreground/85">{text}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild size="lg" variant="gold">
                <Link href={applyHref}>
                  {t("common.applyNow")}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="onBand">
                <a href={telHref(siteConfig.phone)}>
                  <Phone aria-hidden="true" />
                  {t("common.callUs")}
                </a>
              </Button>
              <Button asChild size="lg" variant="onBand">
                <a href={whatsappHref(t("whatsapp.prefill"))} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" />
                  {t("common.whatsapp")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
