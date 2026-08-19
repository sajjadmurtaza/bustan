import { CATEGORY_META } from "@/lib/types";
import type { Activity, Child, Completion } from "@/lib/types";
import { NoSafeActivityError } from "@/shared/errors/domain-error";
import {
  type FamilyMoment,
  isMomentMission,
  preferMomentActivities,
} from "./family-moment";

export type RecommendReasonItem = {
  id: "likes_category" | "fits_minutes" | "variety" | "safe_age" | "fits_moment";
  values: {
    name?: string;
    category?: Activity["categoryId"];
    minutes?: number;
    age?: number;
    moment?: FamilyMoment;
  };
};

export type RecommendResult = {
  activity: Activity;
  reasons: string[];
  reasonItems: RecommendReasonItem[];
  why: string;
  relaxed: Array<"materials" | "interest" | "location">;
};

function passesHard(activity: Activity, child: Child): boolean {
  if (child.age < activity.ageMin || child.age > activity.ageMax) return false;
  if (!child.parentAvailable) {
    if (activity.safetyLevel === "high") return false;
    if (activity.supervisionRequired === "hands-on") return false;
  }
  if (child.age <= 6 && activity.safetyLevel === "high") {
    if (!(activity.supervisionRequired === "hands-on" && child.parentAvailable)) {
      return false;
    }
  }
  return true;
}

function matchesMaterials(activity: Activity, child: Child): boolean {
  if (child.availableMaterials.length === 0) return true;
  if (activity.materials.length === 0) return true;
  return activity.materials.every((item) =>
    child.availableMaterials.some(
      (have) =>
        have.toLowerCase().includes(item.toLowerCase()) ||
        item.toLowerCase().includes(have.toLowerCase()),
    ),
  );
}

function matchesInterest(activity: Activity, child: Child): boolean {
  if (child.interests.length === 0) return true;
  return child.interests.includes(activity.categoryId);
}

function matchesLocation(activity: Activity, child: Child): boolean {
  if (child.locationPreference === "either") return true;
  return activity.location === "either" || activity.location === child.locationPreference;
}

function lastCategory(child: Child, completions: Completion[], activities: Activity[]) {
  const own = completions
    .filter((c) => c.childId === child.id && c.outcome === "completed")
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  const last = own[0];
  if (!last) return null;
  return activities.find((a) => a.id === last.activityId)?.categoryId ?? null;
}

function pick(
  pool: Activity[],
  child: Child,
  completions: Completion[],
  all: Activity[],
): Activity {
  const recent = lastCategory(child, completions, all);
  const varied = recent
    ? pool.filter((activity) => activity.categoryId !== recent)
    : pool;
  const preferred = (varied.length > 0 ? varied : pool).filter(
    (activity) => activity.durationMinutes <= child.typicalMinutes + 10,
  );
  const finalPool = preferred.length > 0 ? preferred : varied.length > 0 ? varied : pool;
  const doneIds = new Set(
    completions
      .filter((c) => c.childId === child.id && c.outcome === "completed")
      .map((c) => c.activityId),
  );
  const unseen = finalPool.filter((activity) => !doneIds.has(activity.id));
  const chosen = (unseen.length > 0 ? unseen : finalPool)[0];
  if (!chosen) {
    throw new NoSafeActivityError();
  }
  return chosen;
}

function whySentence(child: Child, activity: Activity, reasons: string[]): string {
  const name = child.nickname;
  if (reasons.length === 0) {
    return `Recommended for ${name} because it fits their age and is a safe next step.`;
  }
  return `Recommended because ${reasons.join(", ")}.`;
}

export function recommend(
  child: Child,
  activities: Activity[],
  completions: Completion[],
): RecommendResult {
  const hard = activities.filter((activity) => passesHard(activity, child));
  if (hard.length === 0) {
    throw new NoSafeActivityError();
  }

  const stages: Array<"materials" | "interest" | "location">[] = [
    ["materials", "interest", "location"],
    ["interest", "location"],
    ["location"],
    [],
  ];
  const recent = lastCategory(child, completions, activities);

  for (const useVariety of [true, false]) {
    const base =
      useVariety && recent
        ? hard.filter((activity) => activity.categoryId !== recent)
        : hard;
    if (base.length === 0) continue;

    for (const required of stages) {
      const pool = base.filter((activity) => {
        if (required.includes("materials") && !matchesMaterials(activity, child)) {
          return false;
        }
        if (required.includes("interest") && !matchesInterest(activity, child)) {
          return false;
        }
        if (required.includes("location") && !matchesLocation(activity, child)) {
          return false;
        }
        return true;
      });
      if (pool.length === 0) continue;

      const activity = pick(pool, child, completions, activities);
      const relaxed = (["materials", "interest", "location"] as const).filter(
        (key) => !required.includes(key),
      );
      const reasons: string[] = [];
      const reasonItems: RecommendReasonItem[] = [];
      if (child.interests.includes(activity.categoryId)) {
        reasons.push(
          `${child.nickname} likes ${CATEGORY_META[activity.categoryId].label.toLowerCase()}`,
        );
        reasonItems.push({
          id: "likes_category",
          values: { name: child.nickname, category: activity.categoryId },
        });
      }
      reasons.push(`this fits your ${child.typicalMinutes}-minute setting`);
      reasonItems.push({
        id: "fits_minutes",
        values: { minutes: child.typicalMinutes },
      });
      if (recent && recent !== activity.categoryId) {
        reasons.push(
          `${child.nickname} has not done a ${CATEGORY_META[activity.categoryId].label} activity recently`,
        );
        reasonItems.push({
          id: "variety",
          values: { name: child.nickname, category: activity.categoryId },
        });
      }
      return {
        activity,
        reasons,
        reasonItems,
        why: whySentence(child, activity, reasons),
        relaxed,
      };
    }
  }

  const activity = pick(hard, child, completions, activities);
  return {
    activity,
    reasons: [`this is a safe fit for age ${child.age}`],
    reasonItems: [{ id: "safe_age", values: { age: child.age } }],
    why: whySentence(child, activity, [`this is a safe fit for age ${child.age}`]),
    relaxed: ["materials", "interest", "location"],
  };
}

