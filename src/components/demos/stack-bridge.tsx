"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { CurrentTarget } from "@/components/child/play/current-target";
import {
  BookPicture,
  CoinPicture,
  PlankPicture,
} from "@/components/child/illustrations/bridge-pictures";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { VisualChoice } from "@/components/child/play/visual-choice";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import {
  type BridgePiece,
  type StackBuildMode,
  bridgePhase,
  canPlaceBridgePiece,
  nextBridgePiece,
  stackBuildMode,
} from "@/domains/child-play/stack-bridge";

const PIECE_VOICE: Record<StackBuildMode, Record<BridgePiece, string>> = {
  bridge: { left: "leftBook", right: "rightBook", plank: "plank" },
  tower: { left: "bottomBlock", right: "middleBlock", plank: "topBlock" },
  car: { left: "carBody", right: "leftWheel", plank: "rightWheel" },
};

export function StackBridgePlay({
  activityId = "build-cardboard-bridge",
  onDone,
}: {
  activityId?: string;
  onDone: () => void;
}) {
  const t = useTranslations("child.demo");
  const playCopy = useTranslations("child.play");
  const celebration = useTranslations("child.celebration");
  const reduce = useSafeReducedMotion();
  const play = usePlaySound();
  const { speak } = useNarration();
  const mode = stackBuildMode(activityId);
  const [placed, setPlaced] = useState<BridgePiece[]>([]);
  const [glow, setGlow] = useState<BridgePiece | null>(null);
  const [tested, setTested] = useState(false);
  const [wiggle, setWiggle] = useState(false);
  const [idle, setIdle] = useState(false);
  const [celebrated, setCelebrated] = useState(false);
  const phase = bridgePhase(placed, tested);
  const next = nextBridgePiece(placed);
  const prompt =
    phase === "held"
      ? t(mode === "car" ? "carRolled" : mode === "tower" ? "towerHeld" : "bridgeHeld")
      : phase === "test"
        ? t(mode === "car" ? "testCar" : mode === "tower" ? "testTower" : "testCoin")
        : t(
            mode === "car" ? "carVoice" : mode === "tower" ? "towerVoice" : "bridgeVoice",
          );

  useEffect(() => {
    speak(prompt);
  }, [prompt, speak]);

  useEffect(() => {
    if (phase !== "build" || !next) return;
    const id = window.setTimeout(() => setIdle(true), reduce ? 200 : 4200);
    return () => window.clearTimeout(id);
  }, [phase, next, placed, reduce]);

  useEffect(() => {
    if (phase === "held" && celebrated) onDone();
  }, [phase, celebrated, onDone]);

  function add(piece: BridgePiece) {
    if (!canPlaceBridgePiece(placed, piece)) {
      setWiggle(true);
      const needed = next ? t(PIECE_VOICE[mode][next]) : prompt;
      speak(t("notYetStep", { step: needed }));
      window.setTimeout(() => setWiggle(false), 360);
      return;
    }
    setPlaced((current) => [...current, piece]);
    setGlow(piece);
    setIdle(false);
    play("mission");
    speak(t(PIECE_VOICE[mode][piece]));
    window.setTimeout(() => setGlow(null), reduce ? 80 : 700);
  }

  function testBuild() {
    if (phase !== "test") return;
    setTested(true);
    play("mission");
    speak(
      t(mode === "car" ? "carRolled" : mode === "tower" ? "towerHeld" : "bridgeHeld"),
    );
  }

  const pieces = [
    ["left", t(PIECE_VOICE[mode].left), <ModePiece key="l" mode={mode} piece="left" />],
    [
      "right",
      t(PIECE_VOICE[mode].right),
      <ModePiece key="r" mode={mode} piece="right" />,
    ],
    [
      "plank",
      t(PIECE_VOICE[mode].plank),
      <ModePiece key="p" mode={mode} piece="plank" />,
    ],
  ] as const;

  return (
    <div className="relative touch-pan-y overflow-visible rounded-[2rem] bg-[#efe4c8] p-4">
      {phase !== "held" && (
        <>
          <VoiceInstruction text={prompt} />
          <div className="flex items-center gap-3">
            <Character
              id="samir"
              state={idle ? "point" : "build"}
              size={96}
              showName={false}
            />
            {idle && (
              <Character id="misk" size={64} motion="attention" showName={false} />
            )}
            <p className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-tight text-navy">
              {prompt}
            </p>
          </div>
        </>
      )}

      {mode === "bridge" ? (
        <BridgeScene
          placed={placed}
          glow={glow}
          next={next}
          tested={tested}
          wiggle={wiggle}
          reduce={reduce}
          leftLabel={t("leftBook")}
          rightLabel={t("rightBook")}
          plankLabel={t("plank")}
          onAdd={add}
        />
      ) : (
        <ModeScene
          mode={mode}
          placed={placed}
          glow={glow}
          tested={tested}
          wiggle={wiggle}
        />
      )}

      {phase === "build" && (
        <div className="mt-4 grid grid-cols-3 gap-3">
          {pieces.map(([piece, label, illustration]) => (
            <CurrentTarget
              key={piece}
              active={next === piece}
              tapLabel={playCopy("tap")}
              hintLevel={idle ? 2 : 1}
            >
              <VisualChoice
                label={label}
                state={choiceState(placed, piece, next)}
                illustration={illustration}
                badge={next === piece ? playCopy("tap") : undefined}
                onSelect={() => add(piece)}
              />
            </CurrentTarget>
          ))}
        </div>
      )}

      {phase === "test" && (
        <div className="mt-4 flex justify-center">
          <VisualChoice
            label={t(
              mode === "car" ? "testCar" : mode === "tower" ? "testTower" : "testCoin",
            )}
            illustration={
              mode === "car" ? (
                <CarWheel />
              ) : mode === "tower" ? (
                <TowerBlock tone="sun" />
              ) : (
                <CoinPicture />
              )
            }
            onSelect={testBuild}
          />
        </div>
      )}

      {phase === "held" && !celebrated && (
        <MissionCelebration
          message={
            mode === "car"
              ? celebration("youBuiltIt")
              : mode === "tower"
                ? celebration("youBuiltIt")
                : celebration("yourBridgeHeld")
          }
          category="build"
          activityId={activityId}
          achievement={`stack-${mode}`}
          onDone={() => setCelebrated(true)}
        />
      )}
    </div>
  );
}

