"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/components/app-provider";
import { CelebrationShape } from "@/components/child/celebration/shapes";
import { usePlaySound } from "@/components/child/play/use-play-sound";
import { celebrationReduceMotion } from "@/domains/celebration/motion";
import { resolveCelebration } from "@/domains/celebration/resolve";
import { beginCelebration, finishCelebration } from "@/domains/celebration/session";
import type {
  CelebrationCoverage,
  CelebrationRequest,
  CelebrationType,
} from "@/domains/celebration/types";
import { useNarration } from "@/i18n/use-narration";
import { useSafeReducedMotion } from "@/shared/lib/use-safe-reduced-motion";
import { zIndex } from "@/shared/design/tokens";

export function Celebration({
  intensity,
  achievement,
  type,
  category,
  activityId,
  duration,
  message,
  showMessage = false,
  playSound = true,
  speakOnStart = false,
  onComplete,
}: CelebrationRequest & {
  duration?: number;
  message?: string;
  showMessage?: boolean;
  playSound?: boolean;
  speakOnStart?: boolean;
  onComplete?: () => void;
}) {
  const resolved = useMemo(
    () => resolveCelebration({ intensity, achievement, type, category, activityId }),
    [achievement, activityId, category, intensity, type],
  );
  const osReduce = useSafeReducedMotion();
  const { settings } = useApp();
  const reduce = celebrationReduceMotion(osReduce, settings.accessibility.reducedMotion);
  const play = usePlaySound();
  const { speak } = useNarration();
  const onCompleteRef = useRef(onComplete);
  const durationMs = duration ?? resolved.durationMs;
  const particles = useMemo(
    () =>
      planParticles(resolved.particleCount, resolved.types, resolved.coverage, reduce),
    [reduce, resolved.coverage, resolved.particleCount, resolved.types],
  );

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const start = beginCelebration(resolved.key);
    if (start === "done") return;
    if (start === "start") {
      if (playSound) play(intensity === "real-world" ? "realWorld" : intensity);
      if (speakOnStart && message) speak(message);
    }
    const wait = reduce ? Math.min(80, durationMs) : durationMs;
    const id = window.setTimeout(() => {
      if (!finishCelebration(resolved.key)) return;
      onCompleteRef.current?.();
    }, wait);
    return () => window.clearTimeout(id);
  }, [
    durationMs,
    intensity,
    message,
    play,
    playSound,
    reduce,
    resolved.key,
    speak,
    speakOnStart,
  ]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ zIndex: zIndex.celebration }}
      aria-hidden={!showMessage}
    >
      {reduce ? (
        <div className="absolute inset-x-6 bottom-[12%] flex flex-wrap justify-center gap-4 opacity-80">
          {particles.slice(0, resolved.coverage === "viewport" ? 10 : 6).map((item) => (
            <span
              key={item.id}
              className="inline-flex rounded-full bg-[#fff9ed]/70 p-1 shadow-[0_0_18px_rgba(244,201,93,0.45)]"
            >
              <CelebrationShape
                type={item.type}
                className={resolved.coverage === "viewport" ? "h-10 w-10" : "h-6 w-6"}
              />
            </span>
          ))}
        </div>
      ) : (
        particles.map((item) => (
          <motion.span
            key={item.id}
            className="absolute will-change-transform"
            style={{
              left: item.left,
              top: item.top,
              bottom: item.bottom,
              width: item.size,
              height: item.size,
            }}
            initial={{ opacity: 0, y: item.fromY, rotate: 0, scale: 0.7 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: item.toY,
              x: item.drift,
              rotate: item.rotate,
              scale: 1,
            }}
            transition={{
              type: "tween",
              duration: durationMs / 1000,
              delay: item.delay,
              ease: "easeOut",
            }}
          >
            <CelebrationShape type={item.type} className="h-full w-full" />
          </motion.span>
        ))
      )}
      {showMessage && message ? (
        <p className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center font-[family-name:var(--font-display)] text-3xl font-extrabold text-navy">
          {message}
        </p>
      ) : null}
    </div>
  );
}

type Particle = {
  id: string;
  type: CelebrationType;
  left: string;
  top?: string;
  bottom?: string;
  size: number;
  fromY: number | string;
  toY: number | string;
  drift: number;
  rotate: number;
  delay: number;
};

function planParticles(
  count: number,
  types: readonly CelebrationType[],
  coverage: CelebrationCoverage,
  reduce: boolean,
): Particle[] {
  const n = reduce ? Math.min(count, coverage === "viewport" ? 10 : 6) : count;
  return Array.from({ length: n }, (_, index) => {
    const type = types[index % types.length] ?? "sparkles";
    const local = coverage === "local";
    const fall = !local && index % 3 === 0;
    return {
      id: `${type}-${index}`,
      type,
      left: local ? `${42 + (index % 3) * 8}%` : `${2 + ((index * 11) % 94)}%`,
      top: fall ? `${2 + (index % 5) * 6}%` : undefined,
      bottom: fall
        ? undefined
        : local
          ? `${42 + (index % 2) * 10}%`
          : `${(index % 8) * 10}%`,
      size: local ? 16 : 36 + (index % 5) * 10,
      fromY: fall ? -16 : 16,
      toY: fall
        ? `${36 + (index % 4) * 12}vh`
        : local
          ? -36
          : `-${52 + (index % 5) * 9}vh`,
      drift: (index % 2 === 0 ? 1 : -1) * (14 + (index % 6) * 8),
      rotate: (index % 2 === 0 ? 1 : -1) * (18 + (index % 5) * 10),
      delay: (index % 6) * 0.05,
    };
  });
}
