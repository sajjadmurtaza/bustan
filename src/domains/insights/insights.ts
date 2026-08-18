import {
  CATEGORY_META,
  type Activity,
  type CategoryId,
  type Child,
  type Completion,
} from "@/lib/types";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

export type GrowthArea =
  | "thinking"
  | "communication"
  | "practical"
  | "creativity"
  | "curiosity"
  | "physical"
  | "character"
  | "social"
  | "responsibility"
  | "deen"
  | "quran"
  | "independence";

const AREA_FROM_CATEGORY: Record<CategoryId, GrowthArea[]> = {
  think: ["thinking"],
  build: ["practical", "independence"],
  nature: ["curiosity"],
  move: ["physical"],
  create: ["creativity", "communication"],
  deen: ["character", "deen"],
};

export const GROWTH_LABEL: Record<GrowthArea, string> = {
  thinking: "Thinking",
  communication: "Communication",
  practical: "Practical skills",
  creativity: "Creativity",
  curiosity: "Curiosity",
  physical: "Physical development",
  character: "Character",
  social: "Social skills",
  responsibility: "Responsibility",
  deen: "Deen",
  quran: "Qur'an connection",
  independence: "Independence",
};

export function growthMap(
  childId: string,
  completions: Completion[],
  activities: Activity[],
): Record<GrowthArea, number> {
  const counts = Object.fromEntries(
    Object.keys(GROWTH_LABEL).map((key) => [key, 0]),
  ) as Record<GrowthArea, number>;
  for (const completion of completions) {
    if (completion.childId !== childId || completion.outcome !== "completed") continue;
    const activity = activities.find((item) => item.id === completion.activityId);
    if (!activity) continue;
    for (const area of AREA_FROM_CATEGORY[activity.categoryId]) {
      counts[area] += 1;
    }
    if (activity.islamicConnection?.quran) counts.quran += 1;
    if (completion.independence === "independent") counts.independence += 1;
    if (activity.involvement === "family") counts.social += 1;
    if (activity.skills.some((skill) => skill.includes("responsibility"))) {
      counts.responsibility += 1;
    }
  }
  return counts;
}

export function emergingInterests(
  child: Child,
  completions: Completion[],
  activities: Activity[],
): string[] {
  const own = completions.filter(
    (item) => item.childId === child.id && item.outcome === "completed",
  );
  if (own.length < 2) return [];
  const tallies = Object.fromEntries(CATEGORY_IDS.map((id) => [id, 0])) as Record<
    CategoryId,
    number
  >;
  for (const completion of own) {
    const activity = activities.find((item) => item.id === completion.activityId);
    if (activity) tallies[activity.categoryId] += 1;
  }
  const ranked = CATEGORY_IDS.filter((id) => tallies[id] > 0).sort(
    (a, b) => tallies[b] - tallies[a],
  );
  const notes: string[] = [];
  if (ranked[0] && tallies[ranked[0]] >= 2) {
    notes.push(
      `${child.nickname} frequently chooses ${CATEGORY_META[ranked[0]].label.toLowerCase()} missions.`,
    );
  }
  const drawings = own.filter((item) => item.drawingDataUrl).length;
  if (drawings >= 2) {
    notes.push("Drawing reflections appear frequently.");
  }
  const independent = own.filter((item) => item.independence === "independent").length;
  if (independent >= 2) {
    notes.push(`${child.nickname} may be ready for slightly more independent missions.`);
  }
  return notes;
}

export function weeklyStory(
  child: Child,
  completions: Completion[],
  activities: Activity[],
  now: Date,
): string[] {
  const start = new Date(now);
  start.setDate(now.getDate() - 6);
  start.setHours(0, 0, 0, 0);
  const week = completions.filter(
    (item) =>
      item.childId === child.id &&
      item.outcome === "completed" &&
      new Date(item.completedAt) >= start,
  );
  const lines: string[] = [];
  const byCategory = Object.fromEntries(CATEGORY_IDS.map((id) => [id, 0])) as Record<
    CategoryId,
    number
  >;
  for (const completion of week) {
    const activity = activities.find((item) => item.id === completion.activityId);
    if (activity) byCategory[activity.categoryId] += 1;
  }
  if (byCategory.nature)
    lines.push(
      `Explored nature ${byCategory.nature} time${byCategory.nature === 1 ? "" : "s"}.`,
    );
  if (byCategory.build)
    lines.push(
      `Built something ${byCategory.build} time${byCategory.build === 1 ? "" : "s"}.`,
    );
  if (byCategory.move)
    lines.push(
      `Completed ${byCategory.move} movement mission${byCategory.move === 1 ? "" : "s"}.`,
    );
  if (byCategory.deen)
    lines.push(
      `Helped the family or practiced character ${byCategory.deen} time${byCategory.deen === 1 ? "" : "s"}.`,
    );
  if (byCategory.create)
    lines.push(
      `Created something ${byCategory.create} time${byCategory.create === 1 ? "" : "s"}.`,
    );
  if (byCategory.think)
    lines.push(
      `Solved or noticed something ${byCategory.think} time${byCategory.think === 1 ? "" : "s"}.`,
    );
  if (week.some((item) => item.difficultyFeedback === "too_difficult")) {
    lines.push("Practiced patience during a challenging activity.");
  }
  if (lines.length === 0) {
    lines.push("This week is still opening. One small mission is enough.");
  }
  const unused = CATEGORY_IDS.find((id) => byCategory[id] === 0);
  if (unused) {
    lines.push(
      `Next week, you might try one ${CATEGORY_META[unused].label.toLowerCase()} mission.`,
    );
  }
  return lines;
}
