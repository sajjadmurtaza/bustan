export const EXPLORER_BANDS = ["little", "growing"] as const;
export type ExplorerBand = (typeof EXPLORER_BANDS)[number];

export type ExplorerProfile = {
  band: ExplorerBand;
  hintAfterMisses: number;
  idle: { level1Ms: number; level2Ms: number; level3Ms: number };
  primaryTarget: number;
  placeExtraCount: number;
  showBored: boolean;
  showExplore: boolean;
  showSlotWords: boolean;
  progressiveSizeOrder: boolean;
  showSentenceReflection: boolean;
  awayReturnDelayMs: number;
  characterScale: number;
};

const LITTLE: ExplorerProfile = {
  band: "little",
  hintAfterMisses: 1,
  idle: { level1Ms: 3000, level2Ms: 5000, level3Ms: 8000 },
  primaryTarget: 88,
  placeExtraCount: 0,
  showBored: false,
  showExplore: false,
  showSlotWords: false,
  progressiveSizeOrder: true,
  showSentenceReflection: false,
  awayReturnDelayMs: 3500,
  characterScale: 1.15,
};

const GROWING: ExplorerProfile = {
  band: "growing",
  hintAfterMisses: 2,
  idle: { level1Ms: 4000, level2Ms: 7000, level3Ms: 11000 },
  primaryTarget: 64,
  placeExtraCount: 1,
  showBored: true,
  showExplore: true,
  showSlotWords: true,
  progressiveSizeOrder: false,
  showSentenceReflection: false,
  awayReturnDelayMs: 2000,
  characterScale: 1,
};

/** Ages 3–5 share a non-reader UX. Ages 6+ get more independence. */
export function explorerBand(age: number): ExplorerBand {
  if (!Number.isFinite(age)) return "growing";
  return age <= 5 ? "little" : "growing";
}

export function explorerProfile(age: number): ExplorerProfile {
  return explorerBand(age) === "little" ? LITTLE : GROWING;
}
