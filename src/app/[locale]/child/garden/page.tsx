"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildLoading } from "@/components/child/child-shell";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { LivingWorld } from "@/components/world/living-world";
import { GrowthReveal } from "@/components/child/play/growth-reveal";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { clearJustGrew, readJustGrew, type JustGrew } from "@/domains/garden/just-grew";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { worldMemory } from "@/domains/garden/world-memory";
import { ChildPrimaryAction } from "@/components/child/play/child-primary-action";
import { systemClock } from "@/shared/lib/clock";

export default function ChildGardenPage() {
  const t = useTranslations("child.garden");
  const childCopy = useTranslations("child");
  const characters = useTranslations("common.characters");
  const common = useTranslations("common");
  const { child } = useApp();
  const [reveal, setReveal] = useState<JustGrew | null | undefined>(undefined);

  useEffect(() => {
    // sessionStorage is client-only; undefined keeps SSR and hydration aligned.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReveal(readJustGrew());
  }, []);

  if (!child || reveal === undefined) {
    return <ChildLoading message={childCopy("loadingGarden")} />;
  }
  if (reveal) {
    return (
      <GrowthReveal
        activityId={reveal.activityId}
        category={reveal.category}
        completionId={reveal.completionId}
        drawingUrl={reveal.drawingUrl}
        onContinue={() => {
          clearJustGrew();
          setReveal(null);
        }}
      />
    );
  }
  const completions = reflectionService.listForChild(child.id);
  const catalog = activityService.list();
  const levels = gardenForChild(child.id, completions, catalog);
  const gardenSum = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);
  const memory = worldMemory(child.id, completions, catalog);
  const grew = gardenSum > 0 || memory.beanPlant || Boolean(memory.latestDrawingUrl);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-end gap-3">
        <Character id="lina" state="celebrate" size={110} />
        <SpeechBubble speaker={characters("lina.name")}>
          {grew ? t("title") : t("empty")}
        </SpeechBubble>
      </div>
      <LivingWorld
        interactive
        gardenLevel={gardenSum}
        childName={child.nickname}
        memory={memory}
        childId={child.id}
        dayKey={systemClock.now().toISOString().slice(0, 10)}
        highlightGarden={grew}
      />
      <div className="mx-auto mt-8 w-full max-w-md">
        <ChildPrimaryAction arrivalGuard href="/child">
          {common("home")}
        </ChildPrimaryAction>
      </div>
    </div>
  );
}
