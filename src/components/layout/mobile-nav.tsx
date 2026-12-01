"use client";

import { Menu, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { Logo } from "@/components/shared/logo";
import { ThemeSegmented } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig, telHref } from "@/config/site";
import { loans } from "@/data/loans";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { isActivePath, mainNav } from "./nav-items";

export function MobileNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const itemClass = (active: boolean) =>
    cn(
      "flex min-h-11 items-center rounded-lg px-3 text-base font-semibold transition-colors hover:bg-muted",
      active ? "bg-secondary text-primary" : "text-foreground",
    );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("common.openMenu")}>
          <Menu className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" showCloseButton={false} className="w-[88vw] max-w-sm gap-0 overflow-y-auto p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <Logo />
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label={t("common.closeMenu")}>
              <X className="size-5" aria-hidden="true" />
            </Button>
          </SheetClose>
        </div>
        <SheetTitle className="sr-only">{t("nav.label")}</SheetTitle>
        <SheetDescription className="sr-only">{t("footer.description")}</SheetDescription>

        <nav aria-label={t("nav.label")} className="flex flex-col gap-1 p-4">
          <Link href="/" onClick={close} className={itemClass(isActivePath(pathname, "/"))}>
            {t("nav.home")}
          </Link>

          <p className="mt-3 mb-1 px-3 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
            {t("nav.loans")}
          </p>
          {loans.map((loan) => {
            const href = `/loans/${loan.slug}`;
            return (
              <Link key={loan.key} href={href} onClick={close} className={cn(itemClass(isActivePath(pathname, href)), "gap-3 font-medium")}>
                <loan.icon className="size-5 text-primary" aria-hidden="true" />
                {t(`loans.items.${loan.key}.title`)}
              </Link>
            );
          })}
          <Link href="/loans" onClick={close} className={cn(itemClass(pathname === "/loans"), "text-sm text-primary")}>
            {t("nav.allLoans")}
          </Link>

          <Separator className="my-3" />
          {mainNav.slice(1).map((item) => (
            <Link key={item.key} href={item.href} onClick={close} className={itemClass(isActivePath(pathname, item.href))}>
              {t(`nav.${item.key}`)}
            </Link>
          ))}
          <Link href="/faq" onClick={close} className={itemClass(isActivePath(pathname, "/faq"))}>
            {t("nav.faq")}
          </Link>
        </nav>

        <div className="mt-auto flex flex-col gap-4 border-t bg-tint p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-muted-foreground">{t("language.title")}</span>
            <LanguageSwitcher />
          </div>
          <ThemeSegmented />
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="lg" className="px-3">
              <a href={telHref(siteConfig.phone)}>
                <Phone aria-hidden="true" />
                {t("common.callUs")}
              </a>
            </Button>
            <Button asChild size="lg" className="px-3">
              <Link href="/apply" onClick={close}>
                {t("common.applyNow")}
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
