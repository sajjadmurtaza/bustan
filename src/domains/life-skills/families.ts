import { ACTIVITIES } from "@/domains/activities/seed";

export const LIFE_SKILL_FAMILIES = [
  "what-would-you-do",
  "what-do-we-need",
  "what-comes-first",
  "help-at-home",
  "get-ready",
  "notice-and-fix",
  "social-choices",
  "safe-choices",
  "money-choices",
  "food-independence",
  "care-missions",
  "outside-missions",
  "digital-street-smarts",
  "ai-literacy",
  "natural-consequences",
  "adaptive-help",
] as const;

export type LifeSkillFamilyId = (typeof LIFE_SKILL_FAMILIES)[number];

export const LIFE_SKILL_CAPABILITIES = [
  "notice",
  "think",
  "choose",
  "prepare",
  "do",
  "reflect",
] as const;

export type LifeSkillCapability = (typeof LIFE_SKILL_CAPABILITIES)[number];

/** Families are mission content, never navigation items. */
export const FAMILY_MISSIONS: Record<LifeSkillFamilyId, readonly string[]> = {
  "what-would-you-do": ["deen-clean-space"],
  "what-do-we-need": ["deen-set-table", "move-ball-goal"],
  "what-comes-first": ["build-organize-drawer"],
  "help-at-home": [
    "deen-set-table",
    "deen-clean-space",
    "deen-share-snack",
    "think-sort-laundry",
    "build-organize-drawer",
  ],
  "get-ready": ["build-organize-drawer", "deen-set-table", "move-tree-stretch"],
  "notice-and-fix": ["create-helper-machine", "nature-grow-bean"],
  "social-choices": ["deen-kindness-jar", "deen-share-snack"],
  "safe-choices": ["move-family-walk"],
  "money-choices": ["think-pattern-blocks"],
  "food-independence": ["deen-share-snack", "think-count-spoons"],
  "care-missions": ["nature-grow-bean", "deen-kindness-jar"],
  "outside-missions": [
    "nature-cloud-watch",
    "nature-leaf-detective",
    "nature-insect-sit",
    "nature-rock-collection",
    "move-family-walk",
  ],
  "digital-street-smarts": ["create-window-story"],
  "ai-literacy": ["create-tiny-book"],
  "natural-consequences": ACTIVITIES.map((activity) => activity.id),
  "adaptive-help": ACTIVITIES.map((activity) => activity.id),
};

export const FAMILY_CAPABILITIES: Record<LifeSkillFamilyId, LifeSkillCapability[]> = {
  "what-would-you-do": ["notice", "think", "choose", "do", "reflect"],
  "what-do-we-need": ["think", "choose", "prepare", "do"],
  "what-comes-first": ["think", "prepare", "do"],
  "help-at-home": ["choose", "do", "reflect"],
  "get-ready": ["prepare", "do"],
  "notice-and-fix": ["notice", "think", "choose", "do"],
  "social-choices": ["notice", "think", "choose", "do"],
  "safe-choices": ["think", "choose", "do"],
  "money-choices": ["think", "choose"],
  "food-independence": ["choose", "prepare", "do"],
  "care-missions": ["notice", "do", "reflect"],
  "outside-missions": ["notice", "do"],
  "digital-street-smarts": ["think", "choose"],
  "ai-literacy": ["think", "choose"],
  "natural-consequences": ["reflect"],
  "adaptive-help": ["choose"],
};

export function familiesForMission(activityId: string): LifeSkillFamilyId[] {
  return LIFE_SKILL_FAMILIES.filter((family) =>
    FAMILY_MISSIONS[family].includes(activityId),
  );
}
