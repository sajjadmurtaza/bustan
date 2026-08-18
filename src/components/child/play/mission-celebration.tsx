"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Character } from "@/components/characters/character";
import { SpeakerButton } from "@/components/child/play/speaker-button";
import { useNarration } from "@/i18n/use-narration";
import { motion as motionTokens } from "@/shared/design/tokens";

export function MissionCelebration({
  message,
  onDone,
}: {
  message: string;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const { speak } = useNarration();
  const done = useRef(false);

  useEffect(() => {
    const id = window.setTimeout(
      () => {
        if (done.current) return;
        done.current = true;
        onDone();
      },
      reduce ? 80 : 1500,
    );
    return () => window.clearTimeout(id);
  }, [onDone, reduce]);

  return (
    <motion.div
      className="relative z-10 mt-4 flex flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : motionTokens.duration.fast }}
    >
      {!reduce && (
        <motion.div
          className="mb-1 flex justify-center gap-6"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ type: "tween", duration: motionTokens.duration.celebration }}
        >
          <span className="h-3 w-3 rounded-full bg-[#f4c95d]" />
          <span className="h-3 w-3 rounded-full bg-[#8fcd7d]" />
          <span className="h-3 w-3 rounded-full bg-[#6ec4e0]" />
        </motion.div>
      )}
      <div className="flex items-end justify-center gap-2">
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
      <div className="mt-1 flex items-center justify-center gap-3">
        <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-none text-navy">
          {message}
        </p>
        <SpeakerButton onPress={() => speak(message, { replay: true })} />
      </div>
    </motion.div>
  );
}
