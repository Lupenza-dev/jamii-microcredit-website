import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Button } from "@/components/ui/button";
import { mapDirectionsHref, mapEmbedSrc, siteConfig, telHref, whatsappHref } from "@/config/site";
import { ContactForm } from "./contact-form";

export async function ContactCta() {
  const t = await getTranslations();
  const { weekdays, saturday, sunday } = siteConfig.hours;

  return (
    <section id="visit-us" aria-labelledby="cta-title" className="section relative overflow-hidden bg-band text-band-foreground">
      <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-50" />
      <div aria-hidden="true" className="absolute -bottom-32 -left-32 size-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="container-page relative grid gap-12 lg:grid-cols-2">
        <div>
          <h2 id="cta-title" className="text-3xl font-extrabold text-band-foreground sm:text-4xl lg:text-5xl">
            {t("contactCta.title")}
          </h2>
          <p className="mt-4 max-w-lg text-lg text-band-foreground/85">{t("contactCta.text")}</p>

          <a
            href={telHref(siteConfig.phone)}
            className="mt-8 inline-flex items-center gap-4 rounded-2xl bg-band-foreground/10 px-5 py-4 ring-1 ring-band-foreground/20 transition-colors hover:bg-band-foreground/15"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-gold text-gold-foreground">
              <Phone className="size-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm text-band-foreground/80">{t("common.callNow")}</span>
              <span className="block font-heading text-2xl font-extrabold tracking-wide sm:text-3xl">{siteConfig.phone}</span>
            </span>
          </a>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="gold">
              <a href={whatsappHref(t("whatsapp.prefill"))} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />
                {t("common.chatOnWhatsapp")}
              </a>
            </Button>
            <Button asChild size="lg" variant="onBand">
              <a href={mapDirectionsHref()} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" />
                {t("common.getDirections")}
              </a>
            </Button>
          </div>

          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 text-sm font-bold">
                <MapPin className="size-5 shrink-0 text-gold" aria-hidden="true" />
                {t("common.address")}
              </dt>
              <dd className="mt-1 pl-7 text-sm text-band-foreground/85">
                {siteConfig.address.street}, {siteConfig.address.city}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-sm font-bold">
                <Clock className="size-5 shrink-0 text-gold" aria-hidden="true" />
                {t("common.hours")}
              </dt>
              <dd className="mt-1 pl-7 text-sm text-band-foreground/85">
                  {t("hours.weekdays")}: {weekdays.open}–{weekdays.close}
                  <br />
                  {t("hours.saturday")}: {saturday.open}–{saturday.close}
                  <br />
                  {t("hours.sunday")}: {sunday ? `${sunday.open}–${sunday.close}` : t("hours.closed")}
              </dd>
            </div>
          </dl>

          <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-band-foreground/20">
            <iframe
              src={mapEmbedSrc()}
              title={t("contactCta.mapTitle")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0 sm:h-64"
            />
          </div>
        </div>

        <div className="self-start rounded-3xl bg-card p-6 text-card-foreground shadow-lift sm:p-8">
          <h3 className="text-2xl font-bold">{t("contactCta.form.title")}</h3>
          <p className="mt-1.5 mb-6 text-muted-foreground">{t("contactCta.form.description")}</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
