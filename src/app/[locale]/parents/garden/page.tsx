"use client";

import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_IDS, gardenStage } from "@/domains/garden/garden-service";

export default function ParentGardenPage() {
  const t = useTranslations("parent.garden");
  const categories = useTranslations("common.categories");
  const { child } = useApp();
  if (!child) {
    return (
      <ParentShell>
        <p>{t("loading")}</p>
      </ParentShell>
    );
  }
  const levels = gardenForChild(
    child.id,
    reflectionService.listForChild(child.id),
    activityService.list(),
  );
  const total = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);

  return (
    <ParentShell childName={child.nickname}>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {t("title", { name: child.nickname })}
      </h1>
      <p className="mt-2 text-navy/70">{t("subtitle")}</p>
      <div className="mt-6">
        <LivingWorld gardenLevel={total} childName={child.nickname} />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {CATEGORY_IDS.map((id) => (
          <div key={id} className="rounded-3xl bg-white p-4">
            <p className="font-bold">{categories(`${id}.label`)}</p>
            <p>{t(`stage.${gardenStage(levels[id])}`)}</p>
            <p className="text-sm text-navy/60">{categories(`${id}.growth`)}</p>
          </div>
        ))}
      </div>
    </ParentShell>
  );
}
