import type { ExplorerBand } from "@/domains/child-play/explorer-band";
import type { LifeSkillFamilyId } from "./families";

export const LIFE_CHOICE_PATTERNS = [
  "choose-one",
  "choose-many",
  "sequence",
  "notice-then-choose",
] as const;

export type LifeChoicePattern = (typeof LIFE_CHOICE_PATTERNS)[number];
export type LifeChoiceTone = "ok" | "look" | "redirect";

export type LifeChoiceOption = {
  id: string;
  picture: string;
  correct?: boolean;
  needed?: boolean;
  order?: number;
  tone?: Exclude<LifeChoiceTone, "ok">;
};

export type LifeChoiceStep = {
  promptKey: string;
  options: LifeChoiceOption[];
};

export type LifeChoiceSpec = {
  activityId: string;
  family: LifeSkillFamilyId;
  pattern: LifeChoicePattern;
  scene: string;
  steps: LifeChoiceStep[];
};

export const LIFE_CHOICE_SPECS: Record<string, LifeChoiceSpec> = {
  "deen-clean-space": {
    activityId: "deen-clean-space",
    family: "what-would-you-do",
    pattern: "choose-one",
    scene: "spill",
    steps: [
      {
        promptKey: "spillHelp",
        options: [
          { id: "towel", picture: "🧻", correct: true },
          { id: "teddy", picture: "🧸", tone: "look" },
          { id: "crayon", picture: "🖍", tone: "look" },
        ],
      },
    ],
  },
  "deen-set-table": {
    activityId: "deen-set-table",
    family: "what-do-we-need",
    pattern: "choose-many",
    scene: "table",
    steps: [
      {
        promptKey: "tableNeed",
        options: [
          { id: "plate", picture: "🍽️", needed: true },
          { id: "cup", picture: "🥤", needed: true },
          { id: "napkin", picture: "🧻", needed: true },
          { id: "hammer", picture: "🔨", tone: "look" },
        ],
      },
    ],
  },
  "build-organize-drawer": {
    activityId: "build-organize-drawer",
    family: "what-comes-first",
    pattern: "sequence",
    scene: "leave",
    steps: [
      {
        promptKey: "leaveFirst",
        options: [
          { id: "shoes", picture: "👟", order: 1 },
          { id: "bag", picture: "🎒", order: 2 },
          { id: "door", picture: "🚪", order: 3 },
        ],
      },
    ],
  },
  "create-helper-machine": {
    activityId: "create-helper-machine",
    family: "notice-and-fix",
    pattern: "notice-then-choose",
    scene: "plant",
    steps: [
      {
        promptKey: "lookClosely",
        options: [{ id: "plant", picture: "🌱", correct: true }],
      },
      {
        promptKey: "whatMightHelp",
        options: [
          { id: "water", picture: "💧", correct: true },
          { id: "crayon", picture: "🖍", tone: "look" },
          { id: "teddy", picture: "🧸", tone: "look" },
        ],
      },
    ],
  },
  "deen-kindness-jar": {
    activityId: "deen-kindness-jar",
    family: "social-choices",
    pattern: "choose-one",
    scene: "blocks",
    steps: [
      {
        promptKey: "howFeel",
        options: [
          { id: "sad", picture: "😢", correct: true },
          { id: "glad", picture: "😄", tone: "look" },
          { id: "okay", picture: "😐", tone: "look" },
        ],
      },
      {
        promptKey: "whatCouldWeDo",
        options: [
          { id: "share", picture: "🤝", correct: true },
          { id: "take", picture: "📦", tone: "look" },
          { id: "wait", picture: "🚶", tone: "look" },
        ],
      },
    ],
  },
  "deen-share-snack": {
    activityId: "deen-share-snack",
    family: "food-independence",
    pattern: "choose-many",
    scene: "snack",
    steps: [
      {
        promptKey: "snackNeed",
        options: [
          { id: "apple", picture: "🍎", needed: true },
          { id: "water", picture: "💧", needed: true },
          { id: "sofa", picture: "🛋️", tone: "look" },
        ],
      },
    ],
  },
  "move-family-walk": {
    activityId: "move-family-walk",
    family: "safe-choices",
    pattern: "choose-one",
    scene: "road",
    steps: [
      {
        promptKey: "roadFirst",
        options: [
          { id: "look", picture: "👀", correct: true },
          { id: "run", picture: "🏃", tone: "redirect" },
          { id: "phone", picture: "📱", tone: "redirect" },
        ],
      },
    ],
  },
  "move-ball-goal": {
    activityId: "move-ball-goal",
    family: "what-do-we-need",
    pattern: "choose-many",
    scene: "football",
    steps: [
      {
        promptKey: "sportsNeed",
        options: [
          { id: "ball", picture: "⚽", needed: true },
          { id: "sportsShoes", picture: "👟", needed: true },
          { id: "bottle", picture: "💧", needed: true },
          { id: "sofa", picture: "🛋️", tone: "look" },
        ],
      },
    ],
  },
  "think-pattern-blocks": {
    activityId: "think-pattern-blocks",
    family: "money-choices",
    pattern: "choose-one",
    scene: "shop",
    steps: [
      {
        promptKey: "moneyBoth",
        options: [
          { id: "both", picture: "📗🍎", correct: true },
          { id: "toyAndBook", picture: "🧸📗", tone: "look" },
        ],
      },
    ],
  },
  "create-window-story": {
    activityId: "create-window-story",
    family: "digital-street-smarts",
    pattern: "choose-one",
    scene: "screen",
    steps: [
      {
        promptKey: "addressAsk",
        options: [
          { id: "grownUp", picture: "🧑", correct: true },
          { id: "typeStreet", picture: "⌨️", tone: "redirect" },
          { id: "video", picture: "📷", tone: "redirect" },
        ],
      },
    ],
  },
  "create-tiny-book": {
    activityId: "create-tiny-book",
    family: "ai-literacy",
    pattern: "choose-one",
    scene: "noor",
    steps: [
      {
        promptKey: "noorCheck",
        options: [
          { id: "check", picture: "🔍", correct: true },
          { id: "believe", picture: "✅", tone: "look" },
          { id: "ignore", picture: "🙈", tone: "look" },
        ],
      },
    ],
  },
};

