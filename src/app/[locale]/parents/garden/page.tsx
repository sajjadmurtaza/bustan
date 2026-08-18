"use client";

import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { CategoryScene } from "@/components/parent/list-picture";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import {
  CATEGORY_IDS,
  categoryCompletionCounts,
  gardenForChild,
  gardenStageFromCount,
} from "@/domains/garden/garden-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { surface } from "@/shared/design/tokens";

export default function ParentGardenPage() {
  const t = useTranslations("parent.garden");
  const categories = useTranslations("common.categories");
  const { child } = useApp();
  if (!child) {
    return (
      <>
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {t("subtitle")}
        </h1>
        <div className={`mt-6 h-48 ${surface.card}`} aria-hidden />
      </>
    );
  }
  const completions = reflectionService.listForChild(child.id);
  const catalog = activityService.list();
  const levels = gardenForChild(child.id, completions, catalog);
  const counts = categoryCompletionCounts(child.id, completions, catalog);
  const total = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("title", { name: child.nickname })}
      </h1>
      <p className="mt-2 text-navy/70">{t("subtitle")}</p>
      <div className="mt-6">
        <LivingWorld gardenLevel={total} childName={child.nickname} />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {CATEGORY_IDS.map((id) => (
          <div
            key={id}
            className={`flex items-start gap-3 ${surface.card}`}
          >
            <CategoryScene id={id} />
            <div className="min-w-0">
              <p className="font-[family-name:var(--font-display)] text-xl font-extrabold">
                {categories(`${id}.label`)}
              </p>
              <p className="mt-1 text-emerald">
                {t(`stage.${gardenStageFromCount(counts[id] ?? 0)}`)}
              </p>
              <p className="mt-1 text-sm text-navy/60">{categories(`${id}.growth`)}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
