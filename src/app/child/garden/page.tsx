"use client";

import Link from "next/link";
import { useApp } from "@/components/app-provider";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_META } from "@/lib/types";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

export default function ChildGardenPage() {
  const { child } = useApp();
  if (!child) return <ChildLoading message="Finding your garden…" />;
  const levels = gardenForChild(
    child.id,
    reflectionService.listForChild(child.id),
    activityService.list(),
  );
  const gardenSum = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);

  return (
    <ChildShell>
      <div className="mx-auto max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold break-words">
          Small steps grow into something beautiful
        </h1>
        {gardenSum === 0 && (
          <p className="mt-3 text-lg text-navy/75">
            Your garden is still a quiet patch of earth. Finish a real-world adventure and
            it will start to grow.
          </p>
        )}
        <div className="mt-6">
          <LivingWorld gardenLevel={gardenSum} childName={child.nickname} />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {CATEGORY_IDS.map((id) => (
            <div key={id} className="rounded-3xl bg-white p-4">
              <p className="font-bold">{CATEGORY_META[id].place}</p>
              <p>Growing level {levels[id]}</p>
            </div>
          ))}
        </div>
        <Link
          href="/child"
          className="mt-8 inline-flex min-h-14 items-center rounded-full bg-emerald px-6 font-bold text-white"
        >
          Home
        </Link>
      </div>
    </ChildShell>
  );
}
