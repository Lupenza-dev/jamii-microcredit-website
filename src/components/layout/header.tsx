"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { loans } from "@/data/loans";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";
import { isActivePath, mainNav } from "./nav-items";

const linkBase =
  "inline-flex h-10 items-center rounded-lg px-3 text-sm font-semibold transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [home, ...rest] = mainNav;
  const loansActive = isActivePath(pathname, "/loans");

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-200",
        scrolled
          ? "border-border bg-background/85 shadow-soft backdrop-blur-md supports-[backdrop-filter]:bg-background/70"
          : "border-transparent bg-background",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="rounded-lg">
          <Logo />
          <span className="sr-only">{t("common.home")}</span>
        </Link>

        <NavigationMenu aria-label={t("nav.label")} className="hidden lg:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuLink asChild active={isActivePath(pathname, home.href)}>
                <Link
                  href={home.href}
                  className={cn(linkBase, isActivePath(pathname, home.href) ? "text-primary" : "text-foreground/80")}
                >
                  {t(`nav.${home.key}`)}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn("h-10 px-3 font-semibold", loansActive ? "text-primary" : "text-foreground/80")}
              >
                {t("nav.loans")}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[min(92vw,560px)] gap-1 p-2 md:grid-cols-2">
                  {loans.map((loan) => (
                    <li key={loan.key}>
                      <NavigationMenuLink asChild>
                        <Link href={`/loans/${loan.slug}`} className="flex items-start gap-3 rounded-xl p-3 hover:bg-muted">
                          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                            <loan.icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="flex flex-col gap-1">
                            <span className="text-sm font-semibold text-foreground">
                              {t(`loans.items.${loan.key}.title`)}
                            </span>
                            <span className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                              {t(`loans.items.${loan.key}.short`)}
                            </span>
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                  <li className="md:col-span-2">
                    <NavigationMenuLink asChild>
                      <Link
                        href="/loans"
                        className="flex items-center justify-between rounded-xl bg-tint p-3 text-sm font-semibold text-primary hover:bg-secondary"
                      >
                        <span>
                          {t("nav.allLoans")}
                          <span className="block text-xs font-normal text-muted-foreground">{t("nav.allLoansText")}</span>
                        </span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {rest.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <NavigationMenuItem key={item.key}>
                  <NavigationMenuLink asChild active={active}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(linkBase, active ? "text-primary" : "text-foreground/80")}
                    >
                      {t(`nav.${item.key}`)}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitcher className="hidden lg:flex" />
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/apply">{t("common.applyNow")}</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
