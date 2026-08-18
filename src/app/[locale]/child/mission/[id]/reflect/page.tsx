"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/app-provider";
import { Character } from "@/components/characters/character";
import { DrawingCanvas } from "@/components/child/drawing-canvas";
import {
  ChildActionStack,
  ChildPrimaryAction,
} from "@/components/child/play/child-primary-action";
import { GrowthReveal } from "@/components/child/play/growth-reveal";
import { ReflectionChoice } from "@/components/child/play/reflection-choice";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { missionService } from "@/domains/mission/mission-service";
import {
  fromLegacyStatus,
  visitReflectIntent,
} from "@/domains/missions/model/mission-machine";
import { traceMissionTransition } from "@/domains/missions/model/mission-trace";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { CATEGORY_META, type Completion } from "@/lib/types";

const FACE_VALUES = ["loved", "okay", "did_not_enjoy"] as const;

export default function ReflectPage() {
  const params = useParams<{ id: string }>();
  const t = useTranslations("child.reflect");
  const characters = useTranslations("common.characters");
  const errors = useTranslations("common.errors");
  const router = useRouter();
  const { child, refresh } = useApp();
  const activity = useLocalizedActivity(params.id);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [emoji, setEmoji] = useState<Completion["enjoyment"]>("loved");
  const [saving, setSaving] = useState(false);
  const [reveal, setReveal] = useState<{
    completionId: string;
    drawingUrl?: string;
  } | null>(null);
  const childId = child?.id;
  const activityId = activity?.id;

  useEffect(() => {
    if (!childId || !activityId || reveal) return;
    const current = missionService.get(childId);
    const from = fromLegacyStatus(current.missionStatus);
    const intent = visitReflectIntent(activityId, current.lastActiveMissionId, from);
    if (intent.action === "redirect") {
      traceMissionTransition({
        mission: activityId,
        from,
        event: "recover",
        to: from,
        route: intent.path,
      });
      router.replace(intent.path);
    }
  }, [activityId, childId, reveal, router]);

  if (!child || !activity) {
    return (
      <MissingEntity title={errors("notFoundTitle")} detail={errors("missingReflect")} />
    );
  }
  const activeChild = child;
  const currentActivity = activity;
  const character = CATEGORY_META[currentActivity.categoryId].character;

  function save() {
    if (saving) return;
    setSaving(true);
    const drawingDataUrl = canvasRef.current?.toDataURL();
    const completion = reflectionService.record({
      childId: activeChild.id,
      activityId: currentActivity.id,
      outcome: "completed",
      enjoyment: emoji,
      reflectionText: "",
      drawingDataUrl,
      difficultyFeedback: "good",
      independence: "independent",
      parentEffort: "easy",
      wouldRepeat: true,
      notes: "",
    });
    refresh();
    traceMissionTransition({
      mission: currentActivity.id,
      from: "ready_to_reflect",
      event: "complete",
      to: "completed",
      route: `/child/mission/${currentActivity.id}/reflect`,
    });
    setReveal({ completionId: completion.id, drawingUrl: drawingDataUrl });
  }

  if (reveal) {
    return (
      <GrowthReveal
        activityId={currentActivity.id}
        category={currentActivity.categoryId}
        completionId={reveal.completionId}
        drawingUrl={reveal.drawingUrl}
        onContinue={() => router.push("/child")}
      />
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="flex items-end gap-3">
        <Character id={character} state="wave" />
        <SpeechBubble speaker={characters(`${character}.name`)}>
          {t("howWasIt")}
        </SpeechBubble>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {FACE_VALUES.map((value) => (
          <ReflectionChoice
            key={value}
            value={value}
            selected={emoji === value}
            label={
              value === "loved" ? t("loved") : value === "okay" ? t("okay") : t("hard")
            }
            onSelect={setEmoji}
          />
        ))}
      </div>
      <p className="mt-6 text-[length:var(--child-min)] font-extrabold">{t("drawIt")}</p>
      <div className="mt-2">
        <DrawingCanvas canvasRef={canvasRef} />
      </div>
      <ChildActionStack pin>
        <ChildPrimaryAction onClick={save} disabled={saving}>
          {saving ? t("growing") : t("grow")}
        </ChildPrimaryAction>
      </ChildActionStack>
    </div>
  );
}
