"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CharacterId, CharacterState } from "@/lib/types";
import { CHARACTER_META } from "@/lib/types";

const PALETTES: Record<
  CharacterId,
  { skin: string; clothes: string; accent: string; hijab: boolean; hair: string }
> = {
  noor: {
    skin: "#d4a574",
    clothes: "#1f8a6e",
    accent: "#f4c95d",
    hijab: true,
    hair: "#3a2a1a",
  },
  samir: {
    skin: "#8d5a3c",
    clothes: "#e07a3d",
    accent: "#1b2b4b",
    hijab: false,
    hair: "#2b1c12",
  },
  lina: {
    skin: "#c68642",
    clothes: "#3aa07a",
    accent: "#6ec4e0",
    hijab: true,
    hair: "#3a2a1a",
  },
  hana: {
    skin: "#e0b089",
    clothes: "#c45c7a",
    accent: "#f4c95d",
    hijab: true,
    hair: "#5a3a24",
  },
  zayd: {
    skin: "#b07a4a",
    clothes: "#2f6fed",
    accent: "#f4c95d",
    hijab: false,
    hair: "#2b1c12",
  },
  amina: {
    skin: "#c9a07a",
    clothes: "#5b4d8a",
    accent: "#f7f0dd",
    hijab: true,
    hair: "#3a2a1a",
  },
  misk: {
    skin: "#f4c95d",
    clothes: "#e07a3d",
    accent: "#1b2b4b",
    hijab: false,
    hair: "#e07a3d",
  },
};

const STATE_SHIFT: Record<CharacterState, { y: number; rotate: number }> = {
  idle: { y: 0, rotate: 0 },
  wave: { y: -4, rotate: -6 },
  point: { y: -2, rotate: 8 },
  think: { y: 2, rotate: -3 },
  celebrate: { y: -8, rotate: 0 },
  build: { y: 3, rotate: 4 },
  plant: { y: 6, rotate: 0 },
  draw: { y: 4, rotate: -4 },
  move: { y: -3, rotate: 5 },
};

export function Character({
  id,
  state = "idle",
  size = 140,
  onTap,
  label,
}: {
  id: CharacterId;
  state?: CharacterState;
  size?: number;
  onTap?: () => void;
  label?: string;
}) {
  const reduce = useReducedMotion();
  const palette = PALETTES[id];
  const shift = STATE_SHIFT[state];
  const name = CHARACTER_META[id].name;

  if (id === "misk") {
    return (
      <button
        type="button"
        onClick={onTap}
        aria-label={label ?? `${name} the bird`}
        className="inline-flex min-h-12 min-w-12 items-center justify-center"
      >
        <motion.svg
          width={size * 0.55}
          height={size * 0.4}
          viewBox="0 0 80 56"
          animate={reduce ? undefined : { x: [0, 8, 0], y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <ellipse cx="38" cy="32" rx="22" ry="14" fill={palette.skin} />
          <circle cx="54" cy="24" r="10" fill={palette.skin} />
          <circle cx="58" cy="22" r="2" fill="#1b2b4b" />
          <path d="M62 24 L72 26 L62 28 Z" fill={palette.clothes} />
          <path d="M18 30 Q8 18 20 22" fill={palette.hair} />
        </motion.svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={label ?? `${name}, ${CHARACTER_META[id].role}`}
      className="inline-flex min-h-12 min-w-12 flex-col items-center"
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 120 160"
        animate={reduce ? undefined : { y: [0, -3, 0] }}
        transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
        style={{ rotate: shift.rotate, y: shift.y }}
      >
        <ellipse cx="60" cy="150" rx="28" ry="6" fill="#1b2b4b" opacity="0.12" />
        <rect x="38" y="78" width="44" height="50" rx="16" fill={palette.clothes} />
        <circle cx="60" cy="48" r="22" fill={palette.skin} />
        {palette.hijab ? (
          <path
            d="M32 52 C32 22 88 22 88 52 L84 78 C70 70 50 70 36 78 Z"
            fill={palette.accent}
          />
        ) : (
          <path
            d="M38 40 C40 22 80 22 82 42 L78 30 C60 18 44 26 38 40 Z"
            fill={palette.hair}
          />
        )}
        <circle cx="52" cy="50" r="2.4" fill="#1b2b4b" />
        <circle cx="68" cy="50" r="2.4" fill="#1b2b4b" />
        <path d="M54 58 Q60 64 66 58" fill="none" stroke="#1b2b4b" strokeWidth="2" />
        <rect x="24" y="86" width="16" height="28" rx="8" fill={palette.skin} />
        <rect x="80" y="86" width="16" height="28" rx="8" fill={palette.skin} />
        {state === "wave" && (
          <rect x="80" y="62" width="16" height="28" rx="8" fill={palette.skin} />
        )}
        <rect x="42" y="124" width="14" height="24" rx="7" fill="#3d4d6a" />
        <rect x="64" y="124" width="14" height="24" rx="7" fill="#3d4d6a" />
      </motion.svg>
      <span className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold">
        {name}
      </span>
    </button>
  );
}
