"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import {
  SeedPicture,
  SoilPicture,
  SunPicture,
  WaterPicture,
} from "@/components/child/illustrations/need-pictures";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SpeakerButton } from "@/components/child/play/speaker-button";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import {
  VisualChoice,
  type VisualChoiceState,
} from "@/components/child/play/visual-choice";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { useNarration } from "@/i18n/use-narration";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";

type Step = "predict" | "bean" | "soil" | "water" | "sun" | "done";
type Need = "water" | "soil" | "sun";

const YES_KEY = {
  water: "yesWater",
  soil: "yesSoil",
  sun: "yesSun",
} as const;

export function PlantGarden({
  question,
  onDone,
}: {
  question?: string;
  onDone: () => void;
}) {
  const t = useTranslations("child.demo");
  const playCopy = useTranslations("child.play");
  const reduce = useSafeReducedMotion();
  const play = usePlaySound();
  const { speak } = useNarration();
  const [step, setStep] = useState<Step>("predict");
  const [dragging, setDragging] = useState<string | null>(null);
  const [wiggle, setWiggle] = useState(false);
  const [guess, setGuess] = useState<Need | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  function advance(from: Step) {
    const order: Step[] = ["predict", "bean", "soil", "water", "sun", "done"];
    const next = order[order.indexOf(from) + 1];
    if (!next) return;
    setStep(next);
    if (next === "done") {
      play("mission");
      speak(playCopy("youDidIt"));
      setCelebrating(true);
    }
  }

  function drop(kind: Step) {
    if (kind === step) {
      advance(step);
    } else if (dragging) {
      setWiggle(true);
      window.setTimeout(() => setWiggle(false), 400);
    }
    setDragging(null);
  }

  function pick(id: Need) {
    if (guess) return;
    setGuess(id);
    play("mission");
    speak(t(YES_KEY[id]), "character");
  }

  useEffect(() => {
    if (!guess) return;
    const wait = reduce ? 0 : 900;
    const timer = window.setTimeout(() => setStep("bean"), wait);
    return () => window.clearTimeout(timer);
  }, [guess, reduce]);

  const questionVoice = t("predictVoice");
  const questionText = question ?? t("predict");

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-[#d8efe0] touch-none">
      <div className="relative min-h-[22rem] p-4">
        {step === "predict" ? (
          <PredictStep
            questionText={questionText}
            questionVoice={questionVoice}
            guess={guess}
            onPick={pick}
            choiceState={(id) => choiceState(id, guess)}
          />
        ) : (
          <p className="max-w-sm text-lg font-semibold text-navy">{t(step)}</p>
        )}
        {step !== "predict" && <VoiceInstruction text={t(step)} />}
        {step !== "predict" && (
          <motion.div
            className="absolute bottom-8 left-1/2 flex h-36 w-32 -translate-x-1/2 items-end justify-center rounded-b-[2.5rem] bg-[#c9844a]"
            animate={wiggle && !reduce ? { x: [0, -8, 8, 0] } : undefined}
            transition={{ type: "tween", duration: 0.4 }}
            onPointerUp={() => {
              if (dragging === "bean" || dragging === "soil" || dragging === "water") {
                drop(dragging as Step);
              }
            }}
          >
            <div className="mb-2 h-24 w-24 rounded-full bg-[#7a4a28]">
              {step !== "bean" && (
                <div className="mx-auto mt-10 h-6 w-6 rounded-full bg-[#5a3318]" />
              )}
              {(step === "soil" ||
                step === "water" ||
                step === "sun" ||
                step === "done") && (
                <div className="mx-auto -mt-2 h-10 w-20 rounded-t-full bg-[#5f3a1d]" />
              )}
              {(step === "sun" || step === "done") && (
                <motion.div
                  className="mx-auto -mt-8 h-10 w-3 rounded-full bg-[#2f8a4c]"
                  animate={reduce ? undefined : { height: [16, 40] }}
                />
              )}
              {step === "done" && (
                <div className="mx-auto -mt-2 h-6 w-6 rounded-full bg-[#3fa05c]" />
              )}
            </div>
          </motion.div>
        )}
        {step === "sun" && (
          <button
            type="button"
            aria-label={t("bringSun")}
            className="absolute right-6 top-6 min-h-16 min-w-16 rounded-full bg-[#f4c95d] text-3xl shadow"
            onClick={() => drop("sun")}
          >
            <SunPicture className="h-12 w-12" />
          </button>
        )}
        <Tool
          label={t("addBean")}
          visible={step === "bean"}
          x="left-6"
          y="bottom-24"
          onGrab={() => setDragging("bean")}
          onActivate={() => drop("bean")}
        >
          <ellipse cx="18" cy="18" rx="14" ry="10" fill="#6b3b1f" />
        </Tool>
        <Tool
          label={t("addSoil")}
          visible={step === "soil"}
          x="right-6"
          y="bottom-28"
          onGrab={() => setDragging("soil")}
          onActivate={() => drop("soil")}
        >
          <path d="M6 28 Q18 8 30 28 Z" fill="#5f3a1d" />
        </Tool>
        <Tool
          label={t("addWater")}
          visible={step === "water"}
          x="left-8"
          y="top-24"
          onGrab={() => setDragging("water")}
          onActivate={() => drop("water")}
        >
          <motion.g
            animate={reduce ? undefined : { rotate: dragging === "water" ? 20 : 0 }}
          >
            <path d="M8 12 H28 L24 30 H12 Z" fill="#6ec4e0" />
            <rect x="20" y="6" width="10" height="8" fill="#2f6fed" />
          </motion.g>
        </Tool>
      </div>
      {celebrating && (
        <MissionCelebration
          message={playCopy("youDidIt")}
          onDone={() => {
            setCelebrating(false);
            onDone();
          }}
        />
      )}
    </div>
  );
}

