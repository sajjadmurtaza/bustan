export const FAMILY_MOMENTS = ["any", "help", "ready", "outside"] as const;
export type FamilyMoment = (typeof FAMILY_MOMENTS)[number];

/** Existing catalog missions that fit a real-life moment. No new activities. */
export const MOMENT_MISSION_IDS = {
  help: [
    "deen-set-table",
    "deen-clean-space",
    "deen-share-snack",
    "deen-kindness-jar",
    "think-sort-laundry",
    "build-organize-drawer",
    "create-helper-machine",
  ],
  ready: [
    "build-organize-drawer",
    "deen-set-table",
    "deen-clean-space",
    "deen-salah-practice",
    "think-sort-laundry",
    "move-tree-stretch",
  ],
  outside: [
    "move-family-walk",
    "nature-cloud-watch",
    "nature-leaf-detective",
    "nature-insect-sit",
    "nature-rock-collection",
    "move-obstacle",
    "move-ball-goal",
  ],
} as const satisfies Record<Exclude<FamilyMoment, "any">, readonly string[]>;

export function momentMissionIds(moment: FamilyMoment): readonly string[] | null {
  if (moment === "any") return null;
  return MOMENT_MISSION_IDS[moment];
}

export function preferMomentActivities<T extends { id: string }>(
  pool: readonly T[],
  moment: FamilyMoment,
): T[] {
  const ids = momentMissionIds(moment);
  if (!ids) return [...pool];
  const preferred = pool.filter((activity) => ids.includes(activity.id));
  return preferred.length > 0 ? preferred : [...pool];
}

export function isMomentMission(activityId: string, moment: FamilyMoment): boolean {
  const ids = momentMissionIds(moment);
  return ids ? ids.includes(activityId) : false;
}
