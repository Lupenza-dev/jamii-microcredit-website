import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/shared/brand-icons";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { Logo } from "@/components/shared/logo";
import { siteConfig, telHref } from "@/config/site";
import { loans } from "@/data/loans";
import { Link } from "@/i18n/navigation";

const socialIcons = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  x: XIcon,
  linkedin: LinkedInIcon,
} as const;

export async function Footer() {
  const t = await getTranslations();
  const year = new Date().getFullYear();
  const socials = (Object.keys(siteConfig.socials) as (keyof typeof siteConfig.socials)[]).filter(
    (k) => siteConfig.socials[k],
  );
  const { weekdays, saturday, sunday } = siteConfig.hours;

  const linkClass = "text-sm text-muted-foreground transition-colors hover:text-primary";

  return (
    <footer className="border-t bg-tint pb-24 md:pb-0">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-block rounded-lg">
            <Logo />
          <span className="sr-only">{t("common.home")}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{t("footer.description")}</p>
          {/* <p className="mt-4 max-w-xs rounded-xl border bg-card p-3 text-xs leading-relaxed text-muted-foreground">
            {t("footer.licence", { licence: siteConfig.licenceNumber })}
          </p> */}
        </div>

        <nav aria-labelledby="footer-loans">
          <h2 id="footer-loans" className="text-sm font-bold text-foreground">
            {t("footer.loans")}
          </h2>
          <ul className="mt-4 space-y-3">
            {loans.map((loan) => (
              <li key={loan.key}>
                <Link href={`/loans/${loan.slug}`} className={linkClass}>
                  {t(`loans.items.${loan.key}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="text-sm font-bold text-foreground">
            {t("footer.company")}
          </h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/about" className={linkClass}>{t("nav.about")}</Link></li>
            <li><Link href="/contact" className={linkClass}>{t("nav.contact")}</Link></li>
            <li><Link href="/privacy" className={linkClass}>{t("footer.privacy")}</Link></li>
            <li><Link href="/terms" className={linkClass}>{t("footer.terms")}</Link></li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-support">
          <h2 id="footer-support" className="text-sm font-bold text-foreground">
            {t("footer.support")}
          </h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/how-to-apply" className={linkClass}>{t("nav.howToApply")}</Link></li>
            <li><Link href="/apply" className={linkClass}>{t("common.applyNow")}</Link></li>
            <li><Link href="/faq" className={linkClass}>{t("nav.faq")}</Link></li>
            <li><Link href="/#calculator" className={linkClass}>{t("common.calculateLoan")}</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-foreground">{t("footer.contact")}</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <address className="not-italic">
                {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.country}
              </address>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                <a href={telHref(siteConfig.phone)} className="inline-block py-0.5 hover:text-primary">{siteConfig.phone}</a>
                <a href={telHref(siteConfig.phoneSecondary)} className="inline-block py-0.5 hover:text-primary">{siteConfig.phoneSecondary}</a>
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-primary">{siteConfig.email}</a>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {t("hours.weekdays")}: {weekdays.open}–{weekdays.close}
                <br />
                {t("hours.saturday")}: {saturday.open}–{saturday.close}
                <br />
                {t("hours.sunday")}: {sunday ? `${sunday.open}–${sunday.close}` : t("hours.closed")}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-sm text-muted-foreground md:flex-row">
          <p>{t("footer.rights", { year, name: siteConfig.name })}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {socials.length > 0 ? (
              <ul className="flex items-center gap-1" aria-label={t("footer.followUs")}>
                {socials.map((key) => {
                  const Icon = socialIcons[key];
                  return (
                    <li key={key}>
                      <a
                        href={siteConfig.socials[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t(`footer.social.${key}`)}
                        className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary hover:text-primary"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
            <LanguageSwitcher />
            <Link href="/privacy" className="hover:text-primary">{t("footer.privacy")}</Link>
            <Link href="/terms" className="hover:text-primary">{t("footer.terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
