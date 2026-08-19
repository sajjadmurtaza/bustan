"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { CharacterReaction } from "@/components/child/play/character-reaction";
import { DraggableObject } from "@/components/child/play/draggable-object";
import { MagneticDropZone } from "@/components/child/play/magnetic-drop-zone";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { VisualHint } from "@/components/child/play/visual-hint";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { useIdleHint } from "@/components/child/play/use-idle-hint";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { INITIAL_PLAY, canInteract, reducePlay } from "@/domains/child-play/play-machine";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import {
  CORRECT_SLOT,
  SIZE_IDS,
  SLOT_IDS,
  type SizeId,
  type SizePlacements,
  type SlotId,
  isCorrectPlacement,
  isSortComplete,
  nextHintSize,
  placeSize,
} from "@/domains/child-play/sort-sizes";
import { SizeFigure } from "@/components/demos/size-figures";
import { touchTarget } from "@/shared/design/tokens";

type Drag = {
  id: SizeId;
  pointerId: number;
  originX: number;
  originY: number;
  x: number;
  y: number;
  moved: boolean;
};

export function SortSizesPlay({
  activityId,
  onDone,
}: {
  activityId?: string;
  onDone: () => void;
}) {
  const spoonHunt = activityId === "think-count-spoons";
  const objectKey = spoonHunt ? "spoons" : "objects";
  const figureTheme = spoonHunt ? "spoon" : "size";
  const t = useTranslations("child.play");
  const celebration = useTranslations("child.celebration");
  const reduce = useSafeReducedMotion();
  const profile = useExplorerProfile();
  const playSound = usePlaySound();
  const [play, dispatch] = useReducer(
    (state: Parameters<typeof reducePlay>[0], event: Parameters<typeof reducePlay>[1]) =>
      reducePlay(state, event, { hintAfterMisses: profile.hintAfterMisses }),
    INITIAL_PLAY,
  );
  const [placements, setPlacements] = useState<SizePlacements>({});
  const [selected, setSelected] = useState<SizeId | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [holding, setHolding] = useState(false);
  const [wiggle, setWiggle] = useState<SizeId | null>(null);
  const [glowSlot, setGlowSlot] = useState<SlotId | null>(null);
  const [nearSlot, setNearSlot] = useState<SlotId | null>(null);
  const [burst, setBurst] = useState(false);
  const [successLine, setSuccessLine] = useState("");
  const [coach, setCoach] = useState("");
  const slotRefs = useRef<Partial<Record<SlotId, HTMLElement | null>>>({});
  const finishedRef = useRef(false);
  const dragRef = useRef<Drag | null>(null);
  const nearPointRef = useRef<(x: number, y: number) => SlotId | null>(() => null);
  const endDragRef = useRef<(x: number, y: number, pointerId: number) => void>(
    () => undefined,
  );
  const idle = useIdleHint(canInteract(play.phase), profile.idle);

  useEffect(() => {
    dispatch({ type: "begin" });
    const wait = reduce ? 200 : 1100;
    const id = window.setTimeout(() => dispatch({ type: "instruction_done" }), wait);
    return () => window.clearTimeout(id);
  }, [reduce]);

  useEffect(() => {
    if (play.phase !== "incorrect_feedback" && play.phase !== "correct_feedback") {
      return;
    }
    const id = window.setTimeout(
      () => dispatch({ type: "feedback_done" }),
      reduce ? 80 : 520,
    );
    return () => window.clearTimeout(id);
  }, [play.phase, reduce]);

  useEffect(() => {
    if (play.phase !== "hint") return;
    const id = window.setTimeout(
      () => dispatch({ type: "hint_shown" }),
      reduce ? 80 : 900,
    );
    return () => window.clearTimeout(id);
  }, [play.phase, reduce]);

  function slotFromPoint(clientX: number, clientY: number): SlotId | null {
    let best: { id: SlotId; dist: number } | null = null;
    for (const id of SLOT_IDS) {
      const node = slotRefs.current[id];
      if (!node) continue;
      const rect = node.getBoundingClientRect();
      const pad =
        profile.band === "little"
          ? touchTarget.dropForgiveness + 20
          : touchTarget.dropForgiveness;
      const inside =
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(clientX - cx, clientY - cy);
      if (inside && (!best || dist < best.dist)) best = { id, dist };
      const magnet =
        profile.band === "little"
          ? touchTarget.magneticRadius + 24
          : touchTarget.magneticRadius;
      if (dist <= magnet && (!best || dist < best.dist)) {
        best = { id, dist };
      }
    }
    return best?.id ?? null;
  }

  function tryPlace(size: SizeId, slot: SlotId) {
    if (!canInteract(play.phase) || placements[slot]) return;
    idle.bump();
    if (!isCorrectPlacement(size, slot)) {
      setWiggle(size);
      setCoach(t("lookAgain"));
      dispatch({ type: "incorrect" });
      window.setTimeout(() => setWiggle(null), reduce ? 80 : 420);
      return;
    }
    const next = placeSize(placements, size, slot);
    setPlacements(next);
    setGlowSlot(slot);
    setBurst(true);
    setSelected(null);
    setCoach("");
    setSuccessLine(t(`found.${size}`));
    playSound("micro");
    dispatch({ type: "correct" });
    window.setTimeout(() => setBurst(false), 360);
    if (isSortComplete(next) && !finishedRef.current) {
      finishedRef.current = true;
      window.setTimeout(
        () => {
          playSound("mission");
          dispatch({ type: "all_correct" });
        },
        reduce ? 80 : 280,
      );
    }
  }

  function onPointerDown(size: SizeId, event: React.PointerEvent) {
    if (!canInteract(play.phase) || Object.values(placements).includes(size)) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setSelected(size);
    const next: Drag = {
      id: size,
      pointerId: event.pointerId,
      originX: event.clientX,
      originY: event.clientY,
      x: 0,
      y: 0,
      moved: false,
    };
    dragRef.current = next;
    setDrag(next);
    setHolding(true);
    idle.bump();
  }

  function finishDrag(clientX: number, clientY: number, pointerId: number) {
    const current = dragRef.current;
    if (!current || current.pointerId !== pointerId) return;
    const slot = slotFromPoint(clientX, clientY);
    const size = current.id;
    dragRef.current = null;
    setDrag(null);
    setHolding(false);
    setNearSlot(null);
    if (slot) {
      tryPlace(size, slot);
      return;
    }
    setSelected(size);
  }

  useEffect(() => {
    nearPointRef.current = slotFromPoint;
    endDragRef.current = finishDrag;
  });

  useEffect(() => {
    if (!holding) return;
    const pointerId = dragRef.current?.pointerId;
    if (pointerId == null) return;
    function move(event: PointerEvent) {
      const current = dragRef.current;
      if (!current || event.pointerId !== pointerId) return;
      const x = event.clientX - current.originX;
      const y = event.clientY - current.originY;
      const next = {
        ...current,
        x,
        y,
        moved: current.moved || Math.hypot(x, y) > 4,
      };
      dragRef.current = next;
      setDrag(next);
      setNearSlot(nearPointRef.current(event.clientX, event.clientY));
    }
    function up(event: PointerEvent) {
      endDragRef.current(event.clientX, event.clientY, event.pointerId);
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [holding]);

  function onObjectClick(size: SizeId) {
    if (dragRef.current?.moved) return;
    if (!canInteract(play.phase) || Object.values(placements).includes(size)) return;
    setSelected(size);
    idle.bump();
  }

  const hintSize = nextHintSize(placements);
  const hintLevel = play.phase === "hint" ? 2 : canInteract(play.phase) ? idle.level : 0;
  const tray = SIZE_IDS.filter((id) => !Object.values(placements).includes(id));
  const orderStep = !profile.progressiveSizeOrder || Boolean(placements.big);
  const visibleSlots = orderStep ? SLOT_IDS : (["big"] as const);
  const prompt = orderStep
    ? profile.progressiveSizeOrder
      ? t("nowOrder")
      : t("prompt")
    : spoonHunt
      ? t("whichSpoon")
      : t("findBiggest");

  return (
    <div className="relative touch-pan-y overflow-visible rounded-[2rem] bg-white p-4 sm:p-6">
      {play.phase !== "celebrating" && (
        <>
          <VoiceInstruction text={coach || successLine || prompt} />
          <div className="flex items-center gap-3">
            <CharacterReaction
              id="noor"
              phase={play.phase}
              hintLevel={hintLevel}
              size={Math.round(110 * profile.characterScale)}
            />
            {hintLevel >= 2 && hintSize && (
              <CharacterReaction
                id="misk"
                phase={play.phase}
                hintLevel={hintLevel}
                size={64}
              />
            )}
            <p
              className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-tight text-navy"
              aria-live="polite"
            >
              {coach || successLine || prompt}
            </p>
          </div>
        </>
      )}

      <div className="mt-6 flex min-h-36 items-end justify-center gap-4 sm:gap-8">
        {tray.map((id) => (
          <VisualHint key={id} level={hintSize === id ? hintLevel : 0}>
            <DraggableObject
              label={t(`${objectKey}.${id}`)}
              dragging={drag?.id === id}
              selected={selected === id}
              liftOnce={play.phase === "instruction" && id === "large"}
              wiggle={wiggle === id}
              placed={false}
              x={drag?.id === id ? drag.x : 0}
              y={drag?.id === id ? drag.y : 0}
              onPointerDown={(event) => onPointerDown(id, event)}
              onClick={() => onObjectClick(id)}
            >
              <SizeFigure id={id} theme={figureTheme} huge={profile.band === "little"} />
            </DraggableObject>
          </VisualHint>
        ))}
      </div>

      <div className="mt-8 flex items-end justify-center gap-4 sm:gap-8">
        {visibleSlots.map((slot) => {
          const held = placements[slot];
          return (
            <div key={slot} className="flex flex-col items-center gap-2">
              <div
                ref={(node) => {
                  slotRefs.current[slot] = node;
                }}
                className="relative"
              >
                <MagneticDropZone
                  label={t(`slots.${slot}`)}
                  size={slot}
                  waiting={Boolean((selected || drag) && !held)}
                  highlighted={
                    nearSlot === slot ||
                    Boolean(
                      hintSize &&
                      CORRECT_SLOT[hintSize] === slot &&
                      (play.phase === "hint" || hintLevel >= 1),
                    )
                  }
                  filled={Boolean(held)}
                  glow={glowSlot === slot}
                  huge={profile.band === "little"}
                  onActivate={() => {
                    if (selected) tryPlace(selected, slot);
                  }}
                />
                {held && (
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
                    <SizeFigure
                      id={held}
                      theme={figureTheme}
                      huge={profile.band === "little"}
                    />
                    <SuccessBurst
                      active={burst && glowSlot === slot}
                      achievement={`size-${slot}`}
                    />
                  </div>
                )}
                {!held && nearSlot === slot && (drag || selected) && (
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-center opacity-45">
                    <SizeFigure
                      id={drag?.id ?? selected ?? "large"}
                      theme={figureTheme}
                      huge={profile.band === "little"}
                    />
                  </div>
                )}
              </div>
              {nearSlot === slot && (drag || selected) && !held ? (
                <p className="text-[length:var(--child-min)] font-extrabold text-emerald">
                  {t("dropHere")}
                </p>
              ) : profile.showSlotWords ? (
                <p className="text-[length:var(--child-min)] font-extrabold text-navy/70">
                  {t(`slots.${slot}`)}
                </p>
              ) : (
                <SlotMark slot={slot} />
              )}
            </div>
          );
        })}
      </div>

      {play.phase === "celebrating" && (
        <MissionCelebration
          message={celebration("youPutThemInOrder")}
          category="think"
          achievement="sort-sizes"
          onDone={() => {
            dispatch({ type: "celebration_done" });
            onDone();
          }}
        />
      )}
    </div>
  );
}

function SlotMark({ slot }: { slot: SlotId }) {
  const scale = slot === "big" ? 18 : slot === "mid" ? 12 : 8;
  return (
    <svg width={scale * 2} height={scale} aria-hidden>
      <ellipse cx={scale} cy={scale / 2} rx={scale - 2} ry={scale / 3} fill="#c9a07a" />
    </svg>
  );
}
