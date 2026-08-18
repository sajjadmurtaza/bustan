"use client";

import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_META } from "@/lib/types";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

export default function ParentGardenPage() {
  const { child } = useApp();
  if (!child) {
    return (
      <ParentShell>
        <p>Loading the garden…</p>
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
        {child.nickname}&apos;s garden
      </h1>
      <p className="mt-2 text-navy/70">
        Small steps grow into something beautiful. Missed days never reset this.
      </p>
      <div className="mt-6">
        <LivingWorld gardenLevel={total} childName={child.nickname} />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {CATEGORY_IDS.map((id) => (
          <div key={id} className="rounded-3xl bg-white p-4">
            <p className="font-bold">{CATEGORY_META[id].label}</p>
            <p>Level {levels[id]}</p>
            <p className="text-sm text-navy/60">{CATEGORY_META[id].growth}</p>
          </div>
        ))}
      </div>
    </ParentShell>
  );
}
