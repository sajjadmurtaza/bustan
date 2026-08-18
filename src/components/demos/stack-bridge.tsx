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
import { SpeakerButton } from "@/components/child/play/speaker-button";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { VisualChoice } from "@/components/child/play/visual-choice";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import {
  type BridgePiece,
  bridgePhase,
  canPlaceBridgePiece,
  nextBridgePiece,
} from "@/domains/child-play/stack-bridge";

const PIECE_VOICE = {
  left: "leftBook",
  right: "rightBook",
  plank: "plank",
} as const;

export function StackBridgePlay({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  const playCopy = useTranslations("child.play");
  const celebration = useTranslations("child.celebration");
  const reduce = useSafeReducedMotion();
  const play = usePlaySound();
  const { speak } = useNarration();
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
      ? t("bridgeHeld")
      : phase === "test"
        ? t("testCoin")
        : t("bridgeVoice");

  useEffect(() => {
    speak(prompt);
  }, [prompt, speak]);

  useEffect(() => {
    if (phase !== "build" || !next) return;
    const id = window.setTimeout(() => setIdle(true), reduce ? 200 : 4200);
    return () => window.clearTimeout(id);
  }, [phase, next, placed, reduce]);

  function add(piece: BridgePiece) {
    if (!canPlaceBridgePiece(placed, piece)) {
      setWiggle(true);
      window.setTimeout(() => setWiggle(false), 360);
      return;
    }
    setPlaced((current) => [...current, piece]);
    setGlow(piece);
    setIdle(false);
    play("mission");
    speak(t(PIECE_VOICE[piece]));
    window.setTimeout(() => setGlow(null), reduce ? 80 : 700);
  }

  function testBridge() {
    if (phase !== "test") return;
    setTested(true);
    play("mission");
    speak(t("bridgeHeld"));
  }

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
            <p className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-none text-navy">
              {prompt}
            </p>
            <SpeakerButton onPress={() => speak(prompt, { replay: true })} />
          </div>
        </>
      )}

      <motion.div
        className="relative mx-auto mt-4 flex h-40 w-full max-w-sm items-end justify-between px-4"
        animate={wiggle && !reduce ? { x: [0, -6, 6, 0] } : undefined}
        transition={{ type: "tween", duration: 0.35 }}
      >
        <div className="absolute bottom-8 left-[18%] right-[18%] h-3 rounded-full bg-[#6ec4e0]/70" />
        <Bank glow={glow === "left"} ready={placed.includes("left")} tone="clay" />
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
        <Bank glow={glow === "right"} ready={placed.includes("right")} tone="teal" />
      </motion.div>

      {phase === "build" && (
        <div className="mt-4 grid grid-cols-3 gap-3">
          {(
            [
              ["left", t("leftBook"), <BookPicture key="l" tone="clay" />],
              ["right", t("rightBook"), <BookPicture key="r" tone="teal" />],
              ["plank", t("plank"), <PlankPicture key="p" className="h-12 w-20" />],
            ] as const
          ).map(([piece, label, illustration]) => (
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
                onSelect={() => add(piece)}
              />
            </CurrentTarget>
          ))}
        </div>
      )}

      {phase === "test" && (
        <div className="mt-4 flex justify-center">
          <VisualChoice
            label={t("testCoin")}
            illustration={<CoinPicture />}
            onSelect={testBridge}
          />
        </div>
      )}

      {phase === "held" && !celebrated && (
        <MissionCelebration
          message={celebration("yourBridgeHeld")}
          category="build"
          activityId="build-cardboard-bridge"
          achievement="stack-bridge"
          onDone={() => {
            setCelebrated(true);
            onDone();
          }}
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

function Bank({
  ready,
  glow,
  tone,
}: {
  ready: boolean;
  glow: boolean;
  tone: "clay" | "teal";
}) {
  return (
    <div
      className={`relative z-[1] rounded-xl ${
        glow ? "shadow-[0_0_24px_rgba(114,213,114,0.8)]" : ""
      } ${ready ? "opacity-100" : "opacity-35"}`}
    >
      <BookPicture tone={tone} className="h-24 w-24" />
      <SuccessBurst active={glow} achievement={`book-${tone}`} type="sparkles" />
    </div>
  );
}
