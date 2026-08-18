"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { activityService } from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { CATEGORY_META, INVOLVEMENT_LABEL } from "@/lib/types";

export default function ActivityDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { child, refresh } = useApp();
  const activity = activityService.get(params.id);
  if (!activity) {
    return (
      <ParentShell childName={child?.nickname}>
        <MissingEntity
          title="This activity is not in the library."
          detail="It may have been removed, or the link used an old id."
          homeHref="/parents/activities"
          homeLabel="Back to the library"
          secondaryHref="/parents/home"
          secondaryLabel="Parent home"
        />
      </ParentShell>
    );
  }
  const islam = activity.islamicConnection;

  return (
    <ParentShell childName={child?.nickname}>
      <p className="text-emerald">{CATEGORY_META[activity.categoryId].label}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {activity.title}
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-navy/75">{activity.description}</p>
      <p className="mt-3 font-semibold text-emerald">
        {INVOLVEMENT_LABEL[activity.involvement]}
      </p>
      <p className="mt-2 text-sm text-navy/70">
        Let your child try first. Ask what they think before helping. Praise persistence,
        not speed.
      </p>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        <Info label="Age" value={`${activity.ageMin}–${activity.ageMax}`} />
        <Info label="Time" value={`${activity.durationMinutes} minutes`} />
        <Info label="Place" value={activity.location} />
        <Info label="Preparation" value={activity.preparation} />
        <Info
          label="Safety"
          value={`${activity.safetyLevel} · ${activity.supervisionRequired}`}
        />
        <Info label="Materials" value={activity.materials.join(", ") || "None"} />
      </dl>
      {[
        ...activity.materialsWarnings,
        ...activity.allergyConsiderations,
        ...activity.outdoorSafetyNotes,
        ...activity.toolRestrictions,
      ].length > 0 && (
        <p className="mt-4 rounded-2xl bg-[#f4c95d]/50 p-4">
          {[
            ...activity.materialsWarnings,
            ...activity.allergyConsiderations,
            ...activity.outdoorSafetyNotes,
            ...activity.toolRestrictions,
          ].join(" ")}
        </p>
      )}
      <h2 className="mt-8 text-xl font-bold">Safety</h2>
      <p>{activity.safety}</p>
      <h2 className="mt-6 text-xl font-bold">Parent support</h2>
      <p>{activity.parentSupport}</p>
      <h2 className="mt-6 text-xl font-bold">Steps</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-6">
        {activity.instructions.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      {islam && (
        <section className="mt-8 rounded-3xl bg-white p-5">
          <h2 className="text-xl font-bold">Islamic connection</h2>
          <p className="mt-2">{islam.explanation}</p>
          <p className="mt-2 text-sm text-navy/60">
            Review status: {islam.contentReviewStatus}
          </p>
          {islam.quran && (
            <blockquote className="mt-4">
              <p className="arabic text-xl">{islam.quran.arabic}</p>
              <p className="mt-2">{islam.quran.translation}</p>
              <p className="mt-1 text-sm">
                Qur’an {islam.quran.surah}:{islam.quran.ayah} ·{" "}
                {islam.quran.translationSource}
              </p>
            </blockquote>
          )}
          {islam.hadith && (
            <p className="mt-3">
              {islam.hadith.text} — {islam.hadith.collection} {islam.hadith.reference}
              {islam.hadith.authenticationInformation
                ? ` (${islam.hadith.authenticationInformation})`
                : ""}
            </p>
          )}
        </section>
      )}
      <div className="mt-8 flex gap-3">
        <Link
          href="/parents/activities"
          className="min-h-12 rounded-full bg-white px-5 py-3 font-semibold"
        >
          Back
        </Link>
        {child && (
          <button
            type="button"
            className="min-h-12 rounded-full bg-emerald px-5 py-3 font-bold text-white"
            onClick={() => {
              missionService.start(child.id, activity.id);
              refresh();
              router.push(`/child/mission/${activity.id}`);
            }}
          >
            Start with {child.nickname}
          </button>
        )}
      </div>
    </ParentShell>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white p-4">
      <dt className="text-sm text-navy/60">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
