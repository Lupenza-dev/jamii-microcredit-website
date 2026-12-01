import { CheckCircle2, Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { requirements, requirementTabs } from "@/data/requirements";
import { cn } from "@/lib/utils";

export async function Requirements({ className }: { className?: string }) {
  const t = await getTranslations("requirements");

  return (
    <section id="requirements" aria-labelledby="req-title" className={cn("section bg-tint", className)}>
      <div className="container-page">
        <SectionHeading id="req-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        <Tabs defaultValue="all" className="mx-auto mt-12 max-w-4xl gap-6">
          <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <TabsList aria-label={t("tabsLabel")} className="mx-auto h-auto! w-max gap-1 rounded-xl bg-card p-1.5 shadow-soft dark:bg-muted dark:shadow-none">
              {requirementTabs.map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="h-10 rounded-lg px-4 text-sm font-semibold data-[state=active]:bg-primary! data-[state=active]:text-primary-foreground!"
                >
                  {t(`tabs.${tab}`)}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {requirementTabs.map((tab) => (
            <TabsContent key={tab} value={tab} className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8 dark:shadow-none">
              {tab === "all" ? <p className="mb-5 text-sm text-muted-foreground">{t("allNote")}</p> : null}
              <ul className="grid gap-4 sm:grid-cols-2">
                {requirements[tab].map((id) => (
                  <li key={id} className="flex gap-3 rounded-xl bg-muted/60 p-4">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-sm leading-relaxed">{t(`items.${id}`)}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
        <p className="mx-auto mt-6 flex max-w-4xl items-start justify-center gap-2 text-center text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t("note")}
        </p>
      </div>
    </section>
  );
}
