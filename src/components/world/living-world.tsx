"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { Character } from "@/components/characters/character";
import {
  gardenLook,
  growGardenLook,
  miskPerch,
  nextMiskPerch,
  type MiskPerch,
  type WorldMemory,
} from "@/domains/garden/world-memory";
import type { CategoryId, CharacterState } from "@/lib/types";
import { childSurface } from "@/shared/design/tokens";

type Discovery = "cloud" | "river" | "leaf" | "rock" | "flower" | "bird" | null;

const NOOR_SPOT: Record<CategoryId | "home", string> = {
  home: "bottom-[2%] left-1/2 z-[2] -translate-x-1/2",
  think: "bottom-[2%] left-[18%] z-[2]",
  deen: "bottom-[2%] left-[48%] z-[2]",
  build: "bottom-[2%] right-[16%] z-[2]",
  nature: "bottom-[2%] left-[16%] z-[2]",
  create: "bottom-[2%] left-[40%] z-[2]",
  move: "bottom-[2%] right-[14%] z-[2]",
};

/** Two rows, three columns — never stack a label on another place. */
const PLACE_SPOT: Record<CategoryId, { full: string; compact: string }> = {
  think: {
    full: "absolute left-[4%] top-[11%] z-[1] w-[20%] max-w-36",
    compact: "absolute left-[3%] top-[6%] z-[1] w-[22%] max-w-28",
  },
  deen: {
    full: "absolute left-[40%] top-[18%] z-[1] w-[18%] max-w-28",
    compact: "absolute left-[39%] top-[12%] z-[1] w-[20%] max-w-24",
  },
  build: {
    full: "absolute right-[4%] top-[13%] z-[1] w-[20%] max-w-36",
    compact: "absolute right-[3%] top-[8%] z-[1] w-[22%] max-w-28",
  },
  nature: {
    full: "absolute left-[5%] top-[46%] z-[1] w-[22%] max-w-36",
    compact: "absolute left-[4%] top-[56%] z-[1] w-[24%] max-w-28",
  },
  create: {
    full: "absolute left-[30%] top-[44%] z-[1] w-[18%] max-w-32",
    compact: "absolute left-[38%] top-[54%] z-[1] w-[20%] max-w-24",
  },
  move: {
    full: "absolute right-[5%] top-[46%] z-[1] w-[20%] max-w-36",
    compact: "absolute right-[4%] top-[56%] z-[1] w-[22%] max-w-28",
  },
};

const PERCH_CLASS: Record<MiskPerch, string> = {
  treehouse: "left-[12%] top-[16%]",
  garden: "left-[22%] bottom-[10%]",
  workshop: "right-[14%] top-[18%]",
  sky: "right-[20%] top-[5%]",
};

