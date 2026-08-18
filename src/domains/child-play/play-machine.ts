import type { CharacterState } from "@/lib/types";
import { childIdle } from "@/shared/design/tokens";

export const PLAY_PHASES = [
  "idle",
  "instruction",
  "playing",
  "incorrect_feedback",
  "hint",
  "correct_feedback",
  "completed",
  "celebrating",
  "ready_to_continue",
] as const;

export type PlayPhase = (typeof PLAY_PHASES)[number];
export type HintLevel = 0 | 1 | 2 | 3;

export type PlaySnapshot = {
  phase: PlayPhase;
  incorrectStreak: number;
  hintLevel: HintLevel;
};

export type PlayEvent =
  | { type: "begin" }
  | { type: "instruction_done" }
  | { type: "incorrect" }
  | { type: "feedback_done" }
  | { type: "hint_shown" }
  | { type: "correct" }
  | { type: "all_correct" }
  | { type: "celebration_done" };

export const INITIAL_PLAY: PlaySnapshot = {
  phase: "idle",
  incorrectStreak: 0,
  hintLevel: 0,
};

const LOCKED: ReadonlySet<PlayPhase> = new Set([
  "completed",
  "celebrating",
  "ready_to_continue",
]);

export function canInteract(phase: PlayPhase): boolean {
  return (
    phase === "instruction" ||
    phase === "playing" ||
    phase === "hint" ||
    phase === "correct_feedback"
  );
}

export function isFinished(phase: PlayPhase): boolean {
  return LOCKED.has(phase);
}

export type IdleTiming = {
  level1Ms: number;
  level2Ms: number;
  level3Ms: number;
};

export type PlayPolicy = {
  hintAfterMisses: number;
};

export function hintLevelFromIdle(
  idleMs: number,
  timing: IdleTiming = childIdle,
): HintLevel {
  if (idleMs >= timing.level3Ms) return 3;
  if (idleMs >= timing.level2Ms) return 2;
  if (idleMs >= timing.level1Ms) return 1;
  return 0;
}

export function guideState(phase: PlayPhase, hintLevel: HintLevel): CharacterState {
  if (phase === "celebrating" || phase === "ready_to_continue") return "celebrate";
  if (phase === "correct_feedback") return "celebrate";
  if (phase === "instruction" || hintLevel >= 3) return "point";
  if (phase === "incorrect_feedback" || phase === "hint") return "think";
  return "idle";
}

export function reducePlay(
  state: PlaySnapshot,
  event: PlayEvent,
  policy: PlayPolicy = { hintAfterMisses: childIdle.hintAfterMisses },
): PlaySnapshot {
  if (LOCKED.has(state.phase) && event.type !== "celebration_done") {
    return state;
  }

  switch (event.type) {
    case "begin":
      if (state.phase !== "idle") return state;
      return { ...state, phase: "instruction", hintLevel: 0 };
    case "instruction_done":
      if (state.phase !== "instruction" && state.phase !== "idle") return state;
      return { ...state, phase: "playing" };
    case "incorrect":
      if (!canInteract(state.phase)) return state;
      return {
        ...state,
        phase: "incorrect_feedback",
        incorrectStreak: state.incorrectStreak + 1,
      };
    case "correct":
      if (!canInteract(state.phase)) return state;
      return { ...state, phase: "correct_feedback", incorrectStreak: 0, hintLevel: 0 };
    case "all_correct":
      if (LOCKED.has(state.phase)) return state;
      return {
        ...state,
        phase: "celebrating",
        incorrectStreak: 0,
        hintLevel: 0,
      };
    case "feedback_done":
      if (state.phase === "incorrect_feedback") {
        return state.incorrectStreak >= policy.hintAfterMisses
          ? { ...state, phase: "hint", hintLevel: 2 }
          : { ...state, phase: "playing" };
      }
      if (state.phase === "correct_feedback") {
        return { ...state, phase: "playing" };
      }
      return state;
    case "hint_shown":
      if (state.phase !== "hint") return state;
      return { ...state, phase: "playing" };
    case "celebration_done":
      if (state.phase !== "celebrating" && state.phase !== "completed") return state;
      return { ...state, phase: "ready_to_continue" };
    default:
      return state;
  }
}
