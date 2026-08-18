"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { CharacterReaction } from "@/components/child/play/character-reaction";
import { CurrentTarget, PlayCoach } from "@/components/child/play/current-target";
import { DraggableObject } from "@/components/child/play/draggable-object";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SpeakerButton } from "@/components/child/play/speaker-button";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { useIdleHint } from "@/components/child/play/use-idle-hint";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import {
  SeedPicture,
  SoilPicture,
  SunPicture,
  WaterPicture,
} from "@/components/child/illustrations/need-pictures";
import { useNarration } from "@/i18n/use-narration";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import {
  INITIAL_PLAY,
  canInteract,
  reducePlay,
  type HintLevel,
} from "@/domains/child-play/play-machine";
import {
  PLANT_TOOLS,
  type PlantTool,
  isCorrectPlantTool,
  isPlantComplete,
  nextPlantTool,
  placePlantTool,
} from "@/domains/child-play/plant-bean";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { touchTarget } from "@/shared/design/tokens";

type Drag = {
  id: PlantTool;
  pointerId: number;
  originX: number;
  originY: number;
  x: number;
  y: number;
  moved: boolean;
};

const TOOL_LABEL = {
  bean: "addBean",
  soil: "addSoil",
  water: "addWater",
  sun: "bringSun",
} as const;

