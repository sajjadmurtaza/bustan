"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { CharacterId, CharacterState } from "@/lib/types";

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
  encourage: { y: -3, rotate: -4 },
  happy: { y: -6, rotate: 0 },
  celebrate: { y: -8, rotate: 0 },
  build: { y: 3, rotate: 4 },
  plant: { y: 6, rotate: 0 },
  draw: { y: 4, rotate: -4 },
  move: { y: -3, rotate: 5 },
};

function CharacterFrame({
  decorative,
  onTap,
  label,
  className,
  children,
}: {
  decorative: boolean;
  onTap?: () => void;
  label: string;
  className: string;
  children: ReactNode;
}) {
  if (decorative) {
    return (
      <span aria-hidden="true" className={className}>
        {children}
      </span>
    );
  }
  if (!onTap) {
    return (
      <span role="img" aria-label={label} className={className}>
        {children}
      </span>
    );
  }
  return (
    <button type="button" onClick={onTap} aria-label={label} className={className}>
      {children}
    </button>
  );
}

export function Character({
  id,
  state = "idle",
  size = 140,
  onTap,
  label,
  showName = true,
  motion: motionKind = "still",
  decorative = false,
}: {
  id: CharacterId;
  state?: CharacterState;
  size?: number;
  onTap?: () => void;
  label?: string;
  showName?: boolean;
  motion?: "still" | "ambient" | "attention";
  decorative?: boolean;
}) {
  const reduce = useSafeReducedMotion();
  const t = useTranslations("common.characters");
  const palette = PALETTES[id];
  const shift = STATE_SHIFT[state];
  const name = t(`${id}.name`);
  const role = t(`${id}.role`);
  const smiling = state === "happy" || state === "celebrate" || state === "encourage";

  if (id === "misk") {
    return (
      <CharacterFrame
        decorative={decorative}
        onTap={onTap}
        label={label ?? role}
        className="inline-flex min-h-12 min-w-12 items-end justify-center"
      >
        <motion.svg
          width={size * 0.62}
          height={size * 0.48}
          viewBox="0 0 92 54"
          animate={
            reduce || motionKind === "still"
              ? undefined
              : motionKind === "attention"
                ? { x: [0, 10, 0], y: [0, -2, 0] }
                : { x: [0, 8, 0], y: [0, -1, 0] }
          }
          transition={{
            type: "tween",
            repeat: motionKind === "attention" ? 2 : Infinity,
            duration: motionKind === "attention" ? 0.7 : 4,
            ease: "easeInOut",
          }}
        >
          <ellipse cx="40" cy="51" rx="20" ry="4" fill="#1b2b4b" opacity="0.32" />
          <ellipse cx="40" cy="36" rx="24" ry="15" fill={palette.skin} />
          <path d="M18 34 Q4 18 22 26 Z" fill={palette.hair} />
          <path d="M20 40 Q8 52 26 44 Z" fill={palette.hair} />
          <circle cx="58" cy="26" r="12" fill={palette.skin} />
          <path d="M50 16 Q58 6 66 16" fill={palette.clothes} />
          <circle cx="63" cy="24" r="3.2" fill="#1b2b4b" />
          <circle cx="64" cy="23" r="1" fill="white" />
          <path d="M68 26 L82 28 L68 32 Z" fill={palette.clothes} />
          <path
            d="M16 38 Q6 30 18 32"
            fill="none"
            stroke={palette.accent}
            strokeWidth="2"
          />
        </motion.svg>
      </CharacterFrame>
    );
  }

  return (
    <CharacterFrame
      decorative={decorative}
      onTap={onTap}
      label={label ?? `${name}, ${role}`}
      className="inline-flex min-h-12 min-w-12 flex-col items-center"
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 120 160"
        animate={reduce || motionKind !== "ambient" ? undefined : { y: [0, -3, 0] }}
        transition={{ type: "tween", repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
        style={{ rotate: shift.rotate, y: shift.y }}
      >
        <ellipse cx="60" cy="150" rx="28" ry="6" fill="#1b2b4b" opacity="0.12" />
        {id === "samir" ? (
          <>
            <rect x="34" y="76" width="52" height="52" rx="16" fill="#f4c95d" />
            <rect x="38" y="82" width="44" height="40" rx="12" fill={palette.clothes} />
          </>
        ) : (
          <rect x="36" y="76" width="48" height="52" rx="18" fill={palette.clothes} />
        )}
        <circle cx="60" cy="46" r="23" fill={palette.skin} />
        {palette.hijab ? (
          <>
            <path
              d="M28 52 C28 14 92 14 92 52 L86 84 C70 70 50 70 34 84 Z"
              fill={palette.accent}
            />
            <path
              d="M34 78 Q60 66 86 78"
              fill="none"
              stroke="#1b2b4b"
              strokeWidth="1.4"
              opacity="0.2"
            />
            {id === "noor" && <circle cx="86" cy="54" r="4" fill="#e07a3d" />}
            {id === "lina" && (
              <ellipse
                cx="88"
                cy="50"
                rx="8"
                ry="5"
                fill="#2f8a4c"
                transform="rotate(-24 88 50)"
              />
            )}
          </>
        ) : (
          <path
            d="M34 40 C36 12 84 10 88 42 L80 26 C60 10 40 20 34 40 Z"
            fill={palette.hair}
          />
        )}
        <ellipse cx="51" cy="48" rx="3.4" ry="4" fill="#1b2b4b" />
        <ellipse
          cx="69"
          cy={state === "think" ? 46 : 48}
          rx="3.4"
          ry="4"
          fill="#1b2b4b"
        />
        <circle cx="52" cy="47" r="0.9" fill="white" />
        <circle cx="70" cy={state === "think" ? 45 : 47} r="0.9" fill="white" />
        <path
          d={smiling ? "M51 58 Q60 70 69 58" : "M54 58 Q60 64 66 58"}
          fill="none"
          stroke="#1b2b4b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect x="18" y="86" width="16" height="30" rx="8" fill={palette.skin} />
        <rect
          x={state === "point" ? 90 : 84}
          y={state === "wave" || state === "encourage" ? 58 : 86}
          width="16"
          height="30"
          rx="8"
          fill={palette.skin}
        />
        {id === "samir" && (
          <g transform={state === "build" ? "translate(88 108)" : "translate(88 116)"}>
            <rect x="-3" y="-14" width="5" height="18" fill="#7a4a28" />
            <rect x="-10" y="-18" width="20" height="7" rx="2" fill="#5b331d" />
          </g>
        )}
        {id === "lina" && (
          <g transform="translate(16 108)">
            <rect x="0" y="2" width="16" height="12" rx="3" fill="#6ec4e0" />
            <rect x="12" y="-4" width="6" height="10" fill="#2f6fed" />
            <circle cx="6" cy="16" r="2" fill="#59c7f2" />
          </g>
        )}
        {id === "zayd" && <circle cx="60" cy="102" r="5" fill={palette.accent} />}
        <rect x="42" y="124" width="14" height="24" rx="7" fill="#3d4d6a" />
        <rect x="64" y="124" width="14" height="24" rx="7" fill="#3d4d6a" />
      </motion.svg>
      {showName ? (
        <span className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold">
          {name}
        </span>
      ) : null}
    </CharacterFrame>
  );
}