function choiceState(id: Need, guess: Need | null): VisualChoiceState {
  if (!guess) return "idle";
  if (guess === id) return "correct";
  return "disabled";
}

function PredictStep({
  questionText,
  questionVoice,
  guess,
  onPick,
  choiceState,
}: {
  questionText: string;
  questionVoice: string;
  guess: Need | null;
  onPick: (id: Need) => void;
  choiceState: (id: Need) => VisualChoiceState;
}) {
  const t = useTranslations("child.demo");
  const { speak } = useNarration();
  return (
    <div className="flex flex-col items-center text-center">
      <VoiceInstruction text={questionVoice} />
      <div className="flex items-end justify-center gap-3">
        <Character id="lina" state={guess ? "celebrate" : "think"} size={88} />
        <NeedScene guess={guess} />
      </div>
      <p className="mt-2 max-w-sm text-[length:var(--child-question)] font-extrabold text-navy">
        {questionText}
      </p>
      <div className="mt-2">
        <SpeakerButton onPress={() => speak(questionVoice, { replay: true })} />
      </div>
      <div className="mt-4 grid w-full grid-cols-3 gap-3">
        <VisualChoice
          label={t("waterChoice")}
          state={choiceState("water")}
          illustration={<WaterPicture />}
          onSelect={() => onPick("water")}
        />
        <VisualChoice
          label={t("soilChoice")}
          state={choiceState("soil")}
          illustration={<SoilPicture />}
          onSelect={() => onPick("soil")}
        />
        <VisualChoice
          label={t("sunChoice")}
          state={choiceState("sun")}
          illustration={<SunPicture />}
          onSelect={() => onPick("sun")}
        />
      </div>
    </div>
  );
}

function NeedScene({ guess }: { guess: Need | null }) {
  const reduce = useSafeReducedMotion();
  return (
    <div className="relative flex h-32 w-36 items-center justify-center">
      <SeedPicture className="h-28 w-28" />
      {guess === "water" || guess === "soil" ? (
        <div className="absolute bottom-5 h-7 w-20 rounded-full bg-[#4a2f1a]/45" />
      ) : null}
      {guess === "water" && (
        <motion.div
          className="absolute -right-1 top-0"
          animate={reduce ? undefined : { y: [0, 12, 4], rotate: [0, 18, 12] }}
          transition={{ type: "tween", duration: 0.7 }}
        >
          <WaterPicture className="h-16 w-16" />
        </motion.div>
      )}
      {guess === "soil" && (
        <motion.div
          className="absolute bottom-0"
          animate={reduce ? undefined : { y: [16, 0], opacity: [0.4, 1] }}
        >
          <SoilPicture className="h-16 w-16" />
        </motion.div>
      )}
      {guess === "sun" && (
        <>
          <motion.div
            className="absolute -top-3 left-1"
            animate={reduce ? undefined : { scale: [0.8, 1.12, 1] }}
            transition={{ type: "tween", duration: 0.45 }}
          >
            <SunPicture className="h-16 w-16" />
          </motion.div>
          <motion.div
            className="absolute bottom-6 left-1/2 h-8 w-2 -translate-x-1/2 rounded-full bg-[#2f8a4c]"
            animate={reduce ? undefined : { height: [0, 28] }}
          />
        </>
      )}
    </div>
  );
}

function Tool({
  label,
  visible,
  x,
  y,
  onGrab,
  onActivate,
  children,
}: {
  label: string;
  visible: boolean;
  x: string;
  y: string;
  onGrab: () => void;
  onActivate: () => void;
  children: React.ReactNode;
}) {
  if (!visible) return null;
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={onGrab}
      onClick={onActivate}
      className={`absolute ${x} ${y} min-h-16 min-w-16 rounded-2xl bg-[#fffaf0] p-2 shadow`}
    >
      <svg viewBox="0 0 36 36" className="h-10 w-10">
        {children}
      </svg>
    </button>
  );
}