export function PlantGarden({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  const playCopy = useTranslations("child.play");
  const celebration = useTranslations("child.celebration");
  const reduce = useSafeReducedMotion();
  const profile = useExplorerProfile();
  const playSound = usePlaySound();
  const { speak } = useNarration();
  const [play, dispatch] = useReducer(
    (state: Parameters<typeof reducePlay>[0], event: Parameters<typeof reducePlay>[1]) =>
      reducePlay(state, event, { hintAfterMisses: profile.hintAfterMisses }),
    INITIAL_PLAY,
  );
  const [done, setDone] = useState<PlantTool[]>([]);
  const [selected, setSelected] = useState<PlantTool | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [holding, setHolding] = useState(false);
  const [wiggle, setWiggle] = useState<PlantTool | null>(null);
  const [glow, setGlow] = useState(false);
  const [nearPot, setNearPot] = useState(false);
  const [burst, setBurst] = useState(false);
  const [coach, setCoach] = useState("");
  const potRef = useRef<HTMLElement | null>(null);
  const finishedRef = useRef(false);
  const dragRef = useRef<Drag | null>(null);
  const nearPotRef = useRef<(x: number, y: number) => boolean>(() => false);
  const endDragRef = useRef<(x: number, y: number, pointerId: number) => void>(
    () => undefined,
  );
  const idle = useIdleHint(canInteract(play.phase), profile.idle);
  const needed = nextPlantTool(done);
  const upcoming = needed ? nextPlantTool(placePlantTool(done, needed)) : null;
  const tray = PLANT_TOOLS.filter((id) => !done.includes(id));
  const actionPrompt = selected
    ? playCopy("dropHere")
    : needed
      ? `${playCopy("tapThis")} ${t(TOOL_LABEL[needed])}`
      : playCopy("youDidIt");
  const spoken = coach || actionPrompt;
  const hintLevel: HintLevel =
    play.phase === "hint"
      ? 2
      : canInteract(play.phase)
        ? idle.level > 0
          ? idle.level
          : 1
        : 0;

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

  function potFromPoint(clientX: number, clientY: number): boolean {
    const node = potRef.current;
    if (!node) return false;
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
    const magnet =
      profile.band === "little"
        ? touchTarget.magneticRadius + 24
        : touchTarget.magneticRadius;
    return inside || dist <= magnet;
  }

  function tryPlace(tool: PlantTool) {
    if (!canInteract(play.phase) || done.includes(tool)) return;
    idle.bump();
    if (!isCorrectPlantTool(tool, done)) {
      setWiggle(tool);
      setCoach(playCopy("lookAgain"));
      dispatch({ type: "incorrect" });
      window.setTimeout(() => setWiggle(null), reduce ? 80 : 420);
      return;
    }
    const next = placePlantTool(done, tool);
    setDone(next);
    setGlow(true);
    setBurst(true);
    setSelected(null);
    setCoach("");
    playSound("micro");
    dispatch({ type: "correct" });
    window.setTimeout(() => setBurst(false), 360);
    window.setTimeout(() => setGlow(false), 700);
    if (isPlantComplete(next) && !finishedRef.current) {
      finishedRef.current = true;
      window.setTimeout(
        () => {
          playSound("mission");
          speak(celebration("lookItGrew"));
          dispatch({ type: "all_correct" });
        },
        reduce ? 80 : 280,
      );
    }
  }

  function onPointerDown(tool: PlantTool, event: React.PointerEvent) {
    if (!canInteract(play.phase) || done.includes(tool)) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setSelected(tool);
    const next: Drag = {
      id: tool,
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
    const overPot = potFromPoint(clientX, clientY);
    const tool = current.id;
    dragRef.current = null;
    setDrag(null);
    setHolding(false);
    setNearPot(false);
    if (overPot) {
      tryPlace(tool);
      return;
    }
    setSelected(tool);
  }

  useLayoutEffect(() => {
    nearPotRef.current = potFromPoint;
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
      setNearPot(nearPotRef.current(event.clientX, event.clientY));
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

  function onObjectClick(tool: PlantTool) {
    if (dragRef.current?.moved) return;
    if (!canInteract(play.phase) || done.includes(tool)) return;
    setSelected(tool);
    idle.bump();
  }

  return (
    <div className="relative touch-none overflow-hidden rounded-[2rem] bg-white p-4 shadow-[0_16px_40px_rgba(27,43,75,0.1)] sm:p-6">
      {play.phase !== "celebrating" && (
        <>
          <VoiceInstruction text={spoken} />
          <div className="flex items-center gap-3">
            <CharacterReaction
              id="lina"
              phase={play.phase}
              hintLevel={hintLevel}
              size={Math.round(110 * profile.characterScale)}
            />
            {hintLevel >= 2 && needed && (
              <CharacterReaction
                id="misk"
                phase={play.phase}
                hintLevel={hintLevel}
                size={64}
              />
            )}
            <PlayCoach
              prompt={spoken}
              nextLabel={
                !selected && upcoming
                  ? playCopy("nextIs", { step: t(TOOL_LABEL[upcoming]) })
                  : selected
                    ? playCopy("dropHere")
                    : undefined
              }
              step={done.length + 1}
              total={PLANT_TOOLS.length}
            />
            <SpeakerButton onPress={() => speak(spoken, { replay: true })} />
          </div>
        </>
      )}

      {play.phase !== "celebrating" && (
        <>
          <div className="mt-6 flex min-h-28 flex-wrap items-end justify-center gap-3 sm:gap-5">
            {tray.map((id) => (
              <CurrentTarget
                key={id}
                active={!selected && needed === id}
                tapLabel={playCopy("tap")}
                hintLevel={hintLevel}
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-[1.6rem] bg-[#fff9ed] shadow-md ring-2 ring-[#e8d9b0] sm:h-28 sm:w-28">
                  <DraggableObject
                    label={t(TOOL_LABEL[id])}
                    dragging={drag?.id === id}
                    selected={selected === id}
                    liftOnce={play.phase === "instruction" && id === needed}
                    wiggle={wiggle === id}
                    placed={false}
                    x={drag?.id === id ? drag.x : 0}
                    y={drag?.id === id ? drag.y : 0}
                    onPointerDown={(event) => onPointerDown(id, event)}
                    onClick={() => onObjectClick(id)}
                  >
                    <ToolPicture id={id} huge={profile.band === "little"} />
                  </DraggableObject>
                </div>
              </CurrentTarget>
            ))}
          </div>

          <div className="relative mx-auto mt-6 max-w-sm overflow-hidden rounded-[1.8rem] bg-[#9fd4f0]">
            <GardenBackdrop
              lit={done.includes("sun")}
              wet={done.includes("water") || done.includes("sun")}
            />
            <div className="relative z-10 flex min-h-[16rem] flex-col items-center justify-end px-4 pb-3 pt-8">
              <GardenDecor />
              <div
                ref={(node) => {
                  potRef.current = node;
                }}
                className="relative"
              >
                <CurrentTarget
                  active={Boolean(selected || drag)}
                  tapLabel={playCopy("dropHere")}
                  hintLevel={2}
                >
                  <PlantDropZone
                    label={playCopy("dropHere")}
                    waiting={Boolean((selected || drag) && needed)}
                    highlighted={nearPot || Boolean(selected || drag)}
                    glow={glow}
                    onActivate={() => {
                      if (selected) tryPlace(selected);
                    }}
                  >
                    <GardenPot done={done} glow={glow} />
                  </PlantDropZone>
                </CurrentTarget>
                <div className="pointer-events-none absolute inset-0">
                  <SuccessBurst
                    active={burst}
                    achievement={`plant-${needed ?? "done"}`}
                    type="sprout"
                  />
                </div>
              </div>
              {nearPot && (drag || selected) && needed ? (
                <p
                  dir="auto"
                  className="mt-2 text-[length:var(--child-min)] font-extrabold text-emerald"
                >
                  {playCopy("dropHere")}
                </p>
              ) : (
                <p
                  dir="auto"
                  className="mt-2 text-[length:var(--child-min)] font-extrabold text-navy/70"
                >
                  {playCopy("dropHere")}
                </p>
              )}
            </div>
          </div>
        </>
      )}

      {play.phase === "celebrating" && (
        <MissionCelebration
          message={celebration("lookItGrew")}
          category="grow"
          activityId="nature-grow-bean"
          achievement="plant-garden"
          onDone={() => {
            dispatch({ type: "celebration_done" });
            onDone();
          }}
        />
      )}
    </div>
  );
}

function ToolPicture({ id, huge }: { id: PlantTool; huge: boolean }) {
  const box = huge ? "h-20 w-20" : "h-16 w-16";
  if (id === "bean") return <SeedPicture className={box} />;
  if (id === "soil") return <SoilPicture className={box} />;
  if (id === "water") return <WaterPicture className={box} />;
  return <SunPicture className={box} />;
}

function PlantDropZone({
  label,
  waiting,
  highlighted,
  glow,
  onActivate,
  children,
}: {
  label: string;
  waiting: boolean;
  highlighted: boolean;
  glow: boolean;
  onActivate: () => void;
  children: ReactNode;
}) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onActivate}
      className={`relative flex w-44 items-end justify-center rounded-[1.8rem] border-4 border-dashed p-2 ${
        highlighted
          ? "border-[#2f8a4c] bg-[#fff4c2]/70 shadow-[0_0_0_8px_rgba(255,216,77,0.45)]"
          : waiting
            ? "border-[#f4c95d] bg-[#fff9ed]/70"
            : "border-white/70 bg-white/25"
      }`}
      style={{ minHeight: touchTarget.childHuge, minWidth: touchTarget.childHuge }}
      animate={glow ? { scale: 1.04 } : highlighted ? { scale: 1.03 } : { scale: 1 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
    >
      {children}
    </motion.button>
  );
}

function GardenBackdrop({ lit, wet }: { lit: boolean; wet: boolean }) {
  const raw = useId();
  const uid = raw.replace(/:/g, "");
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 400 420"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={lit ? "#ffe08a" : "#7ec8f0"} />
          <stop offset="0.45" stopColor={lit ? "#ffe9b0" : "#c9ecff"} />
          <stop offset="1" stopColor="#d8f0b8" />
        </linearGradient>
      </defs>
      <rect width="400" height="420" fill={`url(#${uid}-sky)`} />
      <ellipse cx="70" cy="86" rx="36" ry="16" fill="#fff" opacity={lit ? 0.35 : 0.7} />
      <ellipse cx="108" cy="86" rx="24" ry="12" fill="#fff" opacity={lit ? 0.3 : 0.6} />
      <ellipse cx="310" cy="70" rx="40" ry="16" fill="#fff" opacity={lit ? 0.25 : 0.55} />
      <ellipse cx="90" cy="268" rx="150" ry="54" fill="#8ed37a" />
      <ellipse cx="330" cy="278" rx="170" ry="62" fill="#6fbf68" />
      <rect y="300" width="400" height="120" fill={wet ? "#4f9a4a" : "#5aaa52"} />
      <path d="M18 300 C22 280 30 280 34 300" fill="#3f8a3c" />
      <path d="M48 300 C54 274 64 274 70 300" fill="#4a9a44" />
      <path d="M338 300 C344 276 354 276 360 300" fill="#3f8a3c" />
      <path d="M368 300 C372 284 380 284 384 300" fill="#4a9a44" />
      <circle cx="36" cy="312" r="5" fill="#f4c95d" />
      <circle cx="36" cy="312" r="2" fill="#fff3b0" />
      <circle cx="372" cy="318" r="6" fill="#f58bb5" />
      <circle cx="372" cy="318" r="2.2" fill="#ffe0ec" />
    </svg>
  );
}

function GardenDecor() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full"
      viewBox="0 0 320 80"
      aria-hidden
    >
      <ellipse cx="28" cy="62" rx="14" ry="6" fill="#4a7a38" />
      <path d="M28 62 C22 40 34 36 30 62" fill="#4fa24a" />
      <path d="M28 62 C34 38 18 40 26 62" fill="#3d8a40" />
      <ellipse cx="292" cy="64" rx="16" ry="6" fill="#4a7a38" />
      <path d="M292 64 C286 42 298 38 294 64" fill="#4fa24a" />
      <path d="M292 64 C300 40 282 42 290 64" fill="#3d8a40" />
      <ellipse cx="70" cy="72" rx="8" ry="4" fill="#8a6a48" />
      <ellipse cx="248" cy="74" rx="6" ry="3" fill="#7a5a3a" />
    </svg>
  );
}

function GardenPot({ done, glow }: { done: readonly PlantTool[]; glow: boolean }) {
  const planted = done.includes("bean") || done.includes("soil");
  const covered = done.includes("soil") || done.includes("water") || done.includes("sun");
  const growing = done.includes("sun");

  return (
    <svg viewBox="0 0 176 176" className="h-auto w-full" aria-hidden>
      <ellipse cx="88" cy="164" rx="48" ry="8" fill="#2f6a32" opacity="0.35" />
      <path d="M40 78 L52 158 Q88 172 124 158 L136 78 Z" fill="#d4894a" />
      <path d="M48 80 L58 152 Q88 162 118 152 L128 80 Z" fill="#c27538" />
      <path d="M56 108 L62 148 Q88 156 114 148 L120 108 Z" fill="#b46830" />
      <ellipse cx="88" cy="78" rx="52" ry="16" fill="#e8a05a" />
      <ellipse cx="88" cy="74" rx="44" ry="13" fill="#6b3b1f" />
      <ellipse cx="88" cy="72" rx="38" ry="10" fill="#4a2c18" />
      {glow ? (
        <ellipse cx="88" cy="72" rx="34" ry="8" fill="#ffd84d" opacity="0.35" />
      ) : null}
      {planted ? <ellipse cx="88" cy="76" rx="10" ry="6" fill="#5a3318" /> : null}
      {covered ? <path d="M54 74 Q88 52 122 74 Q88 86 54 74 Z" fill="#5f3a1d" /> : null}
      {growing ? (
        <path
          d="M88 74 C90 52 86 40 88 28"
          fill="none"
          stroke="#2f8a4c"
          strokeWidth="6"
          strokeLinecap="round"
        />
      ) : null}
      {growing ? (
        <>
          <path d="M88 40 C70 36 64 50 80 52 C84 46 88 44 88 40 Z" fill="#3fa05c" />
          <path d="M88 36 C106 30 114 46 96 50 C92 42 88 40 88 36 Z" fill="#4fb86a" />
        </>
      ) : null}
    </svg>
  );
}
