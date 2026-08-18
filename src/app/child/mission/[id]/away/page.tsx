"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildShell } from "@/components/child/child-shell";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { activityService } from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { CATEGORY_META, CHARACTER_META } from "@/lib/types";

export default function AwayPage() {
  const params = useParams<{ id: string }>();
  const { child, refresh } = useApp();
  const activity = activityService.get(params.id);
  const childId = child?.id;
  const activityId = activity?.id;

  useEffect(() => {
    if (!childId || !activityId) return;
    if (missionService.get(childId).missionStatus !== "away") {
      missionService.setStatus(childId, "away");
      refresh();
    }
  }, [childId, activityId, refresh]);

  if (!activity) {
    return (
      <ChildShell>
        <MissingEntity
          title="Misk flew the wrong way."
          detail="That adventure is not in the garden."
        />
      </ChildShell>
    );
  }
  const character = CATEGORY_META[activity.categoryId].character;

  return (
    <ChildShell>
      <div className="mx-auto max-w-xl text-center">
        <Character id={character} state="point" size={150} />
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight sm:text-5xl">
          Your screen mission is finished.
        </h1>
        <p className="mt-3 text-2xl font-semibold text-emerald">
          Now your real adventure begins.
        </p>
        <div className="mx-auto mt-6 w-fit">
          <SpeechBubble speaker={CHARACTER_META[character].name}>
            What might you notice when you try this for real?
          </SpeechBubble>
        </div>
        <div className="mt-6 rounded-[2rem] bg-[#fffaf0] p-5 text-left">
          <p className="text-sm font-bold uppercase tracking-wide text-emerald">Find</p>
          <p className="mt-1 text-lg">
            {activity.materials.join(" · ") || "Just you and a parent"}
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-lg">
            {activity.instructions.slice(0, 4).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <p className="mt-5 text-navy/70">You can close the screen now.</p>
        <Link
          href={`/child/mission/${activity.id}/reflect`}
          className="mt-6 inline-flex min-h-14 items-center rounded-full bg-white px-6 text-lg font-bold shadow"
          onClick={() => {
            if (child) {
              missionService.setStatus(child.id, "ready_to_reflect");
              refresh();
            }
          }}
        >
          I&apos;m back
        </Link>
      </div>
    </ChildShell>
  );
}
