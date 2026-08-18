"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { CurrentTarget, PlayCoach } from "@/components/child/play/current-target";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SpeakerButton } from "@/components/child/play/speaker-button";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { useIdleHint } from "@/components/child/play/use-idle-hint";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";
import { useExplorerProfile } from "@/i18n/use-explorer-profile";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import type { CharacterState } from "@/lib/types";
import { useApp } from "@/components/app-provider";
import {
  STRETCH_STEPS,
  type StretchStep,
} from "@/domains/child-play/stretch-path-progress-types";
import {
  loadStretchProgress,
  saveStretchProgress,
} from "@/domains/child-play/stretch-path-progress";

export { STRETCH_STEPS };

const VOICE: Record<StretchStep, "standTall" | "reachUp" | "step" | "balance" | "rest"> =
  {
    stand: "standTall",
    reach: "reachUp",
    step: "step",
    balance: "balance",
    rest: "rest",
  };

const POSE: Record<StretchStep, CharacterState> = {
  stand: "idle",
  reach: "point",
  step: "move",
  balance: "encourage",
  rest: "happy",
};

export function StretchPathPlay({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  const playCopy = useTranslations("child.play");
  const reduce = useSafeReducedMotion();
  const profile = useExplorerProfile();
  const play = usePlaySound();
  const { speak } = useNarration();
  const { child } = useApp();
  const saved = child ? loadStretchProgress(child.id) : null;
  const restoredComplete = useRef(saved?.complete === true);
  const [index, setIndex] = useState(() => {
    if (!saved) return 0;
    return saved.complete ? STRETCH_STEPS.length : saved.currentStep;
  });
  const [burst, setBurst] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [finished, setFinished] = useState(() => saved?.complete === true);
  const current = STRETCH_STEPS[index];
  const upcoming = STRETCH_STEPS[index + 1];
  const spoken = current ? `${playCopy("tapThis")} ${t(VOICE[current])}` : t("youMadeIt");
  const idle = useIdleHint(Boolean(current) && !celebrating && !finished, profile.idle);
  const hintLevel = idle.level > 0 ? idle.level : 1;
  const quiet = celebrating || finished;

  useEffect(() => {
    if (restoredComplete.current) onDone();
  }, [onDone]);

  useEffect(() => {
    if (!child) return;
    const complete = finished || index >= STRETCH_STEPS.length;
    saveStretchProgress(child.id, {
      demoType: "stretch-path",
      currentStep: complete ? STRETCH_STEPS.length : index,
      complete,
    });
  }, [child, finished, index]);

  useEffect(() => {
    if (!current) return;
    speak(`${playCopy("tapThis")} ${t(VOICE[current])}`);
  }, [current, playCopy, speak, t]);

  function advance(step: StretchStep) {
    if (!current || celebrating) return;
    if (step !== current) {
      speak(playCopy("lookAgain"));
      return;
    }
    play("mission");
    setBurst(true);
    idle.bump();
    window.setTimeout(() => setBurst(false), reduce ? 80 : 500);
    if (index + 1 >= STRETCH_STEPS.length) {
      speak(t("youMadeIt"));
      setIndex(STRETCH_STEPS.length);
      setCelebrating(true);
      return;
    }
    setIndex(index + 1);
  }

  return (
    <div className="relative touch-pan-y overflow-visible rounded-[2rem] bg-white p-4 shadow-[0_16px_40px_rgba(27,43,75,0.1)]">
      {!quiet && <VoiceInstruction text={spoken} />}
      <div className="flex items-center gap-3">
        <Character
          id="zayd"
          state={current ? POSE[current] : "celebrate"}
          size={96}
          showName={false}
        />
        {!quiet && hintLevel >= 2 && (
          <Character id="misk" size={56} motion="attention" showName={false} />
        )}
        {!quiet && (
          <PlayCoach
            prompt={spoken}
            nextLabel={
              upcoming ? playCopy("nextIs", { step: t(VOICE[upcoming]) }) : undefined
            }
            step={index + 1}
            total={STRETCH_STEPS.length}
          />
        )}
        {!quiet && <SpeakerButton onPress={() => speak(spoken, { replay: true })} />}
      </div>

      <div className="relative mx-auto mt-6 max-w-sm">
        <svg viewBox="0 0 320 72" className="h-16 w-full" aria-hidden>
          <path
            d="M16 48 C70 20 120 64 160 40 C200 16 250 56 304 32"
            fill="none"
            stroke="#7a4a28"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {STRETCH_STEPS.map((id, i) => (
            <circle
              key={id}
              cx={24 + i * 68}
              cy={i % 2 === 0 ? 46 : 34}
              r="8"
              fill={i < index ? "#72d572" : i === index ? "#ffd84d" : "#fff9ed"}
              stroke="#5a3318"
              strokeWidth="2"
            />
          ))}
        </svg>
        <motion.div
          className="absolute top-0"
          animate={{ left: `${index * 20}%` }}
          transition={reduce ? { duration: 0 } : { type: "tween", duration: 0.35 }}
        >
          <Character id="misk" size={40} motion="attention" showName={false} />
        </motion.div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {STRETCH_STEPS.map((id, i) => {
          const done = i < index;
          const active = i === index;
          return (
            <CurrentTarget
              key={id}
              active={active}
              tapLabel={playCopy("tap")}
              hintLevel={hintLevel}
            >
              <button
                type="button"
                aria-label={t(VOICE[id])}
                disabled={done}
                onClick={() => advance(id)}
                className={`relative flex h-28 w-24 flex-col items-center justify-end rounded-[1.6rem] px-1 py-2 shadow-md ${
                  done ? "bg-[#eaf6ee] ring-2 ring-emerald" : "bg-[#fff9ed]"
                }`}
              >
                <StretchIcon step={id} />
                <span
                  dir="auto"
                  className="mt-1 text-center text-[length:var(--child-min)] font-extrabold leading-tight"
                >
                  {t(id)}
                </span>
                {active ? (
                  <SuccessBurst
                    active={burst}
                    achievement={`stretch-${id}`}
                    type="leaves"
                  />
                ) : null}
              </button>
            </CurrentTarget>
          );
        })}
      </div>
      {celebrating && !finished && (
        <MissionCelebration
          message={t("youMadeIt")}
          category="move"
          activityId="move-obstacle-path"
          achievement="stretch-path"
          onDone={() => {
            setFinished(true);
            onDone();
          }}
        />
      )}
    </div>
  );
}

function StretchIcon({ step }: { step: StretchStep }) {
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden>
      {step === "stand" ? (
        <>
          <circle cx="40" cy="18" r="8" fill="#c68642" />
          <path
            d="M40 26 V56 M28 38 H52 M32 70 L40 56 L48 70"
            stroke="#1b2b4b"
            strokeWidth="5"
          />
        </>
      ) : null}
      {step === "reach" ? (
        <>
          <circle cx="40" cy="28" r="8" fill="#c68642" />
          <path
            d="M40 36 V58 M28 70 L40 58 L52 70 M40 36 L58 14"
            stroke="#1b2b4b"
            strokeWidth="5"
          />
          <polygon points="62,8 70,18 54,16" fill="#ffd84d" />
        </>
      ) : null}
      {step === "step" ? (
        <>
          <ellipse cx="24" cy="50" rx="10" ry="6" fill="#5a3318" />
          <ellipse cx="44" cy="40" rx="10" ry="6" fill="#7a5a3a" />
          <ellipse cx="62" cy="28" rx="10" ry="6" fill="#5a3318" />
        </>
      ) : null}
      {step === "balance" ? (
        <>
          <rect x="8" y="44" width="64" height="8" rx="4" fill="#c9844a" />
          <circle cx="40" cy="20" r="8" fill="#c68642" />
          <path d="M40 28 V44 M26 34 H54" stroke="#1b2b4b" strokeWidth="5" />
        </>
      ) : null}
      {step === "rest" ? (
        <>
          <ellipse cx="40" cy="52" rx="24" ry="12" fill="#c9ecff" />
          <circle cx="32" cy="36" r="8" fill="#c68642" />
          <path
            d="M32 44 C40 48 52 50 58 44"
            stroke="#1b2b4b"
            strokeWidth="5"
            fill="none"
          />
        </>
      ) : null}
    </svg>
  );
}
