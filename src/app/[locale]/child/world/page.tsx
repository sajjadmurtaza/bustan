"use client";

import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { worldMemory } from "@/domains/garden/world-memory";
import { systemClock } from "@/shared/lib/clock";

export default function ChildWorldPage() {
  const childCopy = useTranslations("child");
  const { child } = useApp();
  if (!child) return <ChildLoading message={childCopy("loadingWorld")} />;
  const levels = gardenForChild(
    child.id,
    reflectionService.listForChild(child.id),
    activityService.list(),
  );
  const gardenSum = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);
  const memory = worldMemory(
    child.id,
    reflectionService.listForChild(child.id),
    activityService.list(),
  );
  return (
    <ChildShell>
      <div className="mx-auto max-w-4xl">
        <LivingWorld
          interactive
          allowTravel
          gardenLevel={gardenSum}
          childName={child.nickname}
          memory={memory}
          childId={child.id}
          dayKey={systemClock.now().toISOString().slice(0, 10)}
          highlightGarden={memory.beanPlant}
        />
      </div>
    </ChildShell>
  );
}
