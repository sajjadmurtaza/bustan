"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { CategoryIcon } from "@/components/child/icons/category-icon";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";
import { MaterialIcon } from "@/components/child/icons/material-icon";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { missionService } from "@/domains/mission/mission-service";
import {
  fromLegacyStatus,
  visitAwayIntent,
} from "@/domains/missions/model/mission-machine";
import { traceMissionTransition } from "@/domains/missions/model/mission-trace";
import { ChildLoading } from "@/components/child/child-shell";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { CATEGORY_META } from "@/lib/types";
import { markChildTransition } from "@/components/child/play/child-nav-guard";
import { awayRecoveryState } from "@/domains/mission/away-recovery";

export default function AwayPage() {
  const params = useParams<{ id: string }>();
  const t = useTranslations("child.away");
  const characters = useTranslations("common.characters");
  const errors = useTranslations("common.errors");
  const router = useRouter();
  const { child } = useApp();
  const activity = useLocalizedActivity(params.id);
  const profile = useExplorerProfile();
  const childCopy = useTranslations("child");
  const childId = child?.id;
  const activityId = activity?.id;
  const stored = childId ? missionService.get(childId) : null;
  const fromStatus = fromLegacyStatus(stored?.missionStatus);
  const visit = activityId
    ? visitAwayIntent(activityId, stored?.lastActiveMissionId ?? null, fromStatus)
    : null;
  const recovered = awayRecoveryState(
    stored?.awayStartedAt,
    new Date(),
    profile.awayReturnDelayMs,
  );
  const [started, setStarted] = useState(false);
  const [showReturn, setShowReturn] = useState(false);
  const activeStarted = started || recovered.started;
  const activeShowReturn = showReturn || recovered.showReturn;
  const returnTimer = useRef<number | null>(null);
  const returningRef = useRef(false);

  useEffect(() => {
    if (!childId || !activityId) return;
    const current = missionService.get(childId);
    const from = fromLegacyStatus(current.missionStatus);
    const intent = visitAwayIntent(activityId, current.lastActiveMissionId, from);
    if (intent.action === "redirect") {
      traceMissionTransition({
        mission: activityId,
        from,
        event: "recover",
        to: from,
        route: intent.path,
      });
      router.replace(intent.path);
      return;
    }
    if (from === "digital_demo" || from === "not_started") {
      missionService.beginRealWorld(childId, activityId);
      traceMissionTransition({
        mission: activityId,
        from,
        event: "start_real_world",
        to: "away",
        route: `/child/mission/${activityId}/away`,
      });
    }
  }, [childId, activityId, router]);

  useEffect(() => {
    if (!recovered.started || recovered.showReturn) return;
    returnTimer.current = window.setTimeout(
      () => setShowReturn(true),
      recovered.remainingMs,
    );
    return () => {
      if (returnTimer.current) window.clearTimeout(returnTimer.current);
    };
  }, [recovered.remainingMs, recovered.showReturn, recovered.started]);

  function beginAway() {
    if (child) missionService.markAwayStarted(child.id);
    setStarted(true);
    returnTimer.current = window.setTimeout(
      () => setShowReturn(true),
      profile.awayReturnDelayMs,
    );
  }

  if (!activity) {
    return (
      <MissingEntity
        title={errors("notFoundTitle")}
        detail={errors("missingAdventure")}
      />
    );
  }
  if (!child || visit?.action === "redirect") {
    return <ChildLoading message={childCopy("loadingPath")} />;
  }
  const currentActivity = activity;
  const character = CATEGORY_META[currentActivity.categoryId].character;
  const materials = currentActivity.materials.slice(0, 3);
  const steps = currentActivity.instructions.slice(0, 3);

  function goReflect() {
    if (returningRef.current) return;
    returningRef.current = true;
    if (child) {
      const from = fromLegacyStatus(missionService.get(child.id).missionStatus);
      missionService.returnFromAway(child.id);
      traceMissionTransition({
        mission: currentActivity.id,
        from,
        event: "return",
        to: "ready_to_reflect",
        route: `/child/mission/${currentActivity.id}/reflect`,
      });
    }
    markChildTransition();
    router.replace(`/child/mission/${currentActivity.id}/reflect`);
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      {!activeStarted ? (
        <>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold sm:text-5xl">
            {t("nowYou")}
          </h1>
          <div className="mx-auto mt-4 flex w-fit items-end gap-3">
            <Character id={character} state="point" size={120} />
            <SpeechBubble speaker={characters(`${character}.name`)}>
              {currentActivity.childTitle || currentActivity.title}
            </SpeechBubble>
          </div>
          <div className="mt-5 flex justify-center">
            <CategoryIcon
              id={currentActivity.categoryId}
              size={88}
              label={currentActivity.childTitle || currentActivity.title}
            />
          </div>
          <div className="mt-5 min-w-0 rounded-[1.6rem] bg-[#fffaf0] p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]">
            <div className="flex justify-center gap-4">
              {(materials.length ? materials : [t("noMaterials")]).map((item) => (
                <div key={item} className="flex flex-col items-center gap-1">
                  <MaterialIcon name={item} />
                  <span className="max-w-20 text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
            <ol className="mt-5 space-y-3 text-start">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-lg font-semibold">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4c95d]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <ChildActionStack>
            <ChildPrimaryAction tone="clay" arrivalGuard onClick={beginAway}>
              {currentActivity.id === "nature-grow-bean" ? t("goGrowBean") : t("goDoIt")}
            </ChildPrimaryAction>
          </ChildActionStack>
        </>
      ) : (
        <>
          <p className="mt-10 text-6xl" aria-hidden>
            🌿
          </p>
          <p className="mx-auto mt-6 max-w-sm text-2xl font-extrabold text-navy/80">
            {t("waiting")}
          </p>
          {activeShowReturn && (
            <div className="mx-auto mt-16 max-w-xs">
              <ChildPrimaryAction tone="clay" arrivalGuard onClick={goReflect}>
                {t("imBack")}
              </ChildPrimaryAction>
            </div>
          )}
        </>
      )}
    </div>
  );
}
