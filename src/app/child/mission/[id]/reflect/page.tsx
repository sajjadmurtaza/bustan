"use client";

import { useParams, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { ChildShell } from "@/components/child/child-shell";
import { DrawingCanvas } from "@/components/child/drawing-canvas";
import { ParentGateModal } from "@/components/parent-gate-modal";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { activityService } from "@/domains/activities/activity-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { CATEGORY_META, CHARACTER_META } from "@/lib/types";
import { MissingEntity } from "@/components/recovery/missing-entity";
import type { Completion } from "@/lib/types";

const FACES = [
  { value: "loved" as const, label: "Loved it" },
  { value: "okay" as const, label: "It was okay" },
  { value: "did_not_enjoy" as const, label: "Hard" },
];

export default function ReflectPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { child, refresh, unlockParent } = useApp();
  const activity = activityService.get(params.id);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [emoji, setEmoji] = useState<Completion["enjoyment"]>("loved");
  const [text, setText] = useState("");
  const [outcome, setOutcome] = useState<Completion["outcome"]>("completed");
  const [gateOpen, setGateOpen] = useState(false);
  const [parentNotes, setParentNotes] = useState(false);
  const [notes, setNotes] = useState("");
  const [difficulty, setDifficulty] = useState<Completion["difficultyFeedback"]>("good");
  const [independence, setIndependence] =
    useState<Completion["independence"]>("independent");
  const [parentEffort, setParentEffort] = useState<Completion["parentEffort"]>("easy");
  const [wouldRepeat, setWouldRepeat] = useState(true);
  const [saving, setSaving] = useState(false);

  if (!child || !activity) {
    return (
      <ChildShell>
        <MissingEntity
          title="Misk flew the wrong way."
          detail="This reflection cannot open without a child and a real mission."
        />
      </ChildShell>
    );
  }
  const activeChild = child;
  const currentActivity = activity;
  const character = CATEGORY_META[currentActivity.categoryId].character;

  function save() {
    if (saving) return;
    setSaving(true);
    reflectionService.record({
      childId: activeChild.id,
      activityId: currentActivity.id,
      outcome,
      enjoyment: emoji,
      reflectionText: text,
      drawingDataUrl: canvasRef.current?.toDataURL(),
      difficultyFeedback: difficulty,
      independence,
      parentEffort,
      wouldRepeat,
      notes,
    });
    refresh();
    router.push("/child/garden");
  }

  return (
    <ChildShell>
      <div className="mx-auto max-w-xl">
        <div className="flex items-end gap-3">
          <Character id={character} state="celebrate" />
          <SpeechBubble speaker={CHARACTER_META[character].name}>
            What did you discover?
          </SpeechBubble>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {FACES.map((face) => (
            <button
              key={face.value}
              type="button"
              onClick={() => setEmoji(face.value)}
              className={`min-h-16 rounded-[1.4rem] text-sm font-bold ${
                emoji === face.value ? "bg-[#f4c95d]" : "bg-[#fffaf0]"
              }`}
            >
              {face.label}
            </button>
          ))}
        </div>
        <p className="mt-5 font-bold">Draw what you saw or made</p>
        <div className="mt-2">
          <DrawingCanvas canvasRef={canvasRef} />
        </div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="One sentence, if you like"
          className="mt-4 min-h-12 w-full rounded-2xl bg-[#fffaf0] px-4"
        />
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            className={`min-h-12 flex-1 rounded-2xl font-bold ${
              outcome === "completed" ? "bg-emerald text-white" : "bg-white"
            }`}
            onClick={() => setOutcome("completed")}
          >
            I did it
          </button>
          <button
            type="button"
            className={`min-h-12 flex-1 rounded-2xl font-bold ${
              outcome === "not_completed" ? "bg-coral text-white" : "bg-white"
            }`}
            onClick={() => setOutcome("not_completed")}
          >
            Not this time
          </button>
        </div>
        <button
          type="button"
          className="mt-6 min-h-16 w-full rounded-full bg-emerald text-xl font-extrabold text-white disabled:opacity-70"
          onClick={save}
          disabled={saving}
        >
          {saving ? "Growing…" : "Grow my garden"}
        </button>
        <button
          type="button"
          className="mt-3 min-h-12 w-full text-navy/70"
          onClick={() => setGateOpen(true)}
        >
          Parent notes
        </button>
        {parentNotes && (
          <div className="mt-4 space-y-3 rounded-[1.6rem] bg-[#fffaf0] p-4">
            <p className="text-sm text-navy/70">
              Let your child try first. Ask what they think before helping.
            </p>
            <select
              className="min-h-12 w-full rounded-2xl px-3"
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value as Completion["difficultyFeedback"])
              }
            >
              <option value="too_easy">Too easy</option>
              <option value="good">Good level</option>
              <option value="too_difficult">Too difficult</option>
            </select>
            <select
              className="min-h-12 w-full rounded-2xl px-3"
              value={independence}
              onChange={(e) =>
                setIndependence(e.target.value as Completion["independence"])
              }
            >
              <option value="independent">Independent</option>
              <option value="lots_of_help">Needed lots of help</option>
            </select>
            <select
              className="min-h-12 w-full rounded-2xl px-3"
              value={parentEffort}
              onChange={(e) =>
                setParentEffort(e.target.value as Completion["parentEffort"])
              }
            >
              <option value="easy">Preparation was easy</option>
              <option value="okay">Okay effort</option>
              <option value="heavy">Took more effort</option>
            </select>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={wouldRepeat}
                onChange={(e) => setWouldRepeat(e.target.checked)}
              />
              We would repeat this
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Private parent note"
              className="min-h-20 w-full rounded-2xl p-3"
            />
          </div>
        )}
      </div>
      <ParentGateModal
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        onSuccess={() => {
          unlockParent();
          setGateOpen(false);
          setParentNotes(true);
        }}
        title="Parent feedback"
      />
    </ChildShell>
  );
}
