"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  clearLocalAppState,
  isDevQaEnabled,
  listQaProfiles,
  loadQaProfile,
  loadStressProfile,
  resetGardenProgress,
  simulateActiveMission,
  simulateCorruptedPersistedData,
  simulateInvalidSchema,
  simulateOldSchemaVersion,
  simulatePartialState,
} from "@/lib/dev/qa-tools";
import { QA_PROFILE_LABELS, type QaProfileId } from "@/shared/testing/qa-profiles";
import { useApp } from "@/components/app-provider";

export function DevQaPanel() {
  const router = useRouter();
  const { refresh } = useApp();
  const [open, setOpen] = useState(false);
  if (!isDevQaEnabled()) return null;

  function apply(action: () => void, href = "/parents/home") {
    action();
    refresh();
    router.push(href);
    router.refresh();
  }

  return (
    <div className="fixed bottom-3 right-3 z-[80] max-w-[min(100vw-1.5rem,20rem)] text-left">
      <button
        type="button"
        className="min-h-11 rounded-full bg-navy px-4 text-sm font-semibold text-cream shadow"
        onClick={() => setOpen((value) => !value)}
      >
        QA tools
      </button>
      {open && (
        <div className="mt-2 max-h-[70vh] space-y-2 overflow-auto rounded-2xl bg-white p-3 text-sm shadow-lg">
          <p className="font-semibold text-navy">Development fixtures</p>
          <p className="text-xs text-navy/60">Never shown in production builds.</p>
          {listQaProfiles().map((id) => (
            <button
              key={id}
              type="button"
              className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
              onClick={() =>
                apply(
                  () => loadQaProfile(id as QaProfileId),
                  id === "A" ? "/onboarding" : "/child",
                )
              }
            >
              {id} — {QA_PROFILE_LABELS[id]}
            </button>
          ))}
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => loadStressProfile(), "/child")}
          >
            Stress: long nickname + Arabic
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => resetGardenProgress())}
          >
            Reset garden progress
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => simulateActiveMission("digital_demo"), "/child")}
          >
            Simulate digital_demo
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => simulateActiveMission("away"), "/child")}
          >
            Simulate away
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => simulateOldSchemaVersion(), "/")}
          >
            Simulate old schema
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => simulateCorruptedPersistedData(), "/")}
          >
            Simulate corrupted JSON
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => simulateInvalidSchema(), "/")}
          >
            Simulate invalid schema
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-[#f4efe2] px-3 text-left"
            onClick={() => apply(() => simulatePartialState(), "/")}
          >
            Simulate partial state
          </button>
          <button
            type="button"
            className="block min-h-10 w-full rounded-xl bg-coral px-3 text-left font-semibold text-white"
            onClick={() => apply(() => clearLocalAppState(), "/")}
          >
            Clear local state
          </button>
        </div>
      )}
    </div>
  );
}
