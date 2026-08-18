"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { activityService } from "@/domains/activities/activity-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { Link } from "@/i18n/navigation";
import { useLocalizedActivities } from "@/i18n/use-localized-activities";
import type { CategoryId } from "@/lib/types";

export default function ActivitiesPage() {
  const t = useTranslations("parent.library");
  const categories = useTranslations("common.categories");
  const involvement = useTranslations("common.involvement");
  const loc = useTranslations("common.location");
  const common = useTranslations("common");
  const catalog = useLocalizedActivities();
  const { child } = useApp();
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
          age: child?.age,
        },
        catalog,
      ),
    [categoryId, location, query, child?.age, catalog],
  );

  return (
    <ParentShell childName={child?.nickname}>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("title")}
      </h1>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <select
          aria-label={t("category")}
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value as CategoryId | "all")}
          className="min-h-12 rounded-2xl bg-white px-4"
        >
          <option value="all">{t("allCategories")}</option>
          {CATEGORY_IDS.map((id) => (
            <option key={id} value={id}>
              {categories(`${id}.label`)}
            </option>
          ))}
        </select>
        <select
          aria-label={t("place")}
          value={location}
          onChange={(e) => setLocation(e.target.value as typeof location)}
          className="min-h-12 rounded-2xl bg-white px-4"
        >
          <option value="all">{t("allPlaces")}</option>
          <option value="indoor">{loc("indoor")}</option>
          <option value="outdoor">{loc("outdoor")}</option>
          <option value="either">{loc("either")}</option>
        </select>
        <input
          aria-label={t("search")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="min-h-12 rounded-2xl bg-white px-4"
        />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.length === 0 && (
          <div className="rounded-[1.6rem] bg-[#fffaf0] p-6 md:col-span-2">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              {t("emptyTitle")}
            </h2>
            <p className="mt-2 text-navy/70">{t("emptyBody")}</p>
            <button
              type="button"
              className="mt-4 min-h-12 rounded-full bg-emerald px-5 font-bold text-white"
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
            className="rounded-[1.6rem] bg-[#fffaf0] p-5"
          >
            <p className="text-sm text-emerald">
              {categories(`${activity.categoryId}.label`)}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold break-words">
              {activity.title}
            </h2>
            <p className="mt-2 text-navy/70 break-words">{activity.description}</p>
            <p className="mt-3 text-sm">
              {involvement(activity.involvement)} ·{" "}
              {common("minutesShort", { count: activity.durationMinutes })} ·{" "}
              {loc(activity.location)}
            </p>
          </Link>
        ))}
      </div>
    </ParentShell>
  );
}
