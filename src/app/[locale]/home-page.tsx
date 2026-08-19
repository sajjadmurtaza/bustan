"use client";

import { useLocale, useTranslations } from "next-intl";
import { PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { parseLocale } from "@/i18n/config";
import { useApp } from "@/components/app-provider";
import { HowStepArt, type HowStep } from "@/components/marketing/how-step-art";
import { HelpAccordion } from "@/components/parent/help-accordion";
import { CategoryScene, ListMark } from "@/components/parent/list-picture";
import { SiteFooter } from "@/components/parent/site-footer";
import { featuredHelpTopics } from "@/domains/help/topics";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { heroCtaKind } from "@/domains/marketing/hero-cta";
import { gardenForChild } from "@/domains/garden/garden-service";
import { worldMemory } from "@/domains/garden/world-memory";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { useLocalizedActivities } from "@/i18n/use-localized-activities";
import { LanguageSwitcher } from "@/components/parent/language-switcher";
import { Link } from "@/i18n/navigation";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { systemClock } from "@/shared/lib/clock";

const HOW_STEPS: HowStep[] = ["see", "try", "outside", "back", "grow"];
const TRUST_KEYS = ["noAds", "noProfiles", "noStreaks", "parent", "realWorld"] as const;

export function HomePage() {
  const t = useTranslations("parent.marketing");
  const nav = PUBLIC_NAV[parseLocale(useLocale())];
  const help = useTranslations("parent.help");
  const categories = useTranslations("common.categories");
  const activities = useLocalizedActivities();
  const { child, ready, parent } = useApp();
  const signedIn = ready && Boolean(parent);
  const samples = activities.filter((a) =>
    ["nature-grow-bean", "build-cardboard-bridge", "deen-kindness-jar"].includes(a.id),
  );
  const primary = heroCtaKind(Boolean(ready && child));
  const journey = activities.find((a) => a.id === "nature-grow-bean");
  const completions = child ? reflectionService.listForChild(child.id) : [];
  const catalog = activityService.list();
  const memory = child ? worldMemory(child.id, completions, catalog) : undefined;
  const gardenSum = child
    ? CATEGORY_IDS.reduce(
        (sum, id) => sum + gardenForChild(child.id, completions, catalog)[id],
        0,
      )
    : 0;
  const world = {
    interactive: true,
    memory,
    childId: child?.id,
    dayKey: ready ? systemClock.now().toISOString().slice(0, 10) : "2026-08-18",
    gardenLevel: child ? Math.max(gardenSum, 1) : 2,
  };

  return (
    <div className="bg-cream text-navy">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5">
        <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-emerald">
          Bustan
        </p>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/activities"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#fffaf0] px-5 font-semibold leading-none"
          >
            {nav.activities}
          </Link>
          <Link
            href={signedIn ? (child ? "/parents/home" : "/onboarding") : "/parents"}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 font-semibold leading-none shadow"
          >
            {t("forParents")}
          </Link>
          <LanguageSwitcher className="w-auto" />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">
              {t("eyebrow")}
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[length:clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.15] text-pretty">
              {t("headline")}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy/80">{t("lead")}</p>
            <div className="mt-8 flex max-w-md flex-col items-stretch gap-3 sm:max-w-none sm:items-start">
              {primary === "start_family" ? (
                <Link
                  href="/parents"
                  className="inline-flex min-h-14 items-center justify-center rounded-full bg-emerald px-6 text-lg font-bold leading-none text-white"
                >
                  {t("startFamily")}
                </Link>
              ) : (
                <Link
                  href="/child"
                  className="inline-flex min-h-14 items-center justify-center rounded-full bg-sun px-6 text-lg font-bold leading-none text-navy shadow"
                >
                  {t("childMode", { name: child!.nickname })}
                </Link>
              )}
              {primary === "start_child" ? (
                <Link
                  href="/parents/home"
                  className="text-center text-sm font-semibold text-navy/60 underline-offset-4 hover:underline sm:text-start"
                >
                  {t("parentSpace")}
                </Link>
              ) : null}
            </div>
          </div>
          <LivingWorld compact {...world} />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
            {t("howTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-navy/75">{t("howLead")}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_STEPS.map((step, index) => (
              <li
                key={step}
                className="flex flex-col rounded-[1.6rem] bg-cream p-4 shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
              >
                <p className="text-sm font-extrabold text-emerald">{index + 1}</p>
                <div className="mt-2 overflow-hidden rounded-[1.2rem]">
                  <HowStepArt step={step} />
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-extrabold">
                  {t(`how.${step}`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/75">
                  {t(`howBody.${step}`)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
          {t("oneAdventure")}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {samples.map((activity) => (
            <article
              key={activity.id}
              className="flex min-w-0 flex-col rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
            >
              <div className="flex items-start gap-3">
                <CategoryScene id={activity.categoryId} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-emerald">
                    {categories(`${activity.categoryId}.label`)}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold">
                    {activity.title}
                  </h3>
                </div>
              </div>
              <p className="mt-2 text-navy/70">{activity.description}</p>
            </article>
          ))}
        </div>
        {journey ? (
          <div className="mt-8 min-w-0 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold">
              {t("exampleTitle")}
            </h3>
            <p className="mt-2 text-navy/75">
              {t("exampleJourney", { title: journey.title })}
            </p>
          </div>
        ) : null}
      </section>

      <section className="bg-whole-child py-16 text-cream">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
            {t("wholeChild")}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_IDS.map((id) => (
              <div
                key={id}
                className="flex items-start gap-3 rounded-[1.6rem] bg-white/10 p-4"
              >
                <CategoryScene id={id} />
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">
                    {categories(`${id}.label`)}
                  </h3>
                  <p className="mt-1 text-cream/80">{categories(`${id}.place`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
          {t("trustTitle")}
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_KEYS.map((key) => (
            <li
              key={key}
              className="flex items-center gap-3 rounded-[1.6rem] bg-cream p-4 shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
            >
              <ListMark kind={key} className="h-10 w-10" />
              <p className="min-w-0 font-extrabold">{t(`trust.${key}`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
              {t("lessWatching")}
            </h2>
            <p className="mt-3 text-lg text-navy/75">{t("lessWatchingBody")}</p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
              {t("rooted")}
            </h2>
            <p className="mt-3 text-lg text-navy/75">{t("rootedBody")}</p>
          </div>
        </div>
      </section>

      <section className="bg-emerald py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
            {t("realLife")}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-white/90">{t("realLifeBody")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
          {t("gardenGrows")}
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-navy/75">{t("gardenGrowsBody")}</p>
        <div className="mt-6">
          <LivingWorld {...world} gardenLevel={child ? Math.max(gardenSum, 3) : 3} />
        </div>
      </section>

      <section id="about" className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
            {help("commonTitle")}
          </h2>
          <div className="mt-8">
            <HelpAccordion topics={featuredHelpTopics()} />
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
