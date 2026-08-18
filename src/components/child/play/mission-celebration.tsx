"use client";

import { useEffect, useId, useRef } from "react";
import { motion } from "framer-motion";
import { Character } from "@/components/characters/character";
import { Celebration } from "@/components/child/celebration/celebration";
import { SpeakerButton } from "@/components/child/play/speaker-button";
import type { CelebrationRequest } from "@/domains/celebration/types";
import { useNarration } from "@/i18n/use-narration";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { motion as motionTokens, zIndex } from "@/shared/design/tokens";

export function MissionCelebration({
  message,
  onDone,
  achievement = "digital-mission",
  category,
  activityId,
}: {
  message: string;
  onDone: () => void;
  achievement?: string;
  category?: CelebrationRequest["category"];
  activityId?: string;
}) {
  const reduce = useSafeReducedMotion();
  const { speak } = useNarration();
  const done = useRef(false);
  const runId = useId();
  const burstKey = `${activityId ?? "play"}:${achievement}:${runId}`;

  useEffect(() => {
    const id = window.setTimeout(
      () => {
        if (done.current) return;
        done.current = true;
        onDone();
      },
      reduce ? 80 : 1600,
    );
    return () => window.clearTimeout(id);
  }, [onDone, reduce]);

  return (
    <div
      data-testid="mission-celebration"
      className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center"
      style={{ zIndex: zIndex.celebration }}
    >
      <Celebration
        intensity="mission"
        achievement={burstKey}
        category={category}
        activityId={activityId}
        playSound={false}
      />
      <motion.div
        className="relative flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : motionTokens.duration.fast }}
      >
        <div className="relative flex items-end justify-center gap-2">
          <Character id="noor" state="celebrate" size={96} showName={false} />
          {!reduce && (
            <motion.div
              initial={{ x: -24, y: 12, opacity: 0 }}
              animate={{ x: 8, y: -8, opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              <Character id="misk" size={64} motion="attention" showName={false} />
            </motion.div>
          )}
        </div>
        <div className="relative mt-1 flex items-center justify-center gap-3 pointer-events-auto">
          <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-none text-navy">
            {message}
          </p>
          <SpeakerButton onPress={() => speak(message, { replay: true })} />
        </div>
      </motion.div>
    </div>
  );
}
