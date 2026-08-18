import { describe, expect, it } from "vitest";
import {
  INITIAL_PLAY,
  canInteract,
  guideState,
  hintLevelFromIdle,
  reducePlay,
} from "./play-machine";

describe("reducePlay", () => {
  it("walks instruction into play, then locks after a single completion", () => {
    let state = reducePlay(INITIAL_PLAY, { type: "begin" });
    expect(state.phase).toBe("instruction");
    expect(canInteract(state.phase)).toBe(true);
    state = reducePlay(state, { type: "instruction_done" });
    expect(canInteract(state.phase)).toBe(true);
    state = reducePlay(state, { type: "correct" });
    expect(state.phase).toBe("correct_feedback");
    expect(canInteract(state.phase)).toBe(true);
    state = reducePlay(state, { type: "all_correct" });
    expect(state.phase).toBe("celebrating");
    const locked = reducePlay(state, { type: "all_correct" });
    expect(locked.phase).toBe("celebrating");
    expect(canInteract(locked.phase)).toBe(false);
    expect(reducePlay(locked, { type: "celebration_done" }).phase).toBe(
      "ready_to_continue",
    );
  });

  it("does not treat a miss as failure, and hints after repeated misses", () => {
    let state = reducePlay(reducePlay(INITIAL_PLAY, { type: "begin" }), {
      type: "instruction_done",
    });
    state = reducePlay(state, { type: "incorrect" });
    expect(state.phase).toBe("incorrect_feedback");
    expect(state.incorrectStreak).toBe(1);
    state = reducePlay(state, { type: "feedback_done" });
    expect(state.phase).toBe("playing");
    state = reducePlay(state, { type: "incorrect" });
    state = reducePlay(state, { type: "feedback_done" });
    expect(state.phase).toBe("hint");
    const little = reducePlay(
      { phase: "incorrect_feedback", incorrectStreak: 1, hintLevel: 0 },
      { type: "feedback_done" },
      { hintAfterMisses: 1 },
    );
    expect(little.phase).toBe("hint");
    expect(guideState(state.phase, 2)).toBe("think");
  });

  it("ignores play input while celebrating", () => {
    const celebrating = reducePlay(
      { phase: "celebrating", incorrectStreak: 0, hintLevel: 0 },
      { type: "incorrect" },
    );
    expect(celebrating.phase).toBe("celebrating");
  });
});

describe("hintLevelFromIdle", () => {
  it("escalates without flashing the whole screen", () => {
    expect(hintLevelFromIdle(0)).toBe(0);
    expect(hintLevelFromIdle(4000)).toBe(1);
    expect(hintLevelFromIdle(7000)).toBe(2);
    expect(hintLevelFromIdle(11000)).toBe(3);
  });
});
