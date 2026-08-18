"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { ParentShell } from "@/components/parent/parent-shell";
import { activityService } from "@/domains/activities/activity-service";
import { missionService } from "@/domains/mission/mission-service";
import { recommendNow } from "@/domains/recommendations/recommend";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { INVOLVEMENT_LABEL } from "@/lib/types";

export default function SomethingNowPage() {
  const router = useRouter();
  const { child, refresh } = useApp();
  const [minutes, setMinutes] = useState(15);
  const [location, setLocation] = useState<"indoor" | "outdoor" | "either">("indoor");
  const [energy, setEnergy] = useState<"calm" | "active">("calm");
  const [together, setTogether] = useState(true);
  const [materials, setMaterials] = useState<"none" | "household">("household");

  if (!child) {
    return (
      <ParentShell>
        <p>Loading…</p>
      </ParentShell>
    );
  }

  const rec = recommendNow(
    child,
    activityService.list(),
    reflectionService.listForChild(child.id),
    { minutes, location, energy, together, materials },
  );

  return (
    <ParentShell childName={child.nickname}>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
        Give us something to do
      </h1>
      <p className="mt-2 max-w-xl text-navy/70">
        One practical answer for a busy moment. Safety rules stay in place.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Field label="Time">
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {[5, 15, 30, 60].map((n) => (
              <option key={n} value={n}>
                {n === 60 ? "60+ min" : `${n} min`}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Where">
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value as typeof location)}
          >
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
            <option value="either">Either</option>
          </select>
        </Field>
        <Field label="Energy">
          <select
            value={energy}
            onChange={(e) => setEnergy(e.target.value as typeof energy)}
          >
            <option value="calm">Calm</option>
            <option value="active">Active</option>
          </select>
        </Field>
        <Field label="Parent">
          <select
            value={together ? "together" : "independent"}
            onChange={(e) => setTogether(e.target.value === "together")}
          >
            <option value="together">Together</option>
            <option value="independent">Independent</option>
          </select>
        </Field>
        <Field label="Materials">
          <select
            value={materials}
            onChange={(e) => setMaterials(e.target.value as typeof materials)}
          >
            <option value="none">None</option>
            <option value="household">Basic household items</option>
          </select>
        </Field>
      </div>

      <section className="mt-8 rounded-[2rem] bg-[#fffaf0] p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald">
          Right now
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold">
          {rec.activity.title}
        </h2>
        <p className="mt-2 text-navy/75">{rec.activity.description}</p>
        <p className="mt-3 text-sm">
          {INVOLVEMENT_LABEL[rec.activity.involvement]} · {rec.activity.durationMinutes}{" "}
          min
        </p>
        <ul className="mt-4 space-y-1 text-navy/80">
          {rec.reasons.map((reason) => (
            <li key={reason}>· {reason}</li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-6 min-h-12 rounded-full bg-emerald px-6 font-bold text-white"
          onClick={() => {
            missionService.start(child.id, rec.activity.id);
            refresh();
            router.push(`/child/mission/${rec.activity.id}`);
          }}
        >
          Start this mission
        </button>
      </section>
    </ParentShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <div className="mt-1 [&_select]:min-h-12 [&_select]:w-full [&_select]:rounded-2xl [&_select]:bg-white [&_select]:px-3">
        {children}
      </div>
    </label>
  );
}
