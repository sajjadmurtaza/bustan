"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Character } from "@/components/characters/character";
import { Celebration } from "@/components/child/celebration/celebration";
import { VoiceInstruction } from "@/components/child/play/voice-instruction";
import type { CelebrationRequest } from "@/domains/celebration/types";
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
  const done = useRef(false);
  const onDoneRef = useRef(onDone);
  const [dismissed, setDismissed] = useState(false);
  const runId = useId();
  const burstKey = `${activityId ?? "play"}:${achievement}:${runId}`;

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const id = window.setTimeout(
      () => {
        if (done.current) return;
        done.current = true;
        onDoneRef.current();
        setDismissed(true);
      },
      reduce ? 80 : 1600,
    );
    return () => window.clearTimeout(id);
  }, [reduce]);

  if (dismissed) return null;

  return (
    <div
      data-testid="mission-celebration"
      className="pointer-events-none fixed inset-0 flex flex-col items-center justify-start pt-[12vh] pb-36"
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
        className="relative mx-4 flex w-full max-w-md min-w-0 flex-col items-center rounded-[1.6rem] bg-[#fffaf0] px-5 py-5 shadow-[0_10px_24px_rgba(27,43,75,0.12)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : motionTokens.duration.fast }}
      >
        <div className="relative flex items-end justify-center gap-2">
          <Character id="noor" state="celebrate" size={80} showName={false} />
          {!reduce && (
            <motion.div
              initial={{ x: -24, y: 12, opacity: 0 }}
              animate={{ x: 8, y: -8, opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              <Character id="misk" size={56} motion="attention" showName={false} />
            </motion.div>
          )}
        </div>
        <VoiceInstruction text={message} />
        <p className="relative mt-3 w-full min-w-0 text-center font-[family-name:var(--font-display)] text-[length:var(--child-title)] font-extrabold leading-tight text-balance text-navy">
          {message}
        </p>
      </motion.div>
    </div>
  );
}
