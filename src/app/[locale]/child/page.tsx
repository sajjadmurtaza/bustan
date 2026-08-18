"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { MissionInvite } from "@/components/child/mission-invite";
import { ChildPrimaryAction } from "@/components/child/play/child-primary-action";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommend } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { childGreetingKey, worldMemory } from "@/domains/garden/world-memory";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { useRouter } from "@/i18n/navigation";
import { CATEGORY_META } from "@/lib/types";
import { systemClock } from "@/shared/lib/clock";

export default function ChildHomePage() {
  const t = useTranslations("child.home");
  const childCopy = useTranslations("child");
  const characters = useTranslations("common.characters");
  const router = useRouter();
  const { ready, child } = useApp();
  const bean = useLocalizedActivity("nature-grow-bean");
  const profile = useExplorerProfile();
  useEffect(() => {
    if (ready && !child) router.replace("/parents/home");
  }, [ready, child, router]);

  const resumeId = child ? missionService.get(child.id).lastActiveMissionId : null;
  const resumeActivity = useLocalizedActivity(resumeId ?? "");

  if (!child) return <ChildLoading message={childCopy("loadingWorld")} />;
  const welcome = !missionService.hasWelcome(child.id);

  const resume = missionService.resumePath(child.id);
  const rec = (() => {
    try {
      return recommend(
        child,
        activityService.list(),
        reflectionService.listForChild(child.id),
      );
    } catch {
      return null;
    }
  })();
  const firstMission = bean ?? rec?.activity;
  const offered =
    resume && resumeActivity ? resumeActivity : (rec?.activity ?? firstMission);
  const levels = gardenForChild(
    child.id,
    reflectionService.listForChild(child.id),
    activityService.list(),
  );
  const gardenSum = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);
  const completions = reflectionService.listForChild(child.id);
  const memory = worldMemory(child.id, completions, activityService.list());
  const dayKey = systemClock.now().toISOString().slice(0, 10);
  const grew = memory.beanPlant || Boolean(memory.latestDrawingUrl);
  const greeting = t(`greetings.${childGreetingKey(child.id, dayKey, grew && !welcome)}`);

  function start(id: string) {
    missionService.start(child!.id, id);
    missionService.markWelcome(child!.id);
    router.push(`/child/mission/${id}`);
  }

  const resumeLabel =
    resumeActivity?.id === "nature-grow-bean"
      ? t("keepGrowing")
      : (resumeActivity?.childTitle ?? resumeActivity?.title);

  return (
    <ChildShell>
      <div className="mx-auto max-w-5xl">
        <LivingWorld
          interactive
          dimmed
          gardenLevel={gardenSum}
          childName={child.nickname}
          memory={memory}
          childId={child.id}
          dayKey={dayKey}
          highlightGarden={grew && !welcome}
        />

        <div className="relative z-10 mx-auto -mt-16 w-full max-w-md">
          {welcome && firstMission && (
            <div className="flex flex-col items-center gap-3">
              <div className="flex w-full items-end gap-3">
                <Character id="noor" state="wave" size={100} />
                <SpeechBubble speaker={characters("noor.name")}>
                  {t("welcome", { name: child.nickname })}
                </SpeechBubble>
              </div>
              <MissionInvite
                title={firstMission.childTitle || firstMission.title}
                categoryId={firstMission.categoryId}
                character={CATEGORY_META[firstMission.categoryId].character}
                actionLabel={t("yes")}
                onClick={() => start(firstMission.id)}
              />
            </div>
          )}

          {!welcome && offered && (
            <div className="flex flex-col items-center gap-3">
              {!resume && (
                <div className="flex w-full items-end gap-3">
                  <Character id="noor" state="wave" size={88} />
                  <SpeechBubble speaker={characters("noor.name")}>
                    {greeting}
                  </SpeechBubble>
                </div>
              )}
              <MissionInvite
                title={
                  resume && resumeLabel
                    ? resumeLabel
                    : offered.childTitle || offered.title
                }
                categoryId={offered.categoryId}
                character={CATEGORY_META[offered.categoryId].character}
                actionLabel={t("yes")}
                href={resume ?? undefined}
                onClick={resume ? undefined : () => start(offered.id)}
              />
            </div>
          )}

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {profile.showExplore && (
              <ChildPrimaryAction
                href="/child/world"
                tone="cream"
                size="secondary"
                width="auto"
              >
                {t("explore")}
              </ChildPrimaryAction>
            )}
            <ChildPrimaryAction
              href="/child/garden"
              tone="cream"
              size="secondary"
              width="auto"
            >
              {t("myGarden")}
            </ChildPrimaryAction>
            {profile.showBored && (
              <ChildPrimaryAction
                href="/child/bored"
                tone="cream"
                size="secondary"
                width="auto"
              >
                {t("bored")}
              </ChildPrimaryAction>
            )}
          </div>
        </div>
      </div>
    </ChildShell>
  );
}
