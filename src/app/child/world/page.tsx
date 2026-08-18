"use client";

import { useApp } from "@/components/app-provider";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

export default function ChildWorldPage() {
  const { child } = useApp();
  if (!child) return <ChildLoading message="Opening your world…" />;
  const levels = gardenForChild(
    child.id,
    reflectionService.listForChild(child.id),
    activityService.list(),
  );
  const gardenSum = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);
  return (
    <ChildShell>
      <div className="mx-auto max-w-4xl">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
          Tap a place to explore
        </h1>
        <div className="mt-6">
          <LivingWorld interactive gardenLevel={gardenSum} childName={child.nickname} />
        </div>
      </div>
    </ChildShell>
  );
}