function choiceState(
  placed: readonly BridgePiece[],
  piece: BridgePiece,
  next: BridgePiece | null,
) {
  if (placed.includes(piece)) return "correct" as const;
  if (next === piece) return "idle" as const;
  return "disabled" as const;
}

function BridgeScene({
  placed,
  glow,
  next,
  tested,
  wiggle,
  reduce,
  leftLabel,
  rightLabel,
  plankLabel,
  onAdd,
}: {
  placed: readonly BridgePiece[];
  glow: BridgePiece | null;
  next: BridgePiece | null;
  tested: boolean;
  wiggle: boolean;
  reduce: boolean;
  leftLabel: string;
  rightLabel: string;
  plankLabel: string;
  onAdd: (piece: BridgePiece) => void;
}) {
  return (
    <motion.div
      className="relative mx-auto mt-4 flex h-40 w-full max-w-sm items-end justify-between px-4"
      animate={wiggle && !reduce ? { x: [0, -6, 6, 0] } : undefined}
      transition={{ type: "tween", duration: 0.35 }}
    >
      <div className="pointer-events-none absolute bottom-8 left-[18%] right-[18%] h-3 rounded-full bg-[#6ec4e0]/70" />
      {next === "plank" ? (
        <button
          type="button"
          data-testid="bridge-spot-plank"
          aria-label={plankLabel}
          onClick={() => onAdd("plank")}
          className="absolute bottom-8 left-[18%] right-[18%] z-[1] h-10 rounded-full bg-transparent"
        />
      ) : null}
      <Bank
        glow={glow === "left"}
        ready={placed.includes("left")}
        tone="clay"
        label={leftLabel}
        testId="bridge-spot-left"
        onSelect={() => onAdd("left")}
      />
      {placed.includes("plank") && (
        <motion.div
          className="absolute bottom-[3.6rem] left-[22%] right-[22%]"
          initial={reduce ? false : { y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "tween", duration: 0.35 }}
        >
          <PlankPicture className="h-8 w-full" />
          <SuccessBurst active={glow === "plank"} achievement="plank" type="sparkles" />
        </motion.div>
      )}
      {tested && (
        <motion.div
          className="absolute bottom-[4.6rem] left-[28%]"
          initial={reduce ? false : { x: 0 }}
          animate={{ x: reduce ? 72 : [0, 72] }}
          transition={{ type: "tween", duration: 0.7 }}
        >
          <CoinPicture className="h-10 w-10" />
        </motion.div>
      )}
      <Bank
        glow={glow === "right"}
        ready={placed.includes("right")}
        tone="teal"
        label={rightLabel}
        testId="bridge-spot-right"
        onSelect={() => onAdd("right")}
      />
    </motion.div>
  );
}