export function lifeChoiceSpec(activityId: string): LifeChoiceSpec | null {
  return LIFE_CHOICE_SPECS[activityId] ?? null;
}

export function visibleOptions(
  step: LifeChoiceStep,
  band: ExplorerBand,
): LifeChoiceOption[] {
  if (band !== "little") return step.options;
  const sequenced = step.options.some((option) => option.order != null);
  if (sequenced) return step.options;
  const keep = step.options.filter((option) => option.correct || option.needed);
  const extra = step.options.find((option) => !option.correct && !option.needed);
  return extra ? [...keep, extra] : keep.length > 0 ? keep : step.options;
}

export function judgeOption(option: LifeChoiceOption): LifeChoiceTone {
  if (option.correct || option.needed) return "ok";
  if (option.order != null) return "ok";
  return option.tone ?? "look";
}

export function isNeededComplete(step: LifeChoiceStep, selected: string[]): boolean {
  const needed = step.options
    .filter((option) => option.needed)
    .map((option) => option.id);
  const extras = step.options
    .filter((option) => !option.needed)
    .map((option) => option.id);
  return (
    needed.every((id) => selected.includes(id)) &&
    extras.every((id) => !selected.includes(id))
  );
}

export function nextSequenceOrder(selected: string[], step: LifeChoiceStep): number {
  return selected.length + 1;
}

export function nextSequenceOption(
  step: LifeChoiceStep,
  selected: string[],
): LifeChoiceOption | null {
  return (
    step.options.find((option) => option.order === nextSequenceOrder(selected, step)) ??
    null
  );
}

export function isSequencePick(
  option: LifeChoiceOption,
  selected: string[],
  step: LifeChoiceStep,
): boolean {
  return option.order === nextSequenceOrder(selected, step);
}