export function LivingWorld({
  interactive = false,
  allowTravel = false,
  dimmed = false,
  gardenLevel = 0,
  childName,
  compact = false,
  memory,
  childId = "guest",
  dayKey = "2026-08-18",
  highlightGarden = false,
}: {
  interactive?: boolean;
  allowTravel?: boolean;
  dimmed?: boolean;
  gardenLevel?: number;
  childName?: string;
  compact?: boolean;
  memory?: WorldMemory;
  childId?: string;
  dayKey?: string;
  highlightGarden?: boolean;
}) {
  const router = useRouter();
  const t = useTranslations("common.world");
  const categories = useTranslations("common.categories");
  const reduce = useSafeReducedMotion();
  const [selected, setSelected] = useState<CategoryId | null>(null);
  const [noor, setNoor] = useState<CharacterState>(highlightGarden ? "point" : "wave");
  const [doorOpen, setDoorOpen] = useState(false);
  const [treeShake, setTreeShake] = useState(false);
  const [windowOpen, setWindowOpen] = useState(false);
  const [lanternOn, setLanternOn] = useState(gardenLevel > 0);
  const [flowerOpen, setFlowerOpen] = useState(false);
  const [ripple, setRipple] = useState(false);
  const [discovery, setDiscovery] = useState<Discovery>(null);
  const [cloudShape, setCloudShape] = useState(0);
  const [perch, setPerch] = useState<MiskPerch>(
    highlightGarden ? "garden" : miskPerch(childId, dayKey),
  );
  const [guide, setGuide] = useState(false);
  const [pokeGrowth, setPokeGrowth] = useState(0);
  const leaveTimer = useRef<number | null>(null);
  const look = growGardenLook(
    gardenLook(memory?.natureLevel ?? 0, Boolean(memory?.beanPlant), gardenLevel),
    pokeGrowth,
  );

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!interactive || reduce) return;
    const id = window.setTimeout(() => {
      setGuide(true);
      setNoor("point");
      setPerch("garden");
    }, 5000);
    return () => window.clearTimeout(id);
  }, [interactive, reduce, discovery]);

  function poke(id: CategoryId, local: () => void) {
    local();
    setGuide(false);
    if (!interactive) return;
    if (!allowTravel) return;
    setSelected(id);
    setNoor("point");
  }

  function enter(id: CategoryId) {
    if (!allowTravel || selected !== id) return;
    const wait = reduce ? 0 : 280;
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      router.push(`/child/place/${id}`);
    }, wait);
  }

  function showDiscovery(kind: Discovery) {
    setDiscovery(kind);
    setGuide(false);
    window.setTimeout(() => setDiscovery(null), reduce ? 200 : 1200);
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#9fd4ea] ${
        compact
          ? "min-h-[22rem] rounded-[2rem]"
          : "min-h-[28rem] rounded-[2.4rem] sm:min-h-[36rem]"
      } ${dimmed ? "opacity-70" : ""}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 900 620"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bustanSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#59c7f2" />
            <stop offset="55%" stopColor="#d8f4ff" />
            <stop offset="100%" stopColor="#fff3c4" />
          </linearGradient>
        </defs>
        <rect width="900" height="620" fill="url(#bustanSky)" />
        <g
          role="presentation"
          style={{ pointerEvents: "auto" }}
          onClick={() => {
            setCloudShape((n) => (n + 1) % 3);
            showDiscovery("cloud");
          }}
        >
          <motion.g
            animate={reduce ? undefined : { x: [0, 24, 0] }}
            transition={{ type: "tween", duration: 22, repeat: Infinity }}
          >
            <ellipse
              cx={140 + cloudShape * 6}
              cy="78"
              rx={58 - cloudShape * 8}
              ry="22"
              fill="white"
              opacity="0.9"
            />
            <ellipse
              cx="188"
              cy={78 + cloudShape}
              rx="36"
              ry="18"
              fill="white"
              opacity="0.9"
            />
          </motion.g>
        </g>
        <path
          d="M0 250 C160 190 280 270 430 210 C590 150 740 230 900 180 L900 620 L0 620 Z"
          fill="#8fcd7d"
        />
        <path
          d="M0 340 C200 290 360 380 540 320 C700 270 820 350 900 310 L900 620 L0 620 Z"
          fill="#5eae72"
        />
        <path d="M0 500 C180 470 420 530 900 480 L900 620 L0 620 Z" fill="#3d8a5a" />
        <ellipse cx="70" cy="430" rx="28" ry="14" fill="#2f8a4c" opacity="0.85" />
        <ellipse cx="120" cy="450" rx="22" ry="10" fill="#247a3d" />
        <ellipse cx="780" cy="410" rx="34" ry="16" fill="#2f8a4c" opacity="0.8" />
        <ellipse cx="830" cy="440" rx="20" ry="10" fill="#1f6b36" />
        <path d="M40 520 Q70 470 80 520" fill="#1f6b36" />
        <path d="M820 530 Q850 480 870 530" fill="#1f6b36" />
        <path
          d="M80 430 C180 470 260 390 360 430 C460 470 560 400 680 430"
          fill="none"
          stroke="#c9a07a"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <ellipse
          cx="250"
          cy="520"
          rx={ripple ? 78 : 64}
          ry={ripple ? 22 : 16}
          fill="#6ec4e0"
          opacity={ripple ? 0.95 : 0.7}
        />
        <ellipse cx="250" cy="520" rx="36" ry="8" fill="#9fd4ea" opacity="0.55" />
      </svg>

      <button
        type="button"
        aria-label={t("river")}
        className="absolute bottom-[12%] left-[20%] z-[4] h-10 w-40"
        onClick={() => {
          setRipple(true);
          window.setTimeout(() => setRipple(false), 700);
          showDiscovery("river");
        }}
      />
      <button
        type="button"
        aria-label={t("rock")}
        className="absolute bottom-[18%] right-[28%] z-[4] min-h-12 min-w-12"
        onClick={() => showDiscovery("rock")}
      >
        <svg viewBox="0 0 40 28" className="h-10 w-12">
          <ellipse cx="20" cy="18" rx="16" ry="8" fill="#7a6a55" />
        </svg>
      </button>
      {discovery === "rock" && (
        <svg
          viewBox="0 0 28 20"
          className="absolute bottom-[26%] right-[30%] h-6 w-8"
          aria-hidden
        >
          <ellipse cx="14" cy="12" rx="10" ry="6" fill="#3d4d6a" />
        </svg>
      )}
      <button
        type="button"
        aria-label={t("leaf")}
        className="absolute left-[28%] top-[28%] z-[4] min-h-12 min-w-12"
        onClick={() => {
          setTreeShake(true);
          window.setTimeout(() => setTreeShake(false), 700);
          showDiscovery("leaf");
        }}
      >
        <svg viewBox="0 0 36 36" className="h-10 w-10">
          <ellipse
            cx="18"
            cy="18"
            rx="12"
            ry="7"
            fill="#2f8a4c"
            transform="rotate(-30 18 18)"
          />
        </svg>
      </button>
      <button
        type="button"
        aria-label={t("flower")}
        className="absolute left-[52%] top-[36%] z-[4] min-h-12 min-w-12"
        onClick={() => {
          setFlowerOpen((open) => !open);
          showDiscovery("flower");
        }}
      >
        <svg viewBox="0 0 40 40" className="h-10 w-10">
          <rect x="18" y="20" width="4" height="16" fill="#2f8a4c" />
          <circle cx="20" cy="16" r={flowerOpen ? 10 : 6} fill="#c45c7a" />
          {flowerOpen && <circle cx="20" cy="16" r="3" fill="#f4c95d" />}
        </svg>
      </button>
      {discovery === "leaf" && (
        <svg
          viewBox="0 0 24 24"
          className="absolute left-[34%] top-[22%] h-6 w-6"
          aria-hidden
        >
          <circle cx="12" cy="12" r="7" fill="#c45c7a" />
        </svg>
      )}
      {discovery === "cloud" && <span className="sr-only">{t("cloud")}</span>}
      {discovery === "river" && <span className="sr-only">{t("river")}</span>}
      {discovery === "flower" && <span className="sr-only">{t("flower")}</span>}
      {discovery === "bird" && <span className="sr-only">{t("bird")}</span>}

      <PlaceMark
        id="think"
        selected={selected}
        allowTravel={allowTravel}
        verb={categories("think.verb")}
        pokeLabel={t("treehouse")}
        goInLabel={t("goIn")}
        className={PLACE_SPOT.think[compact ? "compact" : "full"]}
        onPoke={() =>
          poke("think", () => {
            setTreeShake(true);
            setWindowOpen(true);
            window.setTimeout(() => setTreeShake(false), 700);
          })
        }
        onEnter={() => enter("think")}
      >
        <motion.svg
          viewBox="0 0 120 122"
          className="h-auto w-full"
          animate={treeShake && !reduce ? { rotate: [0, -4, 4, 0] } : undefined}
          transition={{ type: "tween", duration: 0.5 }}
        >
          <rect x="52" y="70" width="16" height="50" fill="#7a4a28" />
          <ellipse cx="60" cy="58" rx="42" ry="36" fill="#2f8a4c" />
          <rect x="44" y="78" width="32" height="22" rx="4" fill="#c9844a" />
          <rect
            x="54"
            y="86"
            width="10"
            height="12"
            fill={windowOpen || selected === "think" ? "#fff4c2" : "#6ec4e0"}
          />
          {memory?.thinkFlag ? (
            <g>
              <path d="M78 52 V78" stroke="#5a3318" strokeWidth="3" />
              <path d="M80 52 H98 L92 60 L98 68 H80 Z" fill="#f4c95d" />
            </g>
          ) : null}
        </motion.svg>
      </PlaceMark>

      <PlaceMark
        id="deen"
        selected={selected}
        allowTravel={allowTravel}
        verb={categories("deen.verb")}
        pokeLabel={t("deenLanterns")}
        goInLabel={t("goIn")}
        className={PLACE_SPOT.deen[compact ? "compact" : "full"]}
        onPoke={() => poke("deen", () => setLanternOn((on) => !on))}
        onEnter={() => enter("deen")}
      >
        <svg viewBox="0 8 80 72" className="h-auto w-full">
          <ellipse cx="40" cy="70" rx="26" ry="7" fill="#2f7a46" />
          <rect x="20" y="40" width="6" height="24" fill="#7a4a28" />
          <rect x="50" y="34" width="6" height="30" fill="#7a4a28" />
          <rect x="14" y="28" width="18" height="16" rx="4" fill="#c9844a" />
          <rect x="44" y="22" width="18" height="16" rx="4" fill="#c9844a" />
          <circle
            cx="23"
            cy="36"
            r="5"
            fill={lanternOn || selected === "deen" ? "#ffe08a" : "#d6c27a"}
            style={{
              filter:
                lanternOn || selected === "deen"
                  ? "drop-shadow(0 0 8px #ffe08a)"
                  : undefined,
            }}
          />
          <circle
            cx="53"
            cy="30"
            r="5"
            fill={lanternOn || selected === "deen" ? "#ffe08a" : "#d6c27a"}
          />
        </svg>
      </PlaceMark>

      <PlaceMark
        id="build"
        selected={selected}
        allowTravel={allowTravel}
        verb={categories("build.verb")}
        pokeLabel={t("workshop")}
        goInLabel={t("goIn")}
        className={PLACE_SPOT.build[compact ? "compact" : "full"]}
        onPoke={() => poke("build", () => setDoorOpen(true))}
        onEnter={() => enter("build")}
      >
        <svg viewBox="0 6 140 102" className="h-auto w-full">
          <rect x="18" y="36" width="104" height="70" rx="8" fill="#d98a4a" />
          <polygon points="12,40 70,8 128,40" fill="#8b3d2a" />
          <rect x="28" y="48" width="18" height="16" fill="#6ec4e0" />
          <rect
            x={doorOpen || selected === "build" ? 78 : 58}
            y="58"
            width="28"
            height="42"
            fill="#5b331d"
          />
          {memory?.workshopGear && (
            <circle
              cx="36"
              cy="56"
              r="10"
              fill="#c9844a"
              stroke="#5b331d"
              strokeWidth="3"
            />
          )}
        </svg>
      </PlaceMark>

      <PlaceMark
        id="nature"
        selected={selected}
        allowTravel={allowTravel}
        verb={categories("nature.verb")}
        pokeLabel={memory?.beanPlant ? t("creationGardenGrew") : t("creationGarden")}
        goInLabel={t("goIn")}
        className={`${PLACE_SPOT.nature[compact ? "compact" : "full"]} ${highlightGarden ? "z-10 scale-110" : ""}`}
        onPoke={() =>
          poke("nature", () => {
            setFlowerOpen(true);
            setPokeGrowth((steps) => steps + 1);
          })
        }
        onEnter={() => enter("nature")}
      >
        <NatureBed look={look} memory={memory} />
      </PlaceMark>

      <PlaceMark
        id="create"
        selected={selected}
        allowTravel={allowTravel}
        verb={categories("create.verb")}
        pokeLabel={t("studio")}
        goInLabel={t("goIn")}
        className={PLACE_SPOT.create[compact ? "compact" : "full"]}
        onPoke={() => poke("create", () => undefined)}
        onEnter={() => enter("create")}
      >
        <svg viewBox="0 22 120 62" className="h-auto w-full">
          <rect x="16" y="28" width="88" height="50" rx="10" fill="#f3d6c4" />
          <rect x="26" y="38" width="28" height="20" fill="#c45c7a" />
          <rect x="62" y="38" width="28" height="20" fill="#6ec4e0" />
          <rect x="40" y="64" width="16" height="14" fill="#7a4a28" />
        </svg>
        {memory?.latestDrawingUrl && (
          <span
            role="img"
            aria-label={t("framedDrawing")}
            className="absolute left-[22%] top-[38%] h-10 w-12 rounded-sm border-4 border-[#c9a07a] bg-white bg-cover bg-center shadow"
            style={{ backgroundImage: `url(${memory.latestDrawingUrl})` }}
          />
        )}
      </PlaceMark>

      <PlaceMark
        id="move"
        selected={selected}
        allowTravel={allowTravel}
        verb={categories("move.verb")}
        pokeLabel={t("playground")}
        goInLabel={t("goIn")}
        className={PLACE_SPOT.move[compact ? "compact" : "full"]}
        onPoke={() => poke("move", () => undefined)}
        onEnter={() => enter("move")}
      >
        <svg viewBox="0 8 130 74" className="h-auto w-full">
          <rect x="20" y="40" width="10" height="40" fill="#c9844a" />
          <rect x="90" y="40" width="10" height="40" fill="#c9844a" />
          <path
            d="M20 42 C50 10 80 10 100 42"
            fill="none"
            stroke="#e07a3d"
            strokeWidth="6"
          />
          <circle cx="64" cy="62" r="8" fill="#2f6fed" />
          {gardenLevel > 0 && (
            <path
              d="M8 70 C40 62 80 74 122 64"
              fill="none"
              stroke="#c9a07a"
              strokeWidth="6"
            />
          )}
        </svg>
      </PlaceMark>

      {memory?.bridge && (
        <svg
          viewBox="0 0 160 40"
          className="absolute bottom-[14%] left-[22%] h-8 w-40"
          aria-hidden
        >
          <path
            d="M8 28 C40 4 120 4 152 28"
            fill="none"
            stroke="#c9844a"
            strokeWidth="8"
          />
        </svg>
      )}
      <button
        type="button"
        aria-label={t("bird")}
        className="absolute left-[36%] top-[8%] z-[5] min-h-12 min-w-12"
        onClick={() => {
          setPerch((current) => nextMiskPerch(current));
          showDiscovery("bird");
        }}
      >
        <svg viewBox="0 0 36 24" className="h-10 w-12">
          <ellipse cx="16" cy="14" rx="10" ry="6" fill="#f4c95d" />
          <circle cx="24" cy="10" r="5" fill="#f4c95d" />
          <path d="M28 10 L34 12 L28 14 Z" fill="#e07a3d" />
        </svg>
      </button>
      <div
        className={`absolute transition-all duration-700 ${NOOR_SPOT[selected ?? "home"]}`}
      >
        <Character
          id="noor"
          state={noor}
          size={compact ? 72 : 110}
          showName={false}
          onTap={() => setNoor((s) => (s === "wave" ? "point" : "wave"))}
        />
      </div>
      <div className={`absolute z-[3] transition-all duration-700 ${PERCH_CLASS[perch]}`}>
        <Character
          id="misk"
          size={compact ? 70 : 88}
          motion={highlightGarden || guide ? "attention" : "still"}
          onTap={() => {
            setPerch((current) => nextMiskPerch(current));
            showDiscovery("bird");
          }}
        />
      </div>
      {childName && <span className="sr-only">{t("greeting", { name: childName })}</span>}
    </div>
  );
}

