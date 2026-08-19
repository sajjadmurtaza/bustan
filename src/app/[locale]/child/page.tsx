"use client";

import { useTranslations } from "next-intl";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildLoading } from "@/components/child/child-shell";
import { MissionInvite } from "@/components/child/mission-invite";
import { ChildPrimaryAction } from "@/components/child/play/child-primary-action";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { LivingWorld } from "@/components/world/living-world";
import { gardenForChild } from "@/domains/garden/garden-service";
import { missionService } from "@/domains/mission/mission-service";
import { firstDayMission, recommend } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";
import { worldMemory } from "@/domains/garden/world-memory";
import {
  useLocalizedActivities,
  useLocalizedActivity,
} from "@/i18n/use-localized-activities";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { useRouter } from "@/i18n/navigation";
import { CATEGORY_META } from "@/lib/types";
import { systemClock } from "@/shared/lib/clock";
import { traceMissionTransition } from "@/domains/missions/model/mission-trace";
import { markChildTransition } from "@/components/child/play/child-nav-guard";

export default function ChildHomePage() {
  const t = useTranslations("child.home");
  const childCopy = useTranslations("child");
  const characters = useTranslations("common.characters");
  const router = useRouter();
  const { ready, child } = useApp();
  const catalog = useLocalizedActivities();
  const profile = useExplorerProfile();
  useEffect(() => {
    if (ready && !child) router.replace("/parents/home");
  }, [ready, child, router]);

  const resumeId = child ? missionService.get(child.id).lastActiveMissionId : null;
  const resumeActivity = useLocalizedActivity(resumeId ?? "");
  const departingRef = useRef(false);
  const [departing, setDeparting] = useState(false);
  const [heldWelcome, setHeldWelcome] = useState(false);

  if (!child) return <ChildLoading message={childCopy("loadingWorld")} />;
  const storedResume = missionService.resumePath(child.id);
  const resume = departing ? null : storedResume;
  const showResume = Boolean(resume);
  const welcome =
    !storedResume &&
    ((departing && heldWelcome) || (!departing && !missionService.hasWelcome(child.id)));
  const completions = reflectionService.listForChild(child.id);
  const rec = (() => {
    try {
      return recommend(child, catalog, completions);
    } catch {
      return null;
    }
  })();
  const firstMission = firstDayMission(catalog, completions, child.id) ?? rec?.activity;
  const offered = resume && resumeActivity ? resumeActivity : firstMission;
  const levels = gardenForChild(
    child.id,
    reflectionService.listForChild(child.id),
    catalog,
  );
  const gardenSum = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);
  const memory = worldMemory(child.id, completions, catalog);
  const dayKey = systemClock.now().toISOString().slice(0, 10);
  const grew = memory.beanPlant || Boolean(memory.latestDrawingUrl);
  const greeting = t("firstQuestion");

  function start(id: string) {
    if (departingRef.current) return;
    if (
      missionService.isOpen(child!.id) &&
      missionService.get(child!.id).lastActiveMissionId !== id
    ) {
      markChildTransition();
      router.push(missionService.resumePath(child!.id) ?? "/child");
      return;
    }
    departingRef.current = true;
    const fromWelcome = !missionService.hasWelcome(child!.id);
    flushSync(() => {
      setDeparting(true);
      setHeldWelcome(fromWelcome);
    });
    const from = missionService.get(child!.id).missionStatus ?? "not_started";
    missionService.start(child!.id, id);
    missionService.markWelcome(child!.id);
    traceMissionTransition({
      mission: id,
      from,
      event: "start_demo",
      to: "digital_demo",
      route: `/child/mission/${id}`,
    });
    markChildTransition();
    router.push(`/child/mission/${id}`);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="relative z-10 mx-auto w-full max-w-md">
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
              departing={departing}
              onClick={() => start(firstMission.id)}
            />
          </div>
        )}

        {!welcome && offered && (
          <div className="flex flex-col items-center gap-3">
            {!resume && (
              <div className="flex w-full items-end gap-3">
                <Character id="noor" state="wave" size={88} />
                <SpeechBubble speaker={characters("noor.name")}>{greeting}</SpeechBubble>
              </div>
            )}
            <MissionInvite
              title={offered.childTitle || offered.title}
              categoryId={offered.categoryId}
              character={CATEGORY_META[offered.categoryId].character}
              actionLabel={showResume ? t("keepGoing") : t("yes")}
              href={showResume ? (resume ?? undefined) : undefined}
              departing={departing}
              onClick={showResume ? undefined : () => start(offered.id)}
            />
          </div>
        )}

        <div
          className={`mt-4 flex flex-wrap justify-center gap-2 ${
            departing ? "pointer-events-none" : ""
          }`}
        >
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

      <div className="mt-6">
        <LivingWorld
          compact
          interactive
          dimmed
          gardenLevel={gardenSum}
          childName={child.nickname}
          memory={memory}
          childId={child.id}
          dayKey={dayKey}
          highlightGarden={grew && !welcome}
        />
      </div>
    </div>
  );
}
