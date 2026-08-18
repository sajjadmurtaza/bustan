export const PLANT_TOOLS = ["soil", "bean", "water"] as const;
export type PlantTool = (typeof PLANT_TOOLS)[number];

export const BEAN_STEPS = [
  "tap-soil",
  "put-soil-in-pot",
  "celebrate-soil",
  "tap-bean",
  "put-bean-in-pot",
  "celebrate-bean",
  "tap-water",
  "put-water-in-pot",
  "celebrate-water",
  "complete",
] as const;
export type BeanStep = (typeof BEAN_STEPS)[number];

export type BeanActionCopy =
  | "tapTheSoil"
  | "tapTheBean"
  | "tapTheWater"
  | "putInThePot"
  | "yesSoil"
  | "yesBean"
  | "yesWater";
export type BeanMissCopy = "notYetSoil" | "notYetBean" | "notYetWater" | "tryThePot";
export type BeanHighlight = PlantTool | "pot" | null;
export type BeanMark = "done" | "now" | "later";
export type PlayFeedback =
  | { type: "none" }
  | { type: "hint"; key: BeanMissCopy }
  | { type: "success"; key: Extract<BeanActionCopy, "yesSoil" | "yesBean" | "yesWater"> }
  | { type: "complete" };
export const CELEBRATE_STEPS = [
  "celebrate-soil",
  "celebrate-bean",
  "celebrate-water",
] as const;

export type BeanPlay = {
  step: BeanStep;
  expected: PlantTool | null;
  held: PlantTool | null;
  placed: readonly PlantTool[];
  instruction: BeanActionCopy | null;
  miss: BeanMissCopy | null;
};

export type BeanEvent =
  | { type: "press"; tool: PlantTool }
  | { type: "place" }
  | { type: "missDrop" }
  | { type: "clearMiss" }
  | { type: "celebrateDone" };

export const INITIAL_BEAN: BeanPlay = {
  step: "tap-soil",
  expected: "soil",
  held: null,
  placed: [],
  instruction: "tapTheSoil",
  miss: null,
};

export function nextPlantTool(done: readonly PlantTool[]): PlantTool | null {
  return PLANT_TOOLS.find((tool) => !done.includes(tool)) ?? null;
}

export function isCorrectPlantTool(tool: PlantTool, done: readonly PlantTool[]): boolean {
  return nextPlantTool(done) === tool;
}

export function placePlantTool(done: readonly PlantTool[], tool: PlantTool): PlantTool[] {
  if (done.includes(tool) || !isCorrectPlantTool(tool, done)) return [...done];
  return [...done, tool];
}

export function isPlantComplete(done: readonly PlantTool[]): boolean {
  return PLANT_TOOLS.every((tool) => done.includes(tool));
}

export function isCelebrateStep(step: BeanStep): boolean {
  return (CELEBRATE_STEPS as readonly string[]).includes(step);
}

export function canHoldPlantTool(state: BeanPlay, tool: PlantTool): boolean {
  return (
    state.step !== "complete" &&
    !isCelebrateStep(state.step) &&
    state.expected === tool &&
    (state.held === null || state.held === tool) &&
    !state.placed.includes(tool)
  );
}

export function beanHighlight(state: BeanPlay): BeanHighlight {
  if (state.step === "complete" || isCelebrateStep(state.step)) return null;
  if (state.held) return "pot";
  return state.expected;
}

export function beanSpokenKey(state: BeanPlay): BeanActionCopy | BeanMissCopy | null {
  if (state.step === "complete") return null;
  return state.miss ?? state.instruction;
}

export function beanShowsDropPrompt(state: BeanPlay): boolean {
  return state.held !== null && state.step !== "complete";
}

export function beanVisiblePromptCount(state: BeanPlay): number {
  return state.step === "complete" ? 0 : 1;
}

export function beanFeedback(state: BeanPlay): PlayFeedback {
  if (state.step === "complete") return { type: "complete" };
  if (state.miss) return { type: "hint", key: state.miss };
  if (isCelebrateStep(state.step) && state.instruction) {
    return {
      type: "success",
      key: state.instruction as Extract<
        BeanActionCopy,
        "yesSoil" | "yesBean" | "yesWater"
      >,
    };
  }
  return { type: "none" };
}

export function beanMarks(state: BeanPlay): { id: PlantTool; mark: BeanMark }[] {
  return PLANT_TOOLS.map((id) => {
    if (state.placed.includes(id)) return { id, mark: "done" as const };
    if (state.expected === id && !isCelebrateStep(state.step)) {
      return { id, mark: "now" as const };
    }
    return { id, mark: "later" as const };
  });
}

