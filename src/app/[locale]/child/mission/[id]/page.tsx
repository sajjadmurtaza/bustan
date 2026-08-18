"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/app-provider";
import { ContinuePath } from "@/components/child/play/continue-path";
import { DigitalDemoPlay } from "@/components/demos/digital-demo";
import { missionService } from "@/domains/mission/mission-service";
import {
  fromLegacyStatus,
  mayRenderVisitedMission,
  visitMissionIntent,
} from "@/domains/missions/model/mission-machine";
import { traceMissionTransition } from "@/domains/missions/model/mission-trace";
import { ChildLoading } from "@/components/child/child-shell";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { markChildTransition } from "@/components/child/play/child-nav-guard";

export default function MissionPage() {
  const params = useParams<{ id: string }>();
  const t = useTranslations("child.mission");
  const childCopy = useTranslations("child");
  const errors = useTranslations("common.errors");
  const router = useRouter();
  const { child } = useApp();
  const activity = useLocalizedActivity(params.id);
  const childId = child?.id;
  const activityId = activity?.id;
  const leavingRef = useRef(false);
  const stored = childId ? missionService.get(childId) : null;
  const from = fromLegacyStatus(stored?.missionStatus);
  const currentId = stored?.lastActiveMissionId ?? null;
  const visit = activityId ? visitMissionIntent(activityId, currentId, from) : null;
  const visitAction = visit?.action ?? null;
  const visitPath = visit?.action === "redirect" ? visit.path : null;
  const playAllowed = mayRenderVisitedMission(activityId ?? "", currentId, from);
  const savedReady =
    playAllowed &&
    stored?.lastActiveMissionId === activityId &&
    stored?.demoReady === true;
  const [ready, setReady] = useState(savedReady);

  useEffect(() => {
    if (!childId || !activityId) return;
    if (visitAction === "redirect" && visitPath) {
      traceMissionTransition({
        mission: activityId,
        from,
        event: "recover",
        to: from,
        route: visitPath,
      });
      router.replace(visitPath);
      return;
    }
    if (visitAction === "start") {
      missionService.start(childId, activityId);
    }
  }, [childId, activityId, from, visitAction, visitPath, router]);

  if (!child || !activity) {
    return (
      <MissingEntity
        title={errors("notFoundTitle")}
        detail={activity ? errors("missingChild") : errors("missingMission")}
        homeHref="/child"
        homeLabel={errors("goHome")}
      />
    );
  }

  const needsAdult =
    activity.safetyLevel === "high" || activity.supervisionRequired === "hands-on";

  const activeChild = child;
  const currentActivity = activity;

  function leaveScreen() {
    if (leavingRef.current) return;
    leavingRef.current = true;
    const from = fromLegacyStatus(missionService.get(activeChild.id).missionStatus);
    missionService.beginRealWorld(activeChild.id, currentActivity.id);
    traceMissionTransition({
      mission: currentActivity.id,
      from,
      event: "start_real_world",
      to: "away",
      route: `/child/mission/${currentActivity.id}/away`,
    });
    markChildTransition();
    router.push(`/child/mission/${currentActivity.id}/away`);
  }

  return (
    <div className="mx-auto max-w-2xl">
      {needsAdult && (
        <p className="mb-3 rounded-2xl bg-[#f4c95d]/70 p-3 font-semibold">
          {t("betterWithParent")}
        </p>
      )}
      {!playAllowed ? (
        <ChildLoading message={childCopy("loadingPath")} />
      ) : (
        <>
          <DigitalDemoPlay
            demo={activity.digitalDemo}
            activityId={activity.id}
            onReady={() => {
              missionService.markDemoReady(activeChild.id);
              setReady(true);
            }}
          />
          {ready && (
            <ContinuePath label={t("tryForReal")} onClick={leaveScreen} />
          )}
        </>
      )}
    </div>
  );
}
