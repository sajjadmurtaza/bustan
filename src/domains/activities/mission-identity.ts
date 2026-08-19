import { ACTIVITIES } from "@/domains/activities/seed";

/** Shared concept a parent and child should both recognize. */
export const MISSION_IDENTITY: Record<string, { concept: string; tokens: string[] }> = {
  "think-count-spoons": { concept: "spoons", tokens: ["spoon"] },
  "think-memory-tray": { concept: "memory tray", tokens: ["tray", "memory", "remember"] },
  "think-pattern-blocks": { concept: "pattern", tokens: ["pattern"] },
  "think-shadow-shapes": { concept: "shadows", tokens: ["shadow"] },
  "think-footstep-measure": { concept: "footsteps", tokens: ["step", "foot"] },
  "think-sort-laundry": {
    concept: "laundry colors",
    tokens: ["color", "laundry", "sort"],
  },
  "build-cardboard-bridge": { concept: "bridge", tokens: ["bridge"] },
  "build-cup-phone": { concept: "cup phone", tokens: ["phone", "cup"] },
  "build-toy-car": { concept: "car", tokens: ["car"] },
  "build-tape-book": { concept: "torn page", tokens: ["page"] },
  "build-tower-challenge": { concept: "tower", tokens: ["tower", "tall"] },
  "build-organize-drawer": { concept: "drawer", tokens: ["drawer"] },
  "nature-grow-bean": { concept: "bean", tokens: ["bean"] },
  "nature-cloud-watch": { concept: "clouds", tokens: ["cloud"] },
  "nature-leaf-detective": { concept: "leaf", tokens: ["leaf"] },
  "nature-insect-sit": { concept: "insects", tokens: ["insect"] },
  "nature-shadow-sundial": { concept: "sundial", tokens: ["sundial", "shadow"] },
  "nature-rock-collection": { concept: "rocks", tokens: ["rock"] },
  "move-obstacle": {
    concept: "obstacle path",
    tokens: ["jump", "crawl", "path", "obstacle"],
  },
  "move-balance-line": { concept: "balance line", tokens: ["line"] },
  "move-family-walk": { concept: "walk", tokens: ["walk"] },
  "move-tree-stretch": { concept: "tree stretch", tokens: ["stretch", "tree"] },
  "move-ball-goal": { concept: "ball", tokens: ["ball"] },
  "move-sock-river": { concept: "sock river", tokens: ["river"] },
  "create-thankful-drawing": { concept: "thankful drawing", tokens: ["thank", "draw"] },
  "create-tiny-book": { concept: "tiny book", tokens: ["book"] },
  "create-sock-puppet": { concept: "sock puppet", tokens: ["sock", "puppet", "friend"] },
  "create-color-mix": { concept: "color mix", tokens: ["color"] },
  "create-helper-machine": { concept: "helper machine", tokens: ["helper"] },
  "create-window-story": { concept: "window sketch", tokens: ["window", "draw"] },
  "deen-gratitude-dua": { concept: "thank-you dua", tokens: ["thank"] },
  "deen-set-table": { concept: "set the table", tokens: ["table"] },
  "deen-clean-space": { concept: "clean a space", tokens: ["clean"] },
  "deen-kindness-jar": { concept: "kindness jar", tokens: ["jar"] },
  "deen-salah-practice": {
    concept: "salah practice",
    tokens: ["salah", "quietly", "practice"],
  },
  "deen-share-snack": { concept: "share a snack", tokens: ["snack"] },
};

export function identityAlignment(activity: {
  id: string;
  title: string;
  childTitle: string;
}): "good" | "needs_work" {
  const identity = MISSION_IDENTITY[activity.id];
  if (!identity) return "needs_work";
  const haystack = `${activity.title} ${activity.childTitle}`.toLowerCase();
  return identity.tokens.some((token) => haystack.includes(token))
    ? "good"
    : "needs_work";
}

export function catalogIdentity() {
  return ACTIVITIES.map((activity) => ({
    missionId: activity.id,
    parentTitle: activity.title,
    childTitle: activity.childTitle,
    digitalDemoGoal: activity.digitalDemo.prompt,
    realWorldGoal: activity.instructions[0] ?? "",
    sharedConcept: MISSION_IDENTITY[activity.id]?.concept ?? "",
    alignment: identityAlignment(activity),
  }));
}
