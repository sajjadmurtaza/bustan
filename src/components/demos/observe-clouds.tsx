"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Character } from "@/components/characters/character";
import { MissionCelebration } from "@/components/child/play/mission-celebration";
import { SpeakerButton } from "@/components/child/play/speaker-button";
import { SuccessBurst } from "@/components/child/play/success-burst";
import { VisualChoice } from "@/components/child/play/visual-choice";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { useNarration } from "@/i18n/use-narration";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";

const CLOUDS = ["fluffy", "long", "tiny"] as const;
type CloudId = (typeof CLOUDS)[number];

export function ObserveCloudsPlay({ onDone }: { onDone: () => void }) {
  const t = useTranslations("child.demo");
  const reduce = useSafeReducedMotion();
  const play = usePlaySound();
  const { speak } = useNarration();
  const [found, setFound] = useState<CloudId | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const prompt = found ? t("youFoundOne") : t("lookAtTheClouds");

  useEffect(() => {
    speak(t("lookAtTheClouds"));
  }, [speak, t]);

  function pick(id: CloudId) {
    if (found) return;
    setFound(id);
    play("mission");
    speak(t("youFoundOne"));
    window.setTimeout(() => setCelebrating(true), reduce ? 80 : 700);
  }

  return (
    <div className="relative touch-pan-y overflow-visible rounded-[2rem] bg-[#9fd4f0] p-4">
      <CloudSky found={found} />
      <div className="relative z-10">
        <VoiceInstruction text={prompt} />
        <div className="flex items-center gap-3">
          <Character
            id="lina"
            state={found ? "celebrate" : "point"}
            size={96}
            showName={false}
          />
          <p className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-none text-navy">
            {prompt}
          </p>
          <SpeakerButton onPress={() => speak(prompt, { replay: true })} />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {CLOUDS.map((id) => (
            <VisualChoice
              key={id}
              label={t(`${id}Cloud`)}
              state={found === id ? "correct" : found ? "disabled" : "idle"}
              illustration={<CloudIcon id={id} />}
              onSelect={() => pick(id)}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0">
          <SuccessBurst active={Boolean(found)} achievement="cloud" type="sparkles" />
        </div>
      </div>
      {celebrating && (
        <MissionCelebration
          message={t("nowLookOutside")}
          category="nature"
          activityId="nature-cloud-watch"
          achievement="observe-clouds"
          onDone={onDone}
        />
      )}
    </div>
  );
}

function CloudSky({ found }: { found: CloudId | null }) {
  const reduce = useSafeReducedMotion();
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 400 280"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
    >
      <rect width="400" height="280" fill="#7ec8f0" />
      <motion.g
        animate={reduce ? undefined : { x: [0, 18, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <ellipse cx="90" cy="70" rx="36" ry="16" fill="#fff" />
        <ellipse cx="120" cy="70" rx="24" ry="14" fill="#fff" />
      </motion.g>
      <motion.g
        animate={reduce ? undefined : { x: [0, -14, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        <ellipse
          cx="260"
          cy="50"
          rx="50"
          ry="12"
          fill="#fff"
          opacity={found === "long" ? 1 : 0.85}
        />
      </motion.g>
      <ellipse
        cx="330"
        cy="90"
        rx="14"
        ry="8"
        fill="#fff"
        opacity={found === "tiny" ? 1 : 0.7}
      />
      <rect y="210" width="400" height="70" fill="#8ed37a" />
    </svg>
  );
}

function CloudIcon({ id }: { id: CloudId }) {
  return (
    <svg viewBox="0 0 80 48" className="h-12 w-16" aria-hidden>
      {id === "fluffy" ? (
        <>
          <ellipse cx="30" cy="28" rx="18" ry="12" fill="#fff" />
          <ellipse cx="48" cy="26" rx="16" ry="14" fill="#fff" />
        </>
      ) : null}
      {id === "long" ? <ellipse cx="40" cy="26" rx="30" ry="10" fill="#fff" /> : null}
      {id === "tiny" ? <ellipse cx="40" cy="26" rx="10" ry="7" fill="#fff" /> : null}
    </svg>
  );
}
