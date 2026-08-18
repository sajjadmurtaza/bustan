"use client";

import { useEffect, useId, useState } from "react";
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
import { SuccessBurst } from "@/components/child/play/success-burst";
import { useIdleHint } from "@/components/child/play/use-idle-hint";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import {
  VisualChoice,
  type VisualChoiceState,
} from "@/components/child/play/visual-choice";
import { VisualHint } from "@/components/child/play/visual-hint";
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
  const [wiggle, setWiggle] = useState(false);
  const [guess, setGuess] = useState<Need | null>(null);
  const [burst, setBurst] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const planting = step !== "predict" && step !== "done" && !celebrating;
  const { level: idleLevel, bump: bumpIdle } = useIdleHint(planting);

  useEffect(() => {
    bumpIdle();
  }, [step, bumpIdle]);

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

  function plant(kind: Step) {
    if (kind !== step) {
      setWiggle(true);
      window.setTimeout(() => setWiggle(false), 400);
      return;
    }
    play("mission");
    setBurst(true);
    window.setTimeout(() => setBurst(false), reduce ? 80 : 700);
    advance(step);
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
  const prompt = t(step);

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-[#9fd4f0]">
      <GardenBackdrop
        lit={step === "sun" || step === "done"}
        wet={step === "sun" || step === "done" || step === "water"}
      />
      <div className="relative z-10 min-h-[26rem] p-4">
        {step === "predict" ? (
          <PredictStep
            questionText={questionText}
            questionVoice={questionVoice}
            guess={guess}
            onPick={pick}
            choiceState={(id) => choiceState(id, guess)}
          />
        ) : null}

        {planting ? (
          <>
            <VoiceInstruction text={prompt} />
            <div className="flex items-center gap-3">
              <Character
                id="lina"
                state={idleLevel >= 1 ? "point" : "think"}
                size={96}
                showName={false}
              />
              <p className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-none text-navy">
                {prompt}
              </p>
              <SpeakerButton onPress={() => speak(prompt, { replay: true })} />
            </div>

            <div className="relative mx-auto mt-2 flex min-h-[14.5rem] max-w-sm items-end justify-center">
              <GardenDecor />
              {step === "bean" ? (
                <VisualHint level={idleLevel}>
                  <button
                    type="button"
                    aria-label={t("addBean")}
                    onClick={() => plant("bean")}
                    className="absolute bottom-16 left-2 z-20"
                  >
                    <SeedPicture className="h-24 w-24 drop-shadow-lg" />
                  </button>
                </VisualHint>
              ) : null}
              {step === "soil" ? (
                <VisualHint level={idleLevel}>
                  <button
                    type="button"
                    aria-label={t("addSoil")}
                    onClick={() => plant("soil")}
                    className="absolute bottom-14 right-1 z-20"
                  >
                    <SoilPicture className="h-24 w-24 drop-shadow-lg" />
                  </button>
                </VisualHint>
              ) : null}
              {step === "water" ? (
                <VisualHint level={idleLevel}>
                  <button
                    type="button"
                    aria-label={t("addWater")}
                    onClick={() => plant("water")}
                    className="absolute bottom-[4.5rem] left-1 z-20"
                  >
                    <WaterPicture className="h-24 w-24 drop-shadow-lg" />
                  </button>
                </VisualHint>
              ) : null}
              {step === "sun" ? (
                <VisualHint level={idleLevel}>
                  <button
                    type="button"
                    aria-label={t("bringSun")}
                    onClick={() => plant("sun")}
                    className="absolute -top-2 right-2 z-20"
                  >
                    <SunPicture className="h-24 w-24 drop-shadow-lg" />
                  </button>
                </VisualHint>
              ) : null}

              <GardenPot
                step={step}
                wiggle={wiggle}
                glow={planting}
                burst={burst}
                label={prompt}
                onReceive={() => plant(step)}
              />
            </div>
          </>
        ) : null}

        {celebrating ? (
          <MissionCelebration
            message={playCopy("youDidIt")}
            category="grow"
            activityId="nature-grow-bean"
            achievement="plant-garden"
            onDone={() => {
              setCelebrating(false);
              onDone();
            }}
          />
        ) : null}
      </div>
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

function GardenPot({
  step,
  wiggle,
  glow,
  burst,
  label,
  onReceive,
}: {
  step: Step;
  wiggle: boolean;
  glow: boolean;
  burst: boolean;
  label: string;
  onReceive: () => void;
}) {
  const reduce = useSafeReducedMotion();
  const planted = step !== "bean";
  const covered = step === "water" || step === "sun" || step === "done";
  const growing = step === "sun" || step === "done";
  const grown = step === "done";

  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onReceive}
      className="relative z-10 mb-1 w-44"
      animate={wiggle && !reduce ? { x: [0, -8, 8, 0] } : undefined}
      transition={{ type: "tween", duration: 0.4 }}
    >
      <svg viewBox="0 0 176 176" className="h-auto w-full" aria-hidden>
        <ellipse cx="88" cy="164" rx="48" ry="8" fill="#2f6a32" opacity="0.35" />
        <path d="M40 78 L52 158 Q88 172 124 158 L136 78 Z" fill="#d4894a" />
        <path d="M48 80 L58 152 Q88 162 118 152 L128 80 Z" fill="#c27538" />
        <path d="M56 108 L62 148 Q88 156 114 148 L120 108 Z" fill="#b46830" />
        <ellipse cx="88" cy="78" rx="52" ry="16" fill="#e8a05a" />
        <ellipse cx="88" cy="74" rx="44" ry="13" fill="#6b3b1f" />
        <ellipse cx="88" cy="72" rx="38" ry="10" fill="#4a2c18" />
        {glow ? (
          <ellipse
            cx="88"
            cy="72"
            rx="34"
            ry="8"
            fill="#ffd84d"
            opacity="0.35"
          />
        ) : null}
        {planted ? (
          <ellipse cx="88" cy="76" rx="10" ry="6" fill="#5a3318" />
        ) : null}
        {covered ? (
          <path d="M54 74 Q88 52 122 74 Q88 86 54 74 Z" fill="#5f3a1d" />
        ) : null}
        {growing ? (
          <path
            d="M88 74 C90 52 86 40 88 28"
            fill="none"
            stroke="#2f8a4c"
            strokeWidth="6"
            strokeLinecap="round"
          />
        ) : null}
        {grown ? (
          <>
            <path d="M88 40 C70 36 64 50 80 52 C84 46 88 44 88 40 Z" fill="#3fa05c" />
            <path d="M88 36 C106 30 114 46 96 50 C92 42 88 40 88 36 Z" fill="#4fb86a" />
          </>
        ) : null}
      </svg>
      <div className="pointer-events-none absolute inset-0">
        <SuccessBurst active={burst} achievement={`plant-${step}`} type="sprout" />
      </div>
    </motion.button>
  );
}
