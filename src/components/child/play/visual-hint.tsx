"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import type { HintLevel } from "@/domains/child-play/play-machine";
import { motion as motionTokens } from "@/shared/design/tokens";

export function VisualHint({
  level,
  children,
}: {
  level: HintLevel;
  children: React.ReactNode;
}) {
  const reduce = useSafeReducedMotion();
  const nudge = !reduce && level >= 1;

  return (
    <motion.div
      animate={nudge ? { y: [0, -6, 0] } : undefined}
      transition={{
        type: "tween",
        duration: motionTokens.duration.attention,
        repeat: nudge ? 1 : 0,
      }}
    >
      {children}
    </motion.div>
  );
}
