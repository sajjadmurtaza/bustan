"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { activityService } from "@/domains/activities/activity-service";
import { familyService } from "@/domains/family/family-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommend } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import {
  emergingInterests,
  GROWTH_LABEL,
  growthMap,
  weeklyStory,
} from "@/domains/insights/insights";
import { systemClock } from "@/shared/lib/clock";
import { INVOLVEMENT_LABEL } from "@/lib/types";

export default function ParentHomePage() {
  const router = useRouter();
  const { ready, parent, child, children, refresh } = useApp();

  useEffect(() => {
    if (!ready) return;
    if (!parent) router.replace("/parents");
    else if (!child) router.replace("/onboarding");
  }, [ready, parent, child, router]);

  if (!child) {
    return (
      <ParentShell>
        <p>Loading your family companion…</p>
      </ParentShell>
    );
  }

  const completions = reflectionService.listForChild(child.id);
  const rec = (() => {
    try {
      return recommend(child, activityService.list(), completions);
    } catch {
      return null;
    }
  })();
  const story = weeklyStory(
    child,
    completions,
    activityService.list(),
    systemClock.now(),
  );
  const insights = emergingInterests(child, completions, activityService.list());
  const growth = growthMap(child.id, completions, activityService.list());

  return (
    <ParentShell childName={child.nickname}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
            Family companion
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-4xl font-extrabold break-words">
            {child.nickname}&apos;s week
          </h1>
          <p className="mt-2 max-w-xl text-navy/70">
            A calm picture of real-life doing. No scores, no ranking.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Active child"
            value={child.id}
            onChange={(e) => {
              familyService.setActive(e.target.value);
              refresh();
            }}
            className="min-h-12 rounded-full bg-[#fffaf0] px-4"
          >
            {children.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nickname}
              </option>
            ))}
          </select>
          <Link
            href="/parents/now"
            className="min-h-12 rounded-full bg-navy px-5 py-3 font-semibold text-cream"
          >
            Give us something to do
          </Link>
        </div>
      </div>

      <section className="mt-8 overflow-hidden rounded-[2rem] bg-[#1b2b4b] p-6 text-cream sm:p-8">
        {story.map((line) => (
          <p key={line} className="text-lg leading-relaxed">
            {line}
          </p>
        ))}
      </section>

      {rec && (
        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] bg-[#fffaf0] p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
              Why this activity
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold">
              {rec.activity.title}
            </h2>
            <p className="mt-2 text-navy/70">{rec.activity.description}</p>
            <p className="mt-3 text-sm font-semibold text-emerald">
              {INVOLVEMENT_LABEL[rec.activity.involvement]} ·{" "}
              {rec.activity.durationMinutes} min · {rec.activity.location}
            </p>
            <ul className="mt-4 space-y-2 text-navy/80">
              {rec.reasons.map((reason) => (
                <li key={reason}>· {reason}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-navy/60">
              Let {child.nickname} try first. Ask what they think before helping.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/parents/activities/${rec.activity.id}`}
                className="min-h-12 rounded-full bg-white px-5 py-2 font-semibold"
              >
                Materials and safety
              </Link>
              <button
                type="button"
                className="min-h-12 rounded-full bg-emerald px-5 py-2 font-bold text-white"
                onClick={() => {
                  missionService.start(child.id, rec.activity.id);
                  refresh();
                  router.push("/child");
                }}
              >
                Start {child.nickname}&apos;s adventure
              </button>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-6">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              Growth map
            </h3>
            <p className="mt-1 text-sm text-navy/60">Awareness only. Not a grade.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.entries(growth)
                .filter(([, count]) => count > 0)
                .map(([area, count]) => (
                  <span
                    key={area}
                    className="rounded-full bg-[#eaf6ee] px-3 py-2 text-sm"
                  >
                    {GROWTH_LABEL[area as keyof typeof GROWTH_LABEL]} · {count}
                  </span>
                ))}
              {Object.values(growth).every((count) => count === 0) && (
                <p className="text-navy/70">
                  The map will fill as missions are completed in real life.
                </p>
              )}
            </div>
            {insights.length > 0 && (
              <div className="mt-6 space-y-2">
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
                  Emerging interests
                </p>
                {insights.map((note) => (
                  <p key={note} className="text-navy/80">
                    {note}
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/onboarding" className="min-h-12 text-navy/70">
          Add another child
        </Link>
        <Link href="/parents/activities" className="min-h-12 text-navy/70">
          Browse the library
        </Link>
      </div>
    </ParentShell>
  );
}
