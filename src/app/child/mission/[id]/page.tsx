"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildShell } from "@/components/child/child-shell";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { DigitalDemoPlay } from "@/components/demos/digital-demo";
import {
  activityService,
  visibleIslamicConnection,
} from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { CATEGORY_META, CHARACTER_META } from "@/lib/types";

export default function MissionPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { child, refresh } = useApp();
  const [ready, setReady] = useState(false);
  const activity = activityService.get(params.id);
  const childId = child?.id;
  const activityId = activity?.id;

  useEffect(() => {
    if (!childId || !activityId) return;
    const current = missionService.get(childId);
    if (current.lastActiveMissionId !== activityId) {
      missionService.start(childId, activityId);
      refresh();
    }
  }, [childId, activityId, refresh]);

  if (!child || !activity) {
    return (
      <ChildShell>
        <MissingEntity
          title="Misk flew the wrong way."
          detail={
            activity
              ? "We need an active child before this mission can start."
              : "That mission is not in the garden."
          }
          homeHref="/child"
          homeLabel="Go home"
        />
      </ChildShell>
    );
  }

  const islam = visibleIslamicConnection(activity, "child");
  const character = CATEGORY_META[activity.categoryId].character;
  const name = CHARACTER_META[character].name;
  const needsAdult =
    activity.safetyLevel === "high" || activity.supervisionRequired === "hands-on";
  const question = activity.thinkAboutIt[0] ?? "What do you think will happen?";

  return (
    <ChildShell>
      <div className="mx-auto max-w-2xl">
        <div className="flex items-end gap-3">
          <Character id={character} state={ready ? "celebrate" : "think"} />
          <SpeechBubble speaker={name}>
            {ready ? "Now let's try it for real!" : question}
          </SpeechBubble>
        </div>
        {needsAdult && (
          <p className="mt-4 rounded-2xl bg-[#f4c95d]/70 p-4 font-semibold">
            Better with a parent nearby.
          </p>
        )}
        <div className="mt-5">
          <DigitalDemoPlay demo={activity.digitalDemo} onReady={() => setReady(true)} />
        </div>
        {islam && <p className="mt-4 text-navy/80">{islam.explanation}</p>}
        {ready && (
          <button
            type="button"
            className="mt-6 min-h-16 w-full rounded-full bg-[#e07a3d] text-xl font-extrabold text-white break-words"
            onClick={() => {
              if (missionService.get(child.id).missionStatus === "away") {
                router.push(`/child/mission/${activity.id}/away`);
                return;
              }
              missionService.setStatus(child.id, "away");
              refresh();
              router.push(`/child/mission/${activity.id}/away`);
            }}
          >
            Start real-world adventure
          </button>
        )}
      </div>
    </ChildShell>
  );
}