function ModeScene({
  mode,
  placed,
  glow,
  tested,
  wiggle,
}: {
  mode: Exclude<StackBuildMode, "bridge">;
  placed: readonly BridgePiece[];
  glow: BridgePiece | null;
  tested: boolean;
  wiggle: boolean;
}) {
  return (
    <div
      data-testid={`${mode}-scene`}
      className={`relative mx-auto mt-4 flex h-40 w-full max-w-xs items-end justify-center gap-2 ${
        wiggle ? "animate-pulse" : ""
      }`}
    >
      {mode === "tower" ? (
        <div className="flex flex-col-reverse items-center gap-1">
          {placed.includes("left") ? (
            <TowerBlock tone="clay" glow={glow === "left"} testId="tower-spot-left" />
          ) : (
            <EmptySpot testId="tower-spot-left" />
          )}
          {placed.includes("right") ? (
            <TowerBlock tone="teal" glow={glow === "right"} testId="tower-spot-right" />
          ) : placed.includes("left") ? (
            <EmptySpot testId="tower-spot-right" />
          ) : null}
          {placed.includes("plank") ? (
            <TowerBlock tone="sun" glow={glow === "plank"} testId="tower-spot-top" />
          ) : placed.includes("right") ? (
            <EmptySpot testId="tower-spot-top" />
          ) : null}
        </div>
      ) : (
        <div className="relative flex h-28 w-44 items-end justify-center">
          {placed.includes("left") ? (
            <CarBody glow={glow === "left"} />
          ) : (
            <EmptySpot testId="car-spot-body" />
          )}
          {placed.includes("right") ? (
            <span className="absolute bottom-0 left-6">
              <CarWheel glow={glow === "right"} />
            </span>
          ) : null}
          {placed.includes("plank") ? (
            <span className="absolute bottom-0 right-6">
              <CarWheel glow={glow === "plank"} />
            </span>
          ) : null}
          {tested ? (
            <span className="pointer-events-none absolute -right-4 bottom-8 text-2xl">
              →
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}

function ModePiece({ mode, piece }: { mode: StackBuildMode; piece: BridgePiece }) {
  if (mode === "bridge") {
    if (piece === "plank") return <PlankPicture className="h-12 w-20" />;
    return <BookPicture tone={piece === "left" ? "clay" : "teal"} />;
  }
  if (mode === "tower") {
    return (
      <TowerBlock tone={piece === "left" ? "clay" : piece === "right" ? "teal" : "sun"} />
    );
  }
  if (piece === "left") return <CarBody />;
  return <CarWheel />;
}

function Bank({
  ready,
  glow,
  tone,
  label,
  testId,
  onSelect,
}: {
  ready: boolean;
  glow: boolean;
  tone: "clay" | "teal";
  label: string;
  testId: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      aria-label={label}
      disabled={ready}
      onClick={onSelect}
      className={`relative z-[1] rounded-xl ${
        glow ? "shadow-[0_0_24px_rgba(114,213,114,0.8)]" : ""
      } ${ready ? "opacity-100" : "opacity-35"}`}
    >
      <BookPicture tone={tone} className="pointer-events-none h-24 w-24" />
      <SuccessBurst active={glow} achievement={`book-${tone}`} type="sparkles" />
    </button>
  );
}

function TowerBlock({
  tone,
  glow = false,
  testId,
}: {
  tone: "clay" | "teal" | "sun";
  glow?: boolean;
  testId?: string;
}) {
  const fill = tone === "clay" ? "#c9844a" : tone === "teal" ? "#3d9b8f" : "#f4c95d";
  return (
    <svg
      viewBox="0 0 80 28"
      className={`h-8 w-24 ${glow ? "drop-shadow-[0_0_12px_rgba(114,213,114,0.9)]" : ""}`}
      data-testid={testId}
      aria-hidden
    >
      <rect
        x="4"
        y="4"
        width="72"
        height="20"
        rx="6"
        fill={fill}
        stroke="#5a3318"
        strokeWidth="3"
      />
    </svg>
  );
}

function CarBody({ glow = false }: { glow?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 48"
      className={`h-16 w-36 ${glow ? "drop-shadow-[0_0_12px_rgba(114,213,114,0.9)]" : ""}`}
      aria-hidden
    >
      <rect x="8" y="18" width="104" height="18" rx="6" fill="#ff786b" />
      <rect x="28" y="6" width="52" height="16" rx="6" fill="#6ec4e0" />
    </svg>
  );
}

function CarWheel({ glow = false }: { glow?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`h-10 w-10 ${glow ? "drop-shadow-[0_0_12px_rgba(114,213,114,0.9)]" : ""}`}
      aria-hidden
    >
      <circle cx="16" cy="16" r="12" fill="#1b2b4b" />
      <circle cx="16" cy="16" r="5" fill="#f4c95d" />
    </svg>
  );
}

function EmptySpot({ testId }: { testId: string }) {
  return (
    <div
      data-testid={testId}
      className="h-8 w-24 rounded-lg border-2 border-dashed border-navy/20"
    />
  );
}
