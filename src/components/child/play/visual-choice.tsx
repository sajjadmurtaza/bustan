"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";

export type VisualChoiceState = "idle" | "pressed" | "correct" | "incorrect" | "disabled";

export function VisualChoice({
  label,
  illustration,
  state = "idle",
  badge,
  onSelect,
}: {
  label: string;
  illustration: ReactNode;
  state?: VisualChoiceState;
  badge?: string;
  onSelect: () => void;
}) {
  const reduce = useSafeReducedMotion();
  const locked = state === "disabled" || state === "correct";
  return (
    <motion.button
      type="button"
      aria-label={label}
      disabled={locked}
      onClick={onSelect}
      whileTap={reduce || locked ? undefined : { scale: 0.96 }}
      transition={{ type: "tween", duration: 0.4 }}
      animate={
        reduce
          ? undefined
          : state === "correct"
            ? { scale: [1, 1.08, 1] }
            : state === "incorrect"
              ? { x: [0, -6, 6, 0] }
              : state === "pressed"
                ? { scale: 0.96 }
                : undefined
      }
      className={`relative flex min-h-32 flex-col items-center justify-end gap-2 rounded-[1.6rem] bg-[#fff9ed] px-2 py-3 shadow-md ${
        state === "correct"
          ? "ring-4 ring-[#72d572] shadow-[0_0_28px_rgba(114,213,114,0.7)]"
          : ""
      } ${state === "incorrect" ? "ring-2 ring-[#ffa94d]" : ""} ${
        state === "disabled" ? "opacity-50" : ""
      }`}
    >
      {badge ? (
        <span className="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-[#ffd84d] px-3 py-1 text-[length:var(--child-min)] font-extrabold text-navy shadow">
          {badge}
        </span>
      ) : null}
      <span className="flex flex-1 items-center justify-center">{illustration}</span>
      <span className="text-[length:var(--child-min)] font-extrabold">{label}</span>
    </motion.button>
  );
}