function NatureBed({
  look,
  memory,
}: {
  look: ReturnType<typeof gardenLook>;
  memory?: WorldMemory;
}) {
  return (
    <svg viewBox="0 14 140 76" className="h-auto w-full">
      <ellipse cx="70" cy="78" rx="60" ry="12" fill="#7a4a28" />
      <ellipse cx="70" cy="74" rx="48" ry="8" fill="#5f3a1d" />
      {look === "empty" && (
        <>
          <ellipse cx="48" cy="72" rx="10" ry="4" fill="#3d2414" />
          <ellipse cx="88" cy="72" rx="10" ry="4" fill="#3d2414" />
        </>
      )}
      {look === "sprout" && (
        <>
          <rect x="66" y="54" width="4" height="18" fill="#2f8a4c" />
          <ellipse cx="68" cy="52" rx="6" ry="4" fill="#3fa05c" />
        </>
      )}
      {look === "young" && (
        <>
          <rect x="64" y="44" width="6" height="28" fill="#2f8a4c" />
          <ellipse cx="67" cy="42" rx="14" ry="8" fill="#3fa05c" />
          <ellipse cx="54" cy="50" rx="8" ry="5" fill="#2f8a4c" />
        </>
      )}
      {look === "bloom" && (
        <>
          <rect x="64" y="40" width="6" height="32" fill="#2f8a4c" />
          <ellipse cx="67" cy="38" rx="16" ry="10" fill="#3fa05c" />
          <circle cx="38" cy="52" r="10" fill="#e07a3d" />
          <circle cx="70" cy="32" r="8" fill="#f4c95d" />
          <circle cx="100" cy="56" r="7" fill="#c45c7a" />
        </>
      )}
      {memory?.beanPlant && (
        <g>
          <rect x="86" y="46" width="4" height="24" fill="#247a3d" />
          <ellipse cx="88" cy="44" rx="11" ry="7" fill="#3fa05c" />
          <ellipse cx="80" cy="50" rx="6" ry="4" fill="#2f8a4c" />
        </g>
      )}
      {memory?.kindnessFlowers && (
        <g>
          <circle cx="18" cy="60" r="6" fill="#c45c7a" />
          <circle cx="122" cy="64" r="5" fill="#6ec4e0" />
        </g>
      )}
    </svg>
  );
}

function PlaceMark({
  id,
  selected,
  allowTravel,
  verb,
  pokeLabel,
  goInLabel,
  className,
  onPoke,
  onEnter,
  children,
}: {
  id: CategoryId;
  selected: CategoryId | null;
  allowTravel: boolean;
  verb: string;
  pokeLabel: string;
  goInLabel: string;
  className: string;
  onPoke: () => void;
  onEnter: () => void;
  children: ReactNode;
}) {
  const active = selected === id;
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <button
        type="button"
        aria-label={pokeLabel}
        onClick={onPoke}
        className="w-full transition-transform duration-75 ease-out active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        {children}
      </button>
      <span className={`pointer-events-none mt-1 ${childSurface.sticker}`}>{verb}</span>
      {allowTravel && active && (
        <button
          type="button"
          aria-label={goInLabel}
          onClick={onEnter}
          className="mt-1 min-h-12 min-w-12 rounded-full bg-[#f4c95d] px-3 text-sm font-extrabold shadow-[0_0_0_4px_rgba(244,201,93,0.55)]"
        >
          {goInLabel}
        </button>
      )}
    </div>
  );
}
