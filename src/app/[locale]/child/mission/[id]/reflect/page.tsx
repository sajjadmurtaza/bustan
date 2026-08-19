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
import { ReflectionChoice } from "@/components/child/play/reflection-choice";
import { SpeechBubble } from "@/components/child/speech-bubble";
import { stashJustGrew } from "@/domains/garden/just-grew";
import { missionService } from "@/domains/mission/mission-service";
import {
  fromLegacyStatus,
  visitReflectIntent,
} from "@/domains/missions/model/mission-machine";
import { traceMissionTransition } from "@/domains/missions/model/mission-trace";
import { reflectionService } from "@/domains/reflection/reflection-service";
import { ChildLoading } from "@/components/child/child-shell";
import { MissingEntity } from "@/components/recovery/missing-entity";
import { useRouter } from "@/i18n/navigation";
import { useLocalizedActivity } from "@/i18n/use-localized-activities";
import { canvasHasInk } from "@/domains/reflection/canvas-ink";
import { CATEGORY_META, type Completion } from "@/lib/types";
import { markChildTransition } from "@/components/child/play/child-nav-guard";
import { reflectionDraftService } from "@/domains/reflection/reflection-draft";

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
  const savingRef = useRef(false);
  const childCopy = useTranslations("child");
  const childId = child?.id;
  const activityId = activity?.id;
  const savedDraft =
    childId && activityId ? reflectionDraftService.get(childId, activityId) : null;
  const [emoji, setEmoji] = useState<Completion["enjoyment"]>(
    savedDraft?.enjoyment ?? "loved",
  );
  const [drawingDataUrl, setDrawingDataUrl] = useState<string | undefined>(
    savedDraft?.drawingDataUrl,
  );
  const restoredDraftRef = useRef<string | null>(null);
  const stored = childId ? missionService.get(childId) : null;
  const fromStatus = fromLegacyStatus(stored?.missionStatus);
  const visit = activityId
    ? visitReflectIntent(activityId, stored?.lastActiveMissionId ?? null, fromStatus)
    : null;

  useEffect(() => {
    if (!savedDraft) return;
    const key = `${savedDraft.childId}:${savedDraft.activityId}`;
    if (restoredDraftRef.current === key) return;
    restoredDraftRef.current = key;
    setEmoji(savedDraft.enjoyment);
    setDrawingDataUrl(savedDraft.drawingDataUrl);
  }, [savedDraft]);

  useEffect(() => {
    if (!childId || !activityId) return;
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
  }, [activityId, childId, router]);

  if (!activity) {
    return (
      <MissingEntity title={errors("notFoundTitle")} detail={errors("missingReflect")} />
    );
  }
  if (!child || visit?.action === "redirect") {
    return <ChildLoading message={childCopy("loadingPath")} />;
  }
  const activeChild = child;
  const currentActivity = activity;
  const character = CATEGORY_META[currentActivity.categoryId].character;

  function save() {
    if (savingRef.current) return;
    savingRef.current = true;
    const drawingDataUrl = canvasHasInk(canvasRef.current)
      ? canvasRef.current?.toDataURL()
      : undefined;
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
    reflectionDraftService.clear(activeChild.id);
    refresh();
    traceMissionTransition({
      mission: currentActivity.id,
      from: "ready_to_reflect",
      event: "complete",
      to: "completed",
      route: `/child/mission/${currentActivity.id}/reflect`,
    });
    stashJustGrew({
      activityId: currentActivity.id,
      category: currentActivity.categoryId,
      completionId: completion.id,
      drawingUrl: drawingDataUrl,
    });
    markChildTransition();
    router.replace("/child/garden");
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="flex items-end gap-3">
        <Character id={character} state="wave" size={80} />
        <SpeechBubble speaker={characters(`${character}.name`)}>
          {t("howWasIt")}
        </SpeechBubble>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {FACE_VALUES.map((value) => (
          <ReflectionChoice
            key={value}
            value={value}
            selected={emoji === value}
            label={
              value === "loved" ? t("loved") : value === "okay" ? t("okay") : t("hard")
            }
            onSelect={(next) => {
              setEmoji(next);
              reflectionDraftService.save({
                childId: activeChild.id,
                activityId: currentActivity.id,
                enjoyment: next,
                drawingDataUrl,
              });
            }}
          />
        ))}
      </div>
      <p className="mt-3 text-[length:var(--child-min)] font-extrabold">{t("drawIt")}</p>
      <p className="mt-1 text-sm font-semibold leading-snug text-navy/65">
        {t("drawHint")}
      </p>
      <div className="mt-2">
        <DrawingCanvas
          canvasRef={canvasRef}
          initialDataUrl={drawingDataUrl}
          onChange={(nextDrawing) => {
            setDrawingDataUrl(nextDrawing);
            reflectionDraftService.save({
              childId: activeChild.id,
              activityId: currentActivity.id,
              enjoyment: emoji ?? "loved",
              drawingDataUrl: nextDrawing,
            });
          }}
        />
      </div>
      <ChildActionStack pin>
        <ChildPrimaryAction arrivalGuard onClick={save}>
          {t("grow")}
        </ChildPrimaryAction>
      </ChildActionStack>
    </div>
  );
}