export function restoreBeanPlay(placed: readonly PlantTool[]): BeanPlay {
  const unique = PLANT_TOOLS.filter((tool) => placed.includes(tool));
  if (isPlantComplete(unique)) {
    return {
      step: "complete",
      expected: null,
      held: null,
      placed: unique,
      instruction: null,
      miss: null,
    };
  }
  const expected = nextPlantTool(unique);
  return {
    step: tapStep(expected),
    expected,
    held: null,
    placed: unique,
    instruction: tapCopy(expected),
    miss: null,
  };
}

export function displayedPlantProgress(state: BeanPlay): {
  current: number;
  total: number;
} {
  const total = PLANT_TOOLS.length;
  if (state.step === "complete") return { current: total, total };
  return { current: Math.min(state.placed.length + 1, total), total };
}

export function reduceBean(state: BeanPlay, event: BeanEvent): BeanPlay {
  switch (event.type) {
    case "press":
      return pressTool(state, event.tool);
    case "place":
      return placeHeld(state);
    case "missDrop":
      return missHeldDrop(state);
    case "clearMiss":
      return state.miss ? { ...state, miss: null } : state;
    case "celebrateDone":
      return finishCelebrate(state);
    default:
      return state;
  }
}

function pressTool(state: BeanPlay, tool: PlantTool): BeanPlay {
  if (
    state.step === "complete" ||
    isCelebrateStep(state.step) ||
    state.placed.includes(tool)
  ) {
    return state;
  }
  if (state.held) {
    if (tool === state.held) return { ...state, miss: null };
    return state;
  }
  if (tool !== state.expected) {
    return { ...state, miss: missCopy(state.expected) };
  }
  return {
    ...state,
    step: putStep(tool),
    held: tool,
    instruction: "putInThePot",
    miss: null,
  };
}

function placeHeld(state: BeanPlay): BeanPlay {
  if (!state.held || state.held !== state.expected) return state;
  const placed = placePlantTool(state.placed, state.held);
  const justPlaced = state.held;
  if (isPlantComplete(placed)) {
    return {
      step: "celebrate-water",
      expected: null,
      held: null,
      placed,
      instruction: "yesWater",
      miss: null,
    };
  }
  const expected = nextPlantTool(placed);
  return {
    step: celebrateStep(justPlaced),
    expected,
    held: null,
    placed,
    instruction: yesCopy(justPlaced),
    miss: null,
  };
}

function missHeldDrop(state: BeanPlay): BeanPlay {
  if (!state.held || state.step === "complete" || isCelebrateStep(state.step)) {
    return state;
  }
  return { ...state, miss: "tryThePot" };
}

function finishCelebrate(state: BeanPlay): BeanPlay {
  if (!isCelebrateStep(state.step)) return state;
  if (state.step === "celebrate-water" || isPlantComplete(state.placed)) {
    return {
      step: "complete",
      expected: null,
      held: null,
      placed: state.placed,
      instruction: null,
      miss: null,
    };
  }
  return {
    ...state,
    step: tapStep(state.expected),
    instruction: tapCopy(state.expected),
    miss: null,
  };
}

function celebrateStep(tool: PlantTool): BeanStep {
  if (tool === "soil") return "celebrate-soil";
  if (tool === "bean") return "celebrate-bean";
  return "celebrate-water";
}

function yesCopy(tool: PlantTool): BeanActionCopy {
  if (tool === "soil") return "yesSoil";
  if (tool === "bean") return "yesBean";
  return "yesWater";
}

function tapStep(tool: PlantTool | null): BeanStep {
  if (tool === "soil") return "tap-soil";
  if (tool === "bean") return "tap-bean";
  if (tool === "water") return "tap-water";
  return "complete";
}

function putStep(tool: PlantTool): BeanStep {
  if (tool === "soil") return "put-soil-in-pot";
  if (tool === "bean") return "put-bean-in-pot";
  return "put-water-in-pot";
}

function tapCopy(tool: PlantTool | null): BeanActionCopy | null {
  if (tool === "soil") return "tapTheSoil";
  if (tool === "bean") return "tapTheBean";
  if (tool === "water") return "tapTheWater";
  return null;
}

function missCopy(tool: PlantTool | null): BeanMissCopy | null {
  if (tool === "soil") return "notYetSoil";
  if (tool === "bean") return "notYetBean";
  if (tool === "water") return "notYetWater";
  return null;
}
