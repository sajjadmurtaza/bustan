"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motion as motionTokens } from "@/shared/design/tokens";

export function SuccessBurst({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  if (!active) return null;
  if (reduce) {
    return <span className="sr-only">That belongs there.</span>;
  }
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-[#f4c95d]"
          initial={{ opacity: 0.9, x: 0, y: 0, scale: 0.6 }}
          animate={{
            opacity: 0,
            x: Math.cos((i / 4) * Math.PI * 2) * 28,
            y: Math.sin((i / 4) * Math.PI * 2) * 28,
            scale: 1.2,
          }}
          transition={{ duration: motionTokens.duration.pop }}
        />
      ))}
    </div>
  );
}
