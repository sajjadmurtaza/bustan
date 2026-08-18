import type { CelebrationIntensity } from "./types";

export const celebrationConfig = {
  micro: {
    particleCount: 3,
    durationMs: 520,
  },
  mission: {
    particleCount: 10,
    durationMs: 1400,
  },
  "real-world": {
    particleCount: 18,
    durationMs: 1800,
  },
} as const satisfies Record<
  CelebrationIntensity,
  { particleCount: number; durationMs: number }
>;

export const WORSHIP_ACTIVITY_IDS = [
  "deen-salah-practice",
  "deen-gratitude-dua",
] as const;

export function isWorshipActivity(activityId: string | undefined): boolean {
  return Boolean(
    activityId && (WORSHIP_ACTIVITY_IDS as readonly string[]).includes(activityId),
  );
}

export function isKindnessActivity(activityId: string | undefined): boolean {
  return activityId === "deen-kindness-jar" || activityId === "deen-share-snack";
}