export function recommendForPlace(
  child: Child,
  activities: Activity[],
  completions: Completion[],
  categoryId: Activity["categoryId"],
  count = 3,
): Activity[] {
  const hard = activities.filter(
    (activity) => activity.categoryId === categoryId && passesHard(activity, child),
  );
  const done = new Set(
    completions
      .filter((c) => c.childId === child.id && c.outcome === "completed")
      .map((c) => c.activityId),
  );
  return [...hard]
    .sort((a, b) => Number(done.has(a.id)) - Number(done.has(b.id)))
    .slice(0, count);
}

function isNoSafeActivity(error: unknown): boolean {
  return error instanceof Error && error.name === "NoSafeActivityError";
}

export function recommendNow(
  child: Child,
  activities: Activity[],
  completions: Completion[],
  filters: {
    minutes: number;
    location: "indoor" | "outdoor" | "either";
    energy: "calm" | "active";
    together: boolean;
    materials: "none" | "household";
    moment?: FamilyMoment;
  },
): RecommendResult | null {
  try {
    const moment = filters.moment ?? "any";
    const calm: Activity["categoryId"][] = ["think", "create", "deen", "nature"];
    const active: Activity["categoryId"][] = ["move", "build"];
    const energyCats = filters.energy === "calm" ? calm : active;
    const soft = activities.filter((activity) => {
      if (!passesHard(activity, child)) return false;
      if (activity.durationMinutes > filters.minutes + 10) return false;
      if (
        filters.location !== "either" &&
        activity.location !== "either" &&
        activity.location !== filters.location
      ) {
        return false;
      }
      if (moment === "any" && !energyCats.includes(activity.categoryId)) return false;
      if (!filters.together && activity.supervisionRequired === "hands-on") return false;
      if (filters.materials === "none" && activity.materials.length > 0) return false;
      return true;
    });
    const hard = activities.filter((activity) => passesHard(activity, child));
    const narrowed = soft.length > 0 ? soft : hard;
    const pool = preferMomentActivities(narrowed, moment);
    const result = recommend(
      {
        ...child,
        typicalMinutes: filters.minutes,
        locationPreference: filters.location,
        parentAvailable: filters.together || child.parentAvailable,
        availableMaterials: filters.materials === "none" ? [] : child.availableMaterials,
      },
      pool.length ? pool : activities,
      completions,
    );
    if (!isMomentMission(result.activity.id, moment)) return result;
    return {
      ...result,
      reasonItems: [{ id: "fits_moment", values: { moment } }, ...result.reasonItems],
    };
  } catch (error) {
    if (isNoSafeActivity(error)) return null;
    throw error;
  }
}

export const FIRST_DAY_ACTIVITY_ID = "nature-grow-bean";

/** First YES is the bean until that mission is saved. After that, never the bean. */
export function firstDayMission(
  catalog: Activity[],
  completions: Completion[],
  childId: string,
): Activity | undefined {
  const done = completions.some(
    (item) =>
      item.childId === childId &&
      item.activityId === FIRST_DAY_ACTIVITY_ID &&
      item.outcome === "completed",
  );
  if (done) return undefined;
  return catalog.find((activity) => activity.id === FIRST_DAY_ACTIVITY_ID);
}

export function recommendBored(
  child: Child,
  activities: Activity[],
  completions: Completion[],
  vibe: "build" | "find" | "move" | "help" | "create" | "explore",
): RecommendResult {
  const map = {
    build: "build",
    find: "think",
    move: "move",
    help: "deen",
    create: "create",
    explore: "nature",
  } as const;
  const categoryId = map[vibe];
  const pool = activities.filter(
    (activity) => activity.categoryId === categoryId && passesHard(activity, child),
  );
  const pickFrom = pool.length > 0 ? pool : activities;
  return recommend(child, pickFrom, completions);
}
