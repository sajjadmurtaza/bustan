"use client";

import { motion } from "framer-motion";
import { touchTarget } from "@/shared/design/tokens";

export function MagneticDropZone({
  label,
  size,
  highlighted,
  waiting = false,
  filled,
  glow,
  onActivate,
  huge = false,
}: {
  label: string;
  size: "big" | "mid" | "tiny";
  highlighted: boolean;
  waiting?: boolean;
  filled: boolean;
  glow: boolean;
  onActivate: () => void;
  huge?: boolean;
}) {
  const box = {
    big: huge ? "h-36 w-36 sm:h-40 sm:w-40" : "h-28 w-28 sm:h-32 sm:w-32",
    mid: huge ? "h-28 w-28 sm:h-32 sm:w-32" : "h-24 w-24 sm:h-28 sm:w-28",
    tiny: huge ? "h-24 w-24 sm:h-28 sm:w-28" : "h-20 w-20 sm:h-24 sm:w-24",
  }[size];
  const nest = size === "big" ? 34 : size === "mid" ? 24 : 16;

  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onActivate}
      className={`relative flex items-end justify-center rounded-[1.8rem] border-4 border-dashed ${box} ${
        filled
          ? "border-emerald/50 bg-emerald/10"
          : highlighted
            ? "border-[#2f8a4c] bg-[#fff4c2] shadow-[0_0_0_8px_rgba(255,216,77,0.45)]"
            : waiting
              ? "border-[#f4c95d] bg-[#fff9ed]"
              : "border-[#c9a07a] bg-white/80"
      }`}
      style={{ minHeight: touchTarget.childPrimary, minWidth: touchTarget.childPrimary }}
      animate={
        glow
          ? { boxShadow: "0 0 0 8px rgba(114,213,114,0.35)", scale: 1 }
          : highlighted
            ? { scale: 1.06 }
            : { scale: 1 }
      }
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
    >
      {!filled && (
        <svg viewBox="0 0 80 36" className="mb-2 h-8 w-16 opacity-50" aria-hidden>
          <ellipse
            cx="40"
            cy="20"
            rx={nest}
            ry={nest / 2.4}
            fill="none"
            stroke="#7a4a28"
            strokeWidth="3"
            strokeDasharray="5 4"
          />
        </svg>
      )}
    </motion.button>
  );
}
