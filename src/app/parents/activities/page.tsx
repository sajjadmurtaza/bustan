"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { activityService } from "@/domains/activities/activity-service";
import { CATEGORY_META, INVOLVEMENT_LABEL, type CategoryId } from "@/lib/types";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

export default function ActivitiesPage() {
  const { child } = useApp();
  const [categoryId, setCategoryId] = useState<CategoryId | "all">("all");
  const [location, setLocation] = useState<"all" | "indoor" | "outdoor" | "either">(
    "all",
  );
  const [query, setQuery] = useState("");
  const items = useMemo(
    () =>
      activityService.filter({
        categoryId,
        location,
        query,
        age: child?.age,
      }),
    [categoryId, location, query, child?.age],
  );

  return (
    <ParentShell childName={child?.nickname}>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        Activity library
      </h1>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <select
          aria-label="Category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value as CategoryId | "all")}
          className="min-h-12 rounded-2xl bg-white px-4"
        >
          <option value="all">All categories</option>
          {CATEGORY_IDS.map((id) => (
            <option key={id} value={id}>
              {CATEGORY_META[id].label}
            </option>
          ))}
        </select>
        <select
          aria-label="Place"
          value={location}
          onChange={(e) => setLocation(e.target.value as typeof location)}
          className="min-h-12 rounded-2xl bg-white px-4"
        >
          <option value="all">Any place</option>
          <option value="indoor">Indoor</option>
          <option value="outdoor">Outdoor</option>
          <option value="either">Either</option>
        </select>
        <input
          aria-label="Search activities"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search skills or titles"
          className="min-h-12 rounded-2xl bg-white px-4"
        />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.length === 0 && (
          <div className="rounded-[1.6rem] bg-[#fffaf0] p-6 md:col-span-2">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              Nothing matches those filters
            </h2>
            <p className="mt-2 text-navy/70">
              Try another place, clear the search, or browse every category.
            </p>
            <button
              type="button"
              className="mt-4 min-h-12 rounded-full bg-emerald px-5 font-bold text-white"
              onClick={() => {
                setCategoryId("all");
                setLocation("all");
                setQuery("");
              }}
            >
              Show all activities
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
              {CATEGORY_META[activity.categoryId].label}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold break-words">
              {activity.title}
            </h2>
            <p className="mt-2 text-navy/70 break-words">{activity.description}</p>
            <p className="mt-3 text-sm">
              {INVOLVEMENT_LABEL[activity.involvement]} · {activity.durationMinutes} min ·{" "}
              {activity.location}
            </p>
          </Link>
        ))}
      </div>
    </ParentShell>
  );
}
