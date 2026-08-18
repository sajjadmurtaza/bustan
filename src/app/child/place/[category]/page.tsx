"use client";

import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { activityService } from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommendForPlace } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { CATEGORY_META, CHARACTER_META, type CategoryId } from "@/lib/types";

const QUESTIONS: Record<CategoryId, string> = {
  think: "What looks puzzling here?",
  build: "Which one would you try first?",
  nature: "Something amazing is happening here. What do you notice?",
  move: "How does your body want to move?",
  create: "What story is waiting?",
  deen: "How can we be kind today?",
};

export default function PlacePage() {
  const params = useParams<{ category: CategoryId }>();
  const router = useRouter();
  const { child, refresh } = useApp();
  const category = params.category;
  const meta = CATEGORY_META[category];
  if (!child) return <ChildLoading />;
  if (!meta) {
    return (
      <ChildShell>
        <MissingEntity
          title="Misk flew the wrong way."
          detail="That place is not part of this garden."
          homeHref="/child/world"
          homeLabel="Back to the world"
        />
      </ChildShell>
    );
  }
  const missions = recommendForPlace(
    child,
    activityService.list(),
    reflectionService.listForChild(child.id),
    category,
  );

  return (
    <ChildShell>
      <div className="mx-auto max-w-xl">
        <div className="flex items-end gap-3">
          <Character id={meta.character} state="wave" size={140} />
          <SpeechBubble speaker={CHARACTER_META[meta.character].name}>
            {QUESTIONS[category]}
          </SpeechBubble>
        </div>
        <div className="mt-6 grid gap-3">
          {missions.map((activity) => (
            <button
              key={activity.id}
              type="button"
              className="min-h-16 rounded-[1.6rem] bg-[#fffaf0] px-5 py-4 text-left text-xl font-bold"
              onClick={() => {
                missionService.start(child.id, activity.id);
                refresh();
                router.push(`/child/mission/${activity.id}`);
              }}
            >
              {activity.title}
            </button>
          ))}
        </div>
      </div>
    </ChildShell>
  );
}
