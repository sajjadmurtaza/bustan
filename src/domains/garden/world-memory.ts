import type { Activity, Completion } from "@/lib/types";
import { gardenForChild } from "@/domains/garden/model/garden";

export type WorldMemory = {
  beanPlant: boolean;
  latestDrawingUrl: string | null;
  bridge: boolean;
  kindnessFlowers: boolean;
  birdVisit: boolean;
  workshopGear: boolean;
  thinkFlag: boolean;
  natureLevel: number;
  createLevel: number;
  gardenSum: number;
};

export function worldMemory(
  childId: string,
  completions: Completion[],
  activities: Activity[],
): WorldMemory {
  const own = completions.filter((item) => item.childId === childId);
  const beanPlant = own.some(
    (item) => item.activityId === "nature-grow-bean" && item.outcome === "completed",
  );
  const withDrawing = [...own].reverse().find((item) => Boolean(item.drawingDataUrl));
  const levels = gardenForChild(childId, completions, activities);
  const done = (id: string) =>
    own.some((item) => item.activityId === id && item.outcome === "completed");
  return {
    beanPlant,
    latestDrawingUrl: withDrawing?.drawingDataUrl ?? null,
    bridge: done("build-cardboard-bridge"),
    kindnessFlowers: done("deen-kindness-jar") || done("deen-share-snack"),
    birdVisit: done("nature-leaf-detective") || done("nature-cloud-watch") || beanPlant,
    workshopGear: own.some((item) => {
      const activity = activities.find((entry) => entry.id === item.activityId);
      return item.outcome === "completed" && activity?.categoryId === "build";
    }),
    thinkFlag: own.some((item) => {
      const activity = activities.find((entry) => entry.id === item.activityId);
      return item.outcome === "completed" && activity?.categoryId === "think";
    }),
    natureLevel: levels.nature,
    createLevel: levels.create,
    gardenSum: Object.values(levels).reduce((sum, level) => sum + level, 0),
  };
}

export const GREETING_KEYS = ["explore", "misk", "changed", "challenge"] as const;
export type GreetingKey = "grew" | (typeof GREETING_KEYS)[number];

function dayIndex(childId: string, dayKey: string): number {
  let hash = 0;
  const key = `${childId}:${dayKey}`;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 997;
  }
  return hash;
}

export function childGreetingKey(
  childId: string,
  dayKey: string,
  grew: boolean,
): GreetingKey {
  if (grew) return "grew";
  return GREETING_KEYS[dayIndex(childId, dayKey) % GREETING_KEYS.length] ?? "explore";
}

/** @deprecated Use childGreetingKey and translate in the UI. */
export function childGreeting(childId: string, dayKey: string, grew: boolean): string {
  const key = childGreetingKey(childId, dayKey, grew);
  const copy: Record<GreetingKey, string> = {
    grew: "Look! Something grew!",
    explore: "Assalamu alaikum! Ready to explore?",
    misk: "Assalamu alaikum! Misk found something!",
    changed: "Welcome back! Something changed in the garden.",
    challenge: "Ready for a new challenge?",
  };
  return copy[key];
}

export const MISK_PERCHES = ["treehouse", "garden", "workshop", "sky"] as const;
export type MiskPerch = (typeof MISK_PERCHES)[number];

export function miskPerch(childId: string, dayKey: string): MiskPerch {
  return MISK_PERCHES[dayIndex(childId, dayKey) % MISK_PERCHES.length] ?? "sky";
}

export function nextMiskPerch(current: MiskPerch): MiskPerch {
  const index = MISK_PERCHES.indexOf(current);
  return MISK_PERCHES[(index + 1) % MISK_PERCHES.length] ?? "sky";
}

export const GARDEN_LOOKS = ["empty", "sprout", "young", "bloom"] as const;
export type GardenLook = (typeof GARDEN_LOOKS)[number];

/** Child-facing grow states. Never rendered as "Level N". */
export function gardenLook(
  natureLevel: number,
  beanPlant: boolean,
  previewLevel = 0,
): GardenLook {
  const grown = Math.max(natureLevel, previewLevel);
  if (beanPlant || grown >= 3) return "bloom";
  if (grown >= 2) return "young";
  if (grown >= 1) return "sprout";
  return "empty";
}

export function nextGardenLook(look: GardenLook): GardenLook {
  if (look === "empty") return "sprout";
  if (look === "sprout") return "young";
  return "bloom";
}

export function growGardenLook(look: GardenLook, steps: number): GardenLook {
  let current = look;
  for (let i = 0; i < Math.max(0, steps); i += 1) {
    current = nextGardenLook(current);
  }
  return current;
}
