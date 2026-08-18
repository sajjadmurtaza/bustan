import type { Activity, CategoryId, Completion } from "@/lib/types";

export const CATEGORY_IDS: CategoryId[] = [
  "think",
  "build",
  "nature",
  "move",
  "create",
  "deen",
];

/** Deterministic so children are never rewarded by chance and tests stay reproducible. */
export const COMPLETIONS_PER_GARDEN_LEVEL = 3;
export const WEEK_LOOKBACK_DAYS = 6;
export const MAX_GARDEN_LEVEL = 12;

export const GARDEN_STAGES = [
  "not_explored",
  "just_beginning",
  "growing",
  "practicing",
  "confident",
] as const;

export type GardenStage = (typeof GARDEN_STAGES)[number];

/** Parent-facing words from a visual garden level. Prefer `gardenStageFromCount`. */
export function gardenStage(level: number): GardenStage {
  if (level <= 0) return "not_explored";
  if (level === 1) return "just_beginning";
  if (level <= 3) return "growing";
  if (level <= 6) return "practicing";
  return "confident";
}

/** Parent-facing words from canonical completion counts. One Think mission is explored. */
export function gardenStageFromCount(count: number): GardenStage {
  if (count <= 0) return "not_explored";
  if (count === 1) return "just_beginning";
  if (count <= 3) return "growing";
  if (count <= 6) return "practicing";
  return "confident";
}

export function gardenLevel(approvedCount: number): number {
  const raw = Math.floor(approvedCount / COMPLETIONS_PER_GARDEN_LEVEL);
  return Math.min(MAX_GARDEN_LEVEL, Math.max(0, raw));
}

export function categoryCompletionCounts(
  childId: string,
  completions: Completion[],
  activities: Activity[],
): Record<CategoryId, number> {
  const seen = new Set<string>();
  const counts = Object.fromEntries(CATEGORY_IDS.map((id) => [id, 0])) as Record<
    CategoryId,
    number
  >;
  for (const completion of completions) {
    if (completion.childId !== childId || completion.outcome !== "completed") {
      continue;
    }
    const key = `${completion.childId}:${completion.activityId}:${completion.completedAt}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const activity = activities.find((item) => item.id === completion.activityId);
    if (!activity) continue;
    counts[activity.categoryId] += 1;
  }
  return counts;
}

export function gardenForChild(
  childId: string,
  completions: Completion[],
  activities: Activity[],
): Record<CategoryId, number> {
  const counts = categoryCompletionCounts(childId, completions, activities);
  return Object.fromEntries(
    CATEGORY_IDS.map((id) => [id, gardenLevel(counts[id] ?? 0)]),
  ) as Record<CategoryId, number>;
}

export function weekBalance(
  childId: string,
  completions: Completion[],
  activities: Activity[],
  now: Date,
): Record<CategoryId, number> {
  const start = new Date(now);
  start.setDate(now.getDate() - WEEK_LOOKBACK_DAYS);
  start.setHours(0, 0, 0, 0);
  const counts = Object.fromEntries(CATEGORY_IDS.map((id) => [id, 0])) as Record<
    CategoryId,
    number
  >;
  for (const completion of completions) {
    if (completion.childId !== childId || completion.outcome !== "completed") {
      continue;
    }
    if (new Date(completion.completedAt) < start) continue;
    const activity = activities.find((item) => item.id === completion.activityId);
    if (!activity) continue;
    counts[activity.categoryId] += 1;
  }
  return counts;
}
