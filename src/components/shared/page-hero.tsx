import { ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface Crumb {
  href?: string;
  label: string;
}

export async function PageHero({
  eyebrow,
  title,
  description,
  crumbs = [],
  children,
  aside,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  const t = await getTranslations("common");
  const trail: Crumb[] = [{ href: "/", label: t("home") }, ...crumbs];

  return (
    <section className={cn("relative overflow-hidden border-b bg-tint", className)}>
      <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className={cn("container-page relative py-12 sm:py-16", aside && "grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]")}>
        <div>
          <nav aria-label={t("breadcrumb")} className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              {trail.map((c, i) => {
                const last = i === trail.length - 1;
                return (
                  <li key={`${c.label}-${i}`} className="flex items-center gap-1">
                    {i > 0 ? <ChevronRight className="size-3.5" aria-hidden="true" /> : null}
                    {c.href && !last ? (
                      <Link href={c.href} className="hover:text-primary hover:underline">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current={last ? "page" : undefined} className={last ? "font-medium text-foreground" : undefined}>
                        {c.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
          {eyebrow ? (
            <p className="mb-3 text-xs font-bold tracking-[0.16em] text-gold-text uppercase">{eyebrow}</p>
          ) : null}
          <h1 className="max-w-3xl text-4xl font-extrabold sm:text-5xl">{title}</h1>
          {description ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
