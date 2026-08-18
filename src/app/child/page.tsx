"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildLoading, ChildShell } from "@/components/child/child-shell";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { LivingWorld } from "@/components/world/living-world";
import { activityService } from "@/domains/activities/activity-service";
import { gardenForChild } from "@/domains/garden/garden-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommend } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

export default function ChildHomePage() {
  const router = useRouter();
  const { ready, child } = useApp();
  useEffect(() => {
    if (ready && !child) router.replace("/parents/home");
  }, [ready, child, router]);

  if (!child) return <ChildLoading message="Opening your world…" />;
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
  const firstMission = activityService.get("nature-grow-bean") ?? rec?.activity;
  const levels = gardenForChild(
    child.id,
    reflectionService.listForChild(child.id),
    activityService.list(),
  );
  const gardenSum = CATEGORY_IDS.reduce((sum, id) => sum + levels[id], 0);

  function start(id: string) {
    missionService.start(child!.id, id);
    missionService.markWelcome(child!.id);
    router.push(`/child/mission/${id}`);
  }

  return (
    <ChildShell>
      <div className="mx-auto max-w-5xl">
        <LivingWorld interactive gardenLevel={gardenSum} childName={child.nickname} />

        {welcome && (
          <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row">
            <Character id="noor" state="wave" size={120} />
            <div className="space-y-3">
              <SpeechBubble speaker="Noor">
                Assalamu alaikum, {child.nickname}! Welcome to your adventure world.
              </SpeechBubble>
              <SpeechBubble speaker="Noor">
                Would you like your first adventure?
              </SpeechBubble>
              <button
                type="button"
                className="min-h-16 rounded-full bg-emerald px-8 text-2xl font-extrabold text-white shadow-lg"
                onClick={() => firstMission && start(firstMission.id)}
              >
                YES!
              </button>
            </div>
          </div>
        )}

        {!welcome && (
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            {resume ? (
              <Link
                href={resume}
                className="min-h-16 rounded-full bg-[#f4c95d] px-7 text-xl font-extrabold text-navy shadow"
              >
                Continue my adventure
              </Link>
            ) : rec ? (
              <div className="max-w-lg">
                <SpeechBubble speaker="Noor">
                  What do you think we might discover today?
                </SpeechBubble>
                <button
                  type="button"
                  className="mt-3 min-h-16 rounded-full bg-emerald px-7 text-xl font-extrabold text-white"
                  onClick={() => start(rec.activity.id)}
                >
                  Today&apos;s adventure
                </button>
              </div>
            ) : null}
            <Link
              href="/child/bored"
              className="min-h-12 rounded-full bg-[#fffaf0] px-5 font-semibold text-navy/80"
            >
              I&apos;m bored
            </Link>
          </div>
        )}
      </div>
    </ChildShell>
  );
}
