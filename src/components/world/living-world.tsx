"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Character } from "@/components/characters/character";
import type { CategoryId, CharacterState } from "@/lib/types";

export function LivingWorld({
  interactive = false,
  gardenLevel = 0,
  childName,
  compact = false,
}: {
  interactive?: boolean;
  gardenLevel?: number;
  childName?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [noor, setNoor] = useState<CharacterState>("wave");
  const [doorOpen, setDoorOpen] = useState(false);
  const [treeShake, setTreeShake] = useState(false);
  const [miskFly, setMiskFly] = useState(false);
  const [lanternOn, setLanternOn] = useState(gardenLevel > 0);
  const [flower, setFlower] = useState(gardenLevel);

  function go(id: CategoryId) {
    if (!interactive) return;
    router.push(`/child/place/${id}`);
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#9fd4ea] ${
        compact
          ? "min-h-[18rem] rounded-[2rem]"
          : "min-h-[34rem] rounded-[2.4rem] sm:min-h-[42rem]"
      }`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 900 620"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bustanSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ec8e3" />
            <stop offset="55%" stopColor="#d8eef6" />
            <stop offset="100%" stopColor="#f3e6b8" />
          </linearGradient>
        </defs>
        <rect width="900" height="620" fill="url(#bustanSky)" />
        {!reduce && (
          <>
            <motion.g
              animate={{ x: [0, 24, 0] }}
              transition={{ duration: 22, repeat: Infinity }}
            >
              <ellipse cx="140" cy="78" rx="58" ry="22" fill="white" opacity="0.9" />
              <ellipse cx="188" cy="78" rx="36" ry="18" fill="white" opacity="0.9" />
            </motion.g>
            <motion.g
              animate={{ x: [0, -18, 0] }}
              transition={{ duration: 26, repeat: Infinity }}
            >
              <ellipse cx="700" cy="96" rx="50" ry="18" fill="white" opacity="0.75" />
            </motion.g>
          </>
        )}
        <path
          d="M0 250 C160 190 280 270 430 210 C590 150 740 230 900 180 L900 620 L0 620 Z"
          fill="#8fcd7d"
        />
        <path
          d="M0 340 C200 290 360 380 540 320 C700 270 820 350 900 310 L900 620 L0 620 Z"
          fill="#5eae72"
        />
        <path d="M0 500 C180 470 420 530 900 480 L900 620 L0 620 Z" fill="#3d8a5a" />
        <path
          d="M0 530 C240 510 430 545 680 520 C790 510 850 525 900 518"
          fill="none"
          stroke="#6ec4e0"
          strokeWidth="14"
          opacity="0.55"
        />
      </svg>

      <button
        type="button"
        aria-label="Thinking Treehouse"
        onClick={() => {
          setTreeShake(true);
          setTimeout(() => setTreeShake(false), 700);
          go("think");
        }}
        className="absolute left-[4%] top-[16%] min-h-20 w-28 sm:w-36"
      >
        <motion.svg
          viewBox="0 0 120 140"
          animate={treeShake && !reduce ? { rotate: [0, -4, 4, 0] } : undefined}
        >
          <rect x="52" y="70" width="16" height="50" fill="#7a4a28" />
          <ellipse cx="60" cy="58" rx="42" ry="36" fill="#2f8a4c" />
          <ellipse cx="38" cy="70" rx="22" ry="16" fill="#3fa05c" />
          <rect x="44" y="78" width="32" height="22" rx="4" fill="#c9844a" />
          <rect x="54" y="86" width="10" height="12" fill="#6ec4e0" />
        </motion.svg>
        <span className="sr-only">Thinking Treehouse</span>
      </button>

      <button
        type="button"
        aria-label="Deen Garden lanterns"
        onClick={() => {
          setLanternOn((on) => !on);
          go("deen");
        }}
        className="absolute left-[40%] top-[10%] min-h-16 w-24"
      >
        <svg viewBox="0 0 80 90">
          <path d="M20 80 L40 30 L60 80 Z" fill="#3d8a5a" />
          <rect x="36" y="18" width="8" height="16" fill="#c9a227" />
          <circle cx="40" cy="16" r="10" fill={lanternOn ? "#ffe08a" : "#d6c27a"} />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Inventor Workshop"
        onClick={() => {
          setDoorOpen((open) => !open);
          go("build");
        }}
        className="absolute right-[10%] top-[22%] min-h-24 w-32"
      >
        <svg viewBox="0 0 140 120">
          <rect x="18" y="36" width="104" height="70" rx="8" fill="#d98a4a" />
          <polygon points="12,40 70,8 128,40" fill="#8b3d2a" />
          <rect x={doorOpen ? 78 : 58} y="58" width="28" height="42" fill="#5b331d" />
          <rect x="30" y="58" width="20" height="16" fill="#9fd4ea" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Creation Garden"
        onClick={() => {
          setFlower((n) => n + 1);
          go("nature");
        }}
        className="absolute bottom-[28%] left-[8%] min-h-20 w-32"
      >
        <svg viewBox="0 0 140 90">
          <ellipse cx="70" cy="78" rx="60" ry="12" fill="#2f7a46" />
          <circle cx="38" cy="52" r={10 + Math.min(flower, 8)} fill="#e07a3d" />
          <circle cx="70" cy="40" r={8 + Math.min(flower, 6)} fill="#f4c95d" />
          <circle cx="100" cy="56" r={7 + Math.min(flower, 5)} fill="#c45c7a" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Imagination Studio"
        onClick={() => go("create")}
        className="absolute bottom-[30%] left-[38%] min-h-20 w-28"
      >
        <svg viewBox="0 0 120 90">
          <rect x="16" y="28" width="88" height="50" rx="10" fill="#f3d6c4" />
          <rect x="26" y="38" width="28" height="20" fill="#c45c7a" />
          <rect x="62" y="38" width="28" height="20" fill="#6ec4e0" />
          <rect x="50" y="60" width="16" height="18" fill="#8b3d2a" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Adventure Playground"
        onClick={() => go("move")}
        className="absolute bottom-[26%] right-[8%] min-h-20 w-32"
      >
        <svg viewBox="0 0 130 90">
          <rect x="20" y="40" width="10" height="40" fill="#c9844a" />
          <rect x="90" y="40" width="10" height="40" fill="#c9844a" />
          <path
            d="M20 42 C50 10 80 10 100 42"
            fill="none"
            stroke="#e07a3d"
            strokeWidth="6"
          />
          <circle cx="64" cy="70" r="10" fill="#2f6fed" />
        </svg>
      </button>

      <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2">
        <Character
          id="noor"
          state={noor}
          size={compact ? 96 : 130}
          onTap={() => setNoor("wave")}
        />
      </div>
      <div
        className={`absolute ${miskFly ? "right-[30%] top-[18%]" : "right-[8%] top-[8%]"} transition-all duration-700`}
      >
        <Character
          id="misk"
          size={compact ? 70 : 88}
          onTap={() => setMiskFly((v) => !v)}
        />
      </div>
      {childName && (
        <p className="absolute bottom-3 left-3 right-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-[#fffaf0]/90 px-4 py-2 text-sm font-semibold text-navy break-words">
          Assalamu alaikum, {childName}
        </p>
      )}
    </div>
  );
}
