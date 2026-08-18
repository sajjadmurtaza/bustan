"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildShell } from "@/components/child/child-shell";
import { ContinuePath } from "@/components/child/play/continue-path";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { DigitalDemoPlay } from "@/components/demos/digital-demo";
import { missionService } from "@/domains/mission/mission-service";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { CATEGORY_META } from "@/lib/types";

export default function MissionPage() {
  const params = useParams<{ id: string }>();
  const t = useTranslations("child.mission");
  const characters = useTranslations("common.characters");
  const errors = useTranslations("common.errors");
  const router = useRouter();
  const { child, refresh } = useApp();
  const [ready, setReady] = useState(false);
  const activity = useLocalizedActivity(params.id);
  const childId = child?.id;
  const activityId = activity?.id;

  useEffect(() => {
    if (!childId || !activityId) return;
    missionService.start(childId, activityId);
    refresh();
  }, [childId, activityId, refresh]);

  if (!child || !activity) {
    return (
      <ChildShell>
        <MissingEntity
          title={errors("notFoundTitle")}
          detail={activity ? errors("missingChild") : errors("missingMission")}
          homeHref="/child"
          homeLabel={errors("goHome")}
        />
      </ChildShell>
    );
  }

  const character = CATEGORY_META[activity.categoryId].character;
  const name = characters(`${character}.name`);
  const needsAdult =
    activity.safetyLevel === "high" || activity.supervisionRequired === "hands-on";
  const visualFirst =
    activity.digitalDemo.kind === "sort-sizes" ||
    activity.digitalDemo.kind === "plant-bean" ||
    activity.digitalDemo.kind === "stack-bridge";

  const activeChild = child;
  const currentActivity = activity;

  function leaveScreen() {
    missionService.beginRealWorld(activeChild.id, currentActivity.id);
    refresh();
    router.push(`/child/mission/${currentActivity.id}/away`);
  }

  return (
    <ChildShell>
      <div className="mx-auto max-w-2xl">
        {!visualFirst && (
          <div className="mb-4 flex items-end gap-3">
            <Character id={character} state={ready ? "celebrate" : "think"} />
            <SpeechBubble speaker={name}>
              {ready ? t("tryForReal") : activity.thinkAboutIt[0]}
            </SpeechBubble>
          </div>
        )}
        {ready && visualFirst && (
          <div className="mb-3 flex items-end gap-3">
            <Character id={character} state="celebrate" />
            <SpeechBubble speaker={name}>{t("tryForReal")}</SpeechBubble>
          </div>
        )}
        {needsAdult && (
          <p className="mb-3 rounded-2xl bg-[#f4c95d]/70 p-3 font-semibold">
            {t("betterWithParent")}
          </p>
        )}
        <DigitalDemoPlay demo={activity.digitalDemo} onReady={() => setReady(true)} />
        {ready && <ContinuePath label={t("tryForReal")} onClick={leaveScreen} />}
      </div>
    </ChildShell>
  );
}
