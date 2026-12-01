import { ShieldCheck, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StatsBar } from "@/components/sections/stats-bar";
import { VisionMission } from "@/components/sections/vision-mission";
import { WhyChoose } from "@/components/sections/why-choose";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

/** PLACEHOLDER team: replace names, roles and photos (public/images/team/) with the real leadership team. */
const team = [
  { id: "ceo", role: "ceo" },
  { id: "cfo", role: "cfo" },
  { id: "credit", role: "credit" },
  { id: "operations", role: "operations" },
] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "about", "/about");
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const story = t.raw("about.story") as string[];

  return (
    <>
      <PageHero
        eyebrow={t("vision.eyebrow")}
        title={t("about.title")}
        description={t("about.description")}
        crumbs={[{ label: t("nav.about") }]}
      />

      <section aria-labelledby="story-title" className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="story-title" align="left" title={t("about.storyTitle")} />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex gap-4 rounded-2xl border bg-card p-5">
              <ShieldCheck className="size-8 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-bold">{t("about.licenceTitle")}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("footer.licence", { licence: siteConfig.licenceNumber })}
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-0 -translate-x-3 translate-y-3 rounded-3xl bg-gold/25" />
            <Image
              src="/images/about-community.svg"
              alt={t("about.imageAlt")}
              width={800}
              height={600}
              className="relative w-full rounded-3xl object-cover shadow-lift"
            />
          </div>
        </div>
      </section>

      <StatsBar />
      <VisionMission variant="full" />

      <section aria-labelledby="team-title" className="section">
        <div className="container-page">
          <SectionHeading id="team-title" title={t("about.teamTitle")} description={t("about.teamDescription")} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.id} className="rounded-2xl border bg-card p-6 text-center">
                <span className="mx-auto flex size-24 items-center justify-center rounded-full bg-secondary text-primary">
                  <UserRound className="size-10" aria-hidden="true" />
                </span>
                <p className="mt-4 font-bold text-muted-foreground italic">{t("about.teamPlaceholder")}</p>
                <p className="mt-1 text-sm font-semibold text-primary">{t(`about.roles.${m.role}`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyChoose />
      <CtaBand title={t("contactCta.title")} text={t("contactCta.text")} />
    </>
  );
}
