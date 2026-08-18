export const CELEBRATION_INTENSITIES = ["micro", "mission", "real-world"] as const;
export type CelebrationIntensity = (typeof CELEBRATION_INTENSITIES)[number];

export const CELEBRATION_TYPES = [
  "flowers",
  "petals",
  "leaves",
  "sparkles",
  "sprout",
  "lantern",
] as const;
export type CelebrationType = (typeof CELEBRATION_TYPES)[number];

export const CELEBRATION_MESSAGE_KEYS = [
  "youDidIt",
  "greatJob",
  "lookItGrew",
  "youBuiltIt",
  "thatWasKind",
  "yourBridgeHeld",
  "youFoundAMatch",
  "youPutThemInOrder",
  "youFoundACloud",
  "youMadeIt",
  "youDidItForReal",
] as const;
export type CelebrationMessageKey = (typeof CELEBRATION_MESSAGE_KEYS)[number];

export type CelebrationTone =
  "garden" | "think" | "build" | "create" | "move" | "kind" | "calm";

export type CelebrationRequest = {
  intensity: CelebrationIntensity;
  achievement: string;
  category?: "think" | "build" | "nature" | "move" | "create" | "deen" | "grow";
  type?: CelebrationType;
  activityId?: string;
};

export type CelebrationCoverage = "local" | "viewport";

export type ResolvedCelebration = {
  key: string;
  intensity: CelebrationIntensity;
  types: readonly CelebrationType[];
  tone: CelebrationTone;
  messageKey: CelebrationMessageKey;
  particleCount: number;
  durationMs: number;
  calm: boolean;
  coverage: CelebrationCoverage;
};
