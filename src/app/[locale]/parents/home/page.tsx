"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { missionService } from "@/domains/mission/mission-service";
import { recommend } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import {
  emergingInterests,
  growthMap,
  weeklyStory,
  type GrowthArea,
} from "@/domains/insights/insights";
import { useFormatRecommend } from "@/i18n/format-recommend";
import { Link, useRouter } from "@/i18n/navigation";
import { CategoryScene, ListMark } from "@/components/parent/list-picture";
import { ActiveMissionPanel } from "@/components/parent/active-mission-panel";
import { ChildSees } from "@/components/parent/child-sees";
import { StartOrReplace } from "@/components/parent/start-or-replace";
import {
  useLocalizedActivities,
  useLocalizedActivity,
} from "@/i18n/use-localized-activities";
import { systemClock } from "@/shared/lib/clock";
import { surface } from "@/shared/design/tokens";

export default function ParentHomePage() {
  const t = useTranslations("parent.home");
  const missionT = useTranslations("parent.mission");
  const growthT = useTranslations("parent.growth");
  const involvement = useTranslations("common.involvement");
  const loc = useTranslations("common.location");
  const common = useTranslations("common");
  const format = useFormatRecommend();
  const catalog = useLocalizedActivities();
  const router = useRouter();
  const { ready, parent, child } = useApp();
  const activeId = child ? missionService.get(child.id).lastActiveMissionId : null;
  const activeActivity = useLocalizedActivity(activeId ?? "");
  const activeOpen = child ? missionService.isOpen(child.id) : false;
  const activeStatus = child ? missionService.get(child.id).missionStatus : null;

  useEffect(() => {
    if (!ready) return;
    if (!parent) router.replace("/parents");
    else if (!child) router.replace("/onboarding");
  }, [ready, parent, child, router]);

  if (!child) {
    return (
      <>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
          {t("eyebrow")}
        </p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {t("eyebrow")}
        </h1>
        <p className="mt-2 max-w-xl text-navy/70">{t("calm")}</p>
        <div className={`mt-8 h-40 ${surface.card}`} aria-hidden />
      </>
    );
  }

  const completions = reflectionService.listForChild(child.id);
  const rec = (() => {
    try {
      return recommend(child, catalog, completions);
    } catch {
      return null;
    }
  })();
  const story = weeklyStory(child, completions, catalog, systemClock.now());
  const insights = emergingInterests(child, completions, catalog);
  const growth = growthMap(child.id, completions, catalog);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
            {t("eyebrow")}
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-4xl font-extrabold break-words">
            {activeOpen
              ? t("adventure", { name: child.nickname })
              : t("week", { name: child.nickname })}
          </h1>
          <p className="mt-2 max-w-xl text-navy/70">{t("calm")}</p>
        </div>
        <Link
          href="/parents/now"
          className="min-h-12 rounded-full bg-navy px-5 py-3 font-semibold text-cream"
        >
          {t("giveUs")}
        </Link>
      </div>

      {activeOpen && activeActivity && (
        <div className="mt-8">
          <ActiveMissionPanel
            childName={child.nickname}
            activity={activeActivity}
            status={activeStatus}
            chooseElseHref="/parents/now"
          />
        </div>
      )}

      {!activeOpen && (
        <p className="mt-8 text-lg font-semibold text-navy/80">{missionT("none")}</p>
      )}

      <section className="mt-8 overflow-hidden rounded-[2rem] bg-[#1b2b4b] p-6 text-cream sm:p-8">
        {story.map((line) => (
          <p key={line} className="text-lg leading-relaxed">
            {line}
          </p>
        ))}
      </section>

      {rec && !activeOpen && (
        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className={surface.warm}>
            <div className="flex items-start gap-3">
              <CategoryScene id={rec.activity.categoryId} />
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
                  {t("why")}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold">
                  {rec.activity.title}
                </h2>
              </div>
            </div>
            <ChildSees title={rec.activity.childTitle || rec.activity.title} />
            <p className="mt-2 text-navy/70">{rec.activity.description}</p>
            <p className="mt-3 text-sm font-semibold text-emerald">
              {involvement(rec.activity.involvement)} ·{" "}
              {common("minutesShort", { count: rec.activity.durationMinutes })} ·{" "}
              {loc(rec.activity.location)}
            </p>
            <ul className="mt-4 space-y-2 text-navy/80">
              {rec.reasonItems.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <ListMark kind={item.id} className="mt-0.5 h-8 w-8" />
                  <span className="min-w-0">{format.reasonText(item)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-navy/60">
              {t("tryFirst", { name: child.nickname })}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link
                href={`/parents/activities/${rec.activity.id}`}
                className="min-h-12 rounded-full bg-white px-5 py-2 font-semibold"
              >
                {t("materialsSafety")}
              </Link>
              <StartOrReplace
                childId={child.id}
                next={rec.activity}
                label={t("startAdventure", { name: child.nickname })}
              />
            </div>
          </div>
          <div className={surface.card}>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              {t("growthMap")}
            </h3>
            <p className="mt-1 text-sm text-navy/60">{t("notAGrade")}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.entries(growth)
                .filter(([, count]) => count > 0)
                .map(([area]) => (
                  <span
                    key={area}
                    className="rounded-full bg-[#eaf6ee] px-3 py-2 text-sm"
                  >
                    {growthT(area as GrowthArea)}
                  </span>
                ))}
              {Object.values(growth).every((count) => count === 0) && (
                <p className="text-navy/70">{t("mapEmpty")}</p>
              )}
            </div>
            {insights.length > 0 && (
              <div className="mt-6 space-y-2">
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
                  {t("emerging")}
                </p>
                {insights.map((note) => (
                  <p key={note} className="text-navy/80">
                    {note}
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/onboarding" className="min-h-12 text-navy/70">
          {t("addChild")}
        </Link>
        <Link href="/parents/activities" className="min-h-12 text-navy/70">
          {t("browse")}
        </Link>
      </div>
    </>
  );
}
