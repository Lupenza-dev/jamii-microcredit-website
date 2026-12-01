import { Building2, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/sections/contact-form";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { mapDirectionsHref, mapEmbedSrc, siteConfig, telHref, whatsappHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const { weekdays, saturday, sunday } = siteConfig.hours;

  const quick = [
    { icon: Phone, label: t("common.phone"), value: siteConfig.phone, href: telHref(siteConfig.phone), external: false },
    {
      icon: WhatsAppIcon,
      label: t("common.whatsapp"),
      value: t("common.chatOnWhatsapp"),
      href: whatsappHref(t("whatsapp.prefill")),
      external: true,
    },
    { icon: Mail, label: t("common.email"), value: siteConfig.email, href: `mailto:${siteConfig.email}`, external: false },
  ];

  return (
    <>
      <PageHero
        title={t("contactPage.title")}
        description={t("contactPage.description")}
        crumbs={[{ label: t("nav.contact") }]}
      />

      <section className="section">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="flex min-w-0 flex-col gap-6">
            <ul className="grid grid-cols-1 gap-4">
              {quick.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card-lift flex items-center gap-4 rounded-2xl border bg-card p-5"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">{label}</span>
                      <span className="block truncate text-lg font-bold">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border bg-card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Clock className="size-5 text-primary" aria-hidden="true" />
                {t("common.hours")}
              </h2>
              <dl className="mt-4 grid gap-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t("hours.weekdays")}</dt>
                  <dd className="font-semibold">{weekdays.open}–{weekdays.close}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t("hours.saturday")}</dt>
                  <dd className="font-semibold">{saturday.open}–{saturday.close}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t("hours.sunday")}</dt>
                  <dd className="font-semibold">{sunday ? `${sunday.open}–${sunday.close}` : t("hours.closed")}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="min-w-0 rounded-3xl border bg-card p-6 shadow-soft sm:p-8 dark:shadow-none">
            <h2 className="text-2xl font-bold">{t("contactPage.formTitle")}</h2>
            <p className="mt-1.5 mb-6 text-muted-foreground">{t("contactCta.form.description")}</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section id="branches" aria-labelledby="branches-title" className="section bg-tint">
        <div className="container-page">
          <h2 id="branches-title" className="text-3xl font-bold">{t("contactPage.branchesTitle")}</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <ul className="flex flex-col gap-4">
              {siteConfig.branches.map((b) => (
                <li key={b.id} className="rounded-2xl border bg-card p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-lg font-bold">
                      <Building2 className="size-5 text-primary" aria-hidden="true" />
                      {b.city}
                    </h3>
                    {b.isHeadOffice ? (
                      <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-bold text-gold-text">
                        {t("contactPage.headOffice")}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {b.address}
                  </p>
                  <a href={telHref(b.phone)} className="mt-2 flex gap-2 text-sm font-semibold text-primary hover:underline">
                    <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {b.phone}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-4">
              <div className="overflow-hidden rounded-2xl border">
                <iframe
                  src={mapEmbedSrc()}
                  title={t("contactCta.mapTitle")}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-80 w-full border-0 lg:h-[26rem]"
                />
              </div>
              <Button asChild variant="outline" className="self-start">
                <a href={mapDirectionsHref()} target="_blank" rel="noopener noreferrer">
                  <Navigation aria-hidden="true" />
                  {t("common.getDirections")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
