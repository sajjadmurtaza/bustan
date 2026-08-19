"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useApp } from "@/components/app-provider";
import { CategoryScene, ListMark } from "@/components/parent/list-picture";
import { ParentChipGroup } from "@/components/parent/parent-filter";
import { activityService } from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommendNow } from "@/domains/recommendations/recommend";
import type { FamilyMoment } from "@/domains/recommendations/family-moment";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { useFormatRecommend } from "@/i18n/format-recommend";
import { Link, useRouter } from "@/i18n/navigation";
import {
  useLocalizedActivities,
  useLocalizedActivity,
} from "@/i18n/use-localized-activities";
import { ActiveMissionPanel } from "@/components/parent/active-mission-panel";
import { ChildSees } from "@/components/parent/child-sees";
import { StartOrReplace } from "@/components/parent/start-or-replace";
import { surface } from "@/shared/design/tokens";

export default function SomethingNowPage() {
  const t = useTranslations("parent.now");
  const missionT = useTranslations("parent.mission");
  const library = useTranslations("parent.library");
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
  const [moment, setMoment] = useState<FamilyMoment>("any");
  const [minutes, setMinutes] = useState(15);
  const [location, setLocation] = useState<"indoor" | "outdoor" | "either">("indoor");
  const [together, setTogether] = useState(true);
  const [materials, setMaterials] = useState<"none" | "household">("household");

  useEffect(() => {
    if (!ready) return;
    if (!parent) router.replace("/parents");
    else if (!child) router.replace("/onboarding");
  }, [ready, parent, child, router]);

  if (!child) {
    return (
      <>
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold break-words">
          {t("title")}
        </h1>
        <p className="mt-2 max-w-xl text-navy/70">{t("subtitle")}</p>
        <div className={`mt-6 h-48 ${surface.card}`} aria-hidden />
      </>
    );
  }

  const rec = (() => {
    try {
      return recommendNow(
        child,
        catalog.length > 0 ? catalog : activityService.list(),
        reflectionService.listForChild(child.id),
        {
          minutes,
          location,
          energy: moment === "outside" ? "active" : "calm",
          together,
          materials,
          moment,
        },
      );
    } catch {
      return null;
    }
  })();

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold break-words">
        {t("title")}
      </h1>
      <p className="mt-2 max-w-xl text-navy/70">{t("subtitle")}</p>
      {activeOpen && activeActivity && (
        <div className="mt-8">
          <p className="mb-3 font-semibold text-navy/80">
            {missionT("alreadyOpen", { name: child.nickname })}
          </p>
          <ActiveMissionPanel
            childName={child.nickname}
            activity={activeActivity}
            status={activeStatus}
          />
        </div>
      )}
      <div className="mt-6 grid min-w-0 gap-5">
        <ParentChipGroup
          label={t("happening")}
          value={moment}
          onChange={(value) => {
            setMoment(value);
            if (value === "outside") setLocation("outdoor");
            if (value === "help" || value === "ready") setLocation("indoor");
          }}
          options={[
            {
              value: "any",
              label: t("moment.any"),
              picture: <ListMark kind="either" className="h-6 w-6" />,
            },
            {
              value: "help",
              label: t("moment.help"),
              picture: <ListMark kind="help" className="h-6 w-6" />,
            },
            {
              value: "ready",
              label: t("moment.ready"),
              picture: <ListMark kind="parent" className="h-6 w-6" />,
            },
            {
              value: "outside",
              label: t("moment.outside"),
              picture: <ListMark kind="outdoor" className="h-6 w-6" />,
            },
          ]}
        />
        <ParentChipGroup
          label={t("time")}
          value={String(minutes)}
          onChange={(value) => setMinutes(Number(value))}
          options={[5, 15, 30, 60].map((n) => ({
            value: String(n),
            label:
              n === 60 ? common("minutesPlus") : common("minutesShort", { count: n }),
            picture: <ListMark kind="fits_minutes" className="h-6 w-6" />,
          }))}
        />
        <ParentChipGroup
          label={t("where")}
          value={location}
          onChange={setLocation}
          options={[
            {
              value: "indoor",
              label: loc("indoor"),
              picture: <ListMark kind="indoor" className="h-6 w-6" />,
            },
            {
              value: "outdoor",
              label: loc("outdoor"),
              picture: <ListMark kind="outdoor" className="h-6 w-6" />,
            },
            {
              value: "either",
              label: loc("either"),
              picture: <ListMark kind="either" className="h-6 w-6" />,
            },
          ]}
        />
        <ParentChipGroup
          label={t("parent")}
          value={together ? "together" : "independent"}
          onChange={(value) => setTogether(value === "together")}
          options={[
            {
              value: "together",
              label: t("together"),
              picture: <ListMark kind="parent" className="h-6 w-6" />,
            },
            {
              value: "independent",
              label: t("independent"),
              picture: <ListMark kind="variety" className="h-6 w-6" />,
            },
          ]}
        />
        <ParentChipGroup
          label={t("materials")}
          value={materials}
          onChange={setMaterials}
          options={[
            {
              value: "none",
              label: t("none"),
              picture: <ListMark kind="noAds" className="h-6 w-6" />,
            },
            {
              value: "household",
              label: t("household"),
              picture: <ListMark kind="build" className="h-6 w-6" />,
            },
          ]}
        />
      </div>

      <section className={`mt-8 ${surface.warm}`}>
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
          {t("rightNow")}
        </p>
        {rec ? (
          <>
            <div className="mt-3 flex items-start gap-3">
              <CategoryScene id={rec.activity.categoryId} />
              <h2 className="min-w-0 font-[family-name:var(--font-display)] text-3xl font-extrabold break-words">
                {rec.activity.title}
              </h2>
            </div>
            <ChildSees title={rec.activity.childTitle || rec.activity.title} />
            <p className="mt-2 break-words text-navy/75">{rec.activity.description}</p>
            <p className="mt-3 text-sm">
              {involvement(rec.activity.involvement)} ·{" "}
              {common("minutesShort", { count: rec.activity.durationMinutes })}
            </p>
            <ul className="mt-4 space-y-2 break-words text-navy/80">
              {rec.reasonItems.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <ListMark kind={item.id} className="mt-0.5 h-8 w-8" />
                  <span className="min-w-0">{format.reasonText(item)}</span>
                </li>
              ))}
            </ul>
            <StartOrReplace childId={child.id} next={rec.activity} label={t("start")} />
          </>
        ) : (
          <>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold">
              {library("emptyTitle")}
            </h2>
            <p className="mt-2 text-navy/75">{library("emptyBody")}</p>
            <Link
              href="/parents/activities"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-emerald px-6 font-bold text-white sm:w-auto"
            >
              {library("showAll")}
            </Link>
          </>
        )}
      </section>
    </>
  );
}
