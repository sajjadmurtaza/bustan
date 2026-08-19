"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { CategoryIcon } from "@/components/child/icons/category-icon";
import { ParentChipGroup, parentControlClass } from "@/components/parent/parent-filter";
import { CategoryScene, ListMark } from "@/components/parent/list-picture";
import { activityService } from "@/domains/activities/activity-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { Link } from "@/i18n/navigation";
import { ChildSees } from "@/components/parent/child-sees";
import { useLocalizedActivities } from "@/i18n/use-localized-activities";
import type { CategoryId } from "@/lib/types";
import { surface } from "@/shared/design/tokens";

export function ActivitiesLibraryPage() {
  const t = useTranslations("parent.library");
  const categories = useTranslations("common.categories");
  const involvement = useTranslations("common.involvement");
  const loc = useTranslations("common.location");
  const common = useTranslations("common");
  const catalog = useLocalizedActivities();
  const [categoryId, setCategoryId] = useState<CategoryId | "all">("all");
  const [location, setLocation] = useState<"all" | "indoor" | "outdoor" | "either">(
    "all",
  );
  const [query, setQuery] = useState("");
  const items = useMemo(
    () =>
      activityService.filter(
        {
          categoryId,
          location,
          query,
        },
        catalog.length > 0 ? catalog : activityService.list(),
      ),
    [categoryId, location, query, catalog],
  );

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold break-words">
        {t("title")}
      </h1>
      <div className="mt-6 grid min-w-0 gap-5">
        <ParentChipGroup
          label={t("category")}
          value={categoryId}
          onChange={setCategoryId}
          options={[
            { value: "all", label: t("allCategories") },
            ...CATEGORY_IDS.map((id) => ({
              value: id,
              label: categories(`${id}.short`),
              picture: <CategoryIcon id={id} size={22} />,
            })),
          ]}
        />
        <ParentChipGroup
          label={t("place")}
          value={location}
          onChange={setLocation}
          options={[
            {
              value: "all",
              label: t("allPlaces"),
              picture: <ListMark kind="either" className="h-6 w-6" />,
            },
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
        <label className="block min-w-0 text-sm font-semibold">
          {t("search")}
          <input
            aria-label={t("search")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className={`${parentControlClass} mt-1`}
          />
        </label>
      </div>
      <div className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">
        {items.length === 0 && (
          <div className={`${surface.warm} md:col-span-2`}>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              {t("emptyTitle")}
            </h2>
            <p className="mt-2 text-navy/70">{t("emptyBody")}</p>
            <button
              type="button"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-emerald px-5 font-bold text-white sm:w-auto"
              onClick={() => {
                setCategoryId("all");
                setLocation("all");
                setQuery("");
              }}
            >
              {t("showAll")}
            </button>
          </div>
        )}
        {items.map((activity) => (
          <Link
            key={activity.id}
            href={`/parents/activities/${activity.id}`}
            className={`flex flex-col ${surface.warm}`}
          >
            <div className="flex items-start gap-3">
              <CategoryScene id={activity.categoryId} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-emerald">
                  {categories(`${activity.categoryId}.label`)}
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold break-words">
                  {activity.title}
                </h2>
                <ChildSees title={activity.childTitle || activity.title} />
              </div>
            </div>
            <p className="mt-2 break-words text-navy/70">{activity.description}</p>
            <p className="mt-3 text-sm">
              {involvement(activity.involvement)} ·{" "}
              {common("minutesShort", { count: activity.durationMinutes })} ·{" "}
              {loc(activity.location)}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
