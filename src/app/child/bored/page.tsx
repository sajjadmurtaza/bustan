"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { Character } from "@/components/characters/character";
import { activityService } from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommendBored } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";

const VIBES = [
  { id: "build", label: "Build something" },
  { id: "find", label: "Find something" },
  { id: "move", label: "Move your body" },
  { id: "help", label: "Help someone" },
  { id: "create", label: "Create something" },
  { id: "explore", label: "Explore outside" },
] as const;

export default function BoredPage() {
  const router = useRouter();
  const { child, refresh } = useApp();
  if (!child) return <ChildLoading />;

  return (
    <ChildShell>
      <div className="mx-auto max-w-xl">
        <div className="flex items-end gap-3">
          <Character id="noor" state="think" />
          <SpeechBubble speaker="Noor">
            What kind of useful thing sounds good?
          </SpeechBubble>
        </div>
        <div className="mt-6 grid gap-3">
          {VIBES.map((vibe) => (
            <button
              key={vibe.id}
              type="button"
              className="min-h-16 rounded-[1.6rem] bg-[#fffaf0] px-5 text-left text-xl font-bold"
              onClick={() => {
                const rec = recommendBored(
                  child,
                  activityService.list(),
                  reflectionService.listForChild(child.id),
                  vibe.id,
                );
                missionService.start(child.id, rec.activity.id);
                refresh();
                router.push(`/child/mission/${rec.activity.id}`);
              }}
            >
              {vibe.label}
            </button>
          ))}
        </div>
      </div>
    </ChildShell>
  );
}
