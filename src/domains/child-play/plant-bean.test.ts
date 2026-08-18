import { describe, expect, it } from "vitest";
import {
  INITIAL_BEAN,
  PLANT_TOOLS,
  beanFeedback,
  beanHighlight,
  beanMarks,
  beanShowsDropPrompt,
  beanSpokenKey,
  beanVisiblePromptCount,
  canHoldPlantTool,
  displayedPlantProgress,
  isCorrectPlantTool,
  isPlantComplete,
  nextPlantTool,
  placePlantTool,
  reduceBean,
  restoreBeanPlay,
} from "./plant-bean";

function play(...events: Parameters<typeof reduceBean>[1][]) {
  return events.reduce((state, event) => reduceBean(state, event), INITIAL_BEAN);
}

describe("plant-bean", () => {
  it("starts on tap-soil with only soil expected", () => {
    expect(INITIAL_BEAN.step).toBe("tap-soil");
    expect(INITIAL_BEAN.expected).toBe("soil");
    expect(INITIAL_BEAN.held).toBeNull();
    expect(beanSpokenKey(INITIAL_BEAN)).toBe("tapTheSoil");
    expect(beanHighlight(INITIAL_BEAN)).toBe("soil");
    expect(beanShowsDropPrompt(INITIAL_BEAN)).toBe(false);
    expect(beanVisiblePromptCount(INITIAL_BEAN)).toBe(1);
    expect(displayedPlantProgress(INITIAL_BEAN)).toEqual({ current: 1, total: 3 });
    expect(nextPlantTool([])).toBe("soil");
    expect(isCorrectPlantTool("soil", [])).toBe(true);
    expect(isCorrectPlantTool("water", [])).toBe(false);
  });

  it("does not hold water or bean when soil is expected", () => {
    const water = reduceBean(INITIAL_BEAN, { type: "press", tool: "water" });
    expect(water.held).toBeNull();
    expect(water.expected).toBe("soil");
    expect(water.step).toBe("tap-soil");
    expect(water.miss).toBe("notYetSoil");
    expect(canHoldPlantTool(water, "water")).toBe(false);
    expect(beanHighlight(water)).toBe("soil");
    expect(beanSpokenKey(water)).toBe("notYetSoil");
    expect(beanShowsDropPrompt(water)).toBe(false);

    const soilMiss = reduceBean(INITIAL_BEAN, { type: "press", tool: "bean" });
    expect(soilMiss.held).toBeNull();
    expect(soilMiss.miss).toBe("notYetSoil");
    expect(canHoldPlantTool(soilMiss, "bean")).toBe(false);
  });

  it("clears a miss without leaving a held wrong tool", () => {
    const missed = reduceBean(INITIAL_BEAN, { type: "press", tool: "water" });
    const cleared = reduceBean(missed, { type: "clearMiss" });
    expect(cleared.held).toBeNull();
    expect(cleared.miss).toBeNull();
    expect(cleared.expected).toBe("soil");
    expect(beanSpokenKey(cleared)).toBe("tapTheSoil");
    expect(beanHighlight(cleared)).toBe("soil");
  });

  it("selects the bean only after soil is in the pot", () => {
    const heldSoil = reduceBean(INITIAL_BEAN, { type: "press", tool: "soil" });
    expect(heldSoil.step).toBe("put-soil-in-pot");
    expect(heldSoil.held).toBe("soil");
    expect(beanSpokenKey(heldSoil)).toBe("putInThePot");
    expect(beanHighlight(heldSoil)).toBe("pot");
    expect(beanShowsDropPrompt(heldSoil)).toBe(true);
    expect(beanVisiblePromptCount(heldSoil)).toBe(1);

    const afterSoil = reduceBean(heldSoil, { type: "place" });
    expect(afterSoil.placed).toEqual(["soil"]);
    expect(afterSoil.expected).toBe("bean");
    expect(afterSoil.held).toBeNull();
    expect(afterSoil.step).toBe("celebrate-soil");
    expect(beanSpokenKey(afterSoil)).toBe("yesSoil");
    expect(beanHighlight(afterSoil)).toBeNull();
    expect(beanShowsDropPrompt(afterSoil)).toBe(false);
    expect(canHoldPlantTool(afterSoil, "bean")).toBe(false);
    expect(displayedPlantProgress(afterSoil)).toEqual({ current: 2, total: 3 });

    const next = reduceBean(afterSoil, { type: "celebrateDone" });
    expect(next.step).toBe("tap-bean");
    expect(beanSpokenKey(next)).toBe("tapTheBean");
    expect(beanHighlight(next)).toBe("bean");
    expect(canHoldPlantTool(next, "bean")).toBe(true);
  });

  it("says Yes! Bean! before asking for water", () => {
    const afterBean = play(
      { type: "press", tool: "soil" },
      { type: "place" },
      { type: "celebrateDone" },
      { type: "press", tool: "bean" },
      { type: "place" },
    );
    expect(afterBean.step).toBe("celebrate-bean");
    expect(beanSpokenKey(afterBean)).toBe("yesBean");
    expect(canHoldPlantTool(afterBean, "water")).toBe(false);

    const next = reduceBean(afterBean, { type: "celebrateDone" });
    expect(next.step).toBe("tap-water");
    expect(beanSpokenKey(next)).toBe("tapTheWater");
    expect(canHoldPlantTool(next, "water")).toBe(true);
  });

  it("ignores a late soil tap after the bean is expected", () => {
    const waitingForBean = play(
      { type: "press", tool: "soil" },
      { type: "place" },
      { type: "celebrateDone" },
      { type: "press", tool: "soil" },
    );
    expect(waitingForBean.held).toBeNull();
    expect(waitingForBean.expected).toBe("bean");
    expect(waitingForBean.step).toBe("tap-bean");
  });

  it("does not let a wrong tool steal the held item", () => {
    const heldBean = play(
      { type: "press", tool: "soil" },
      { type: "place" },
      { type: "celebrateDone" },
      { type: "press", tool: "bean" },
      { type: "press", tool: "water" },
    );
    expect(heldBean.held).toBe("bean");
    expect(heldBean.step).toBe("put-bean-in-pot");
    expect(canHoldPlantTool(heldBean, "water")).toBe(false);
    expect(beanHighlight(heldBean)).toBe("pot");
    expect(beanSpokenKey(heldBean)).toBe("putInThePot");
  });

  it("walks soil, bean, then water and never shows progress past the total", () => {
    let done = placePlantTool([], "water");
    expect(done).toEqual([]);
    done = placePlantTool(done, "soil");
    expect(nextPlantTool(done)).toBe("bean");
    done = placePlantTool(done, "bean");
    done = placePlantTool(done, "water");
    expect(isPlantComplete(done)).toBe(true);
    expect(nextPlantTool(done)).toBeNull();

    const afterWater = play(
      { type: "press", tool: "soil" },
      { type: "place" },
      { type: "celebrateDone" },
      { type: "press", tool: "bean" },
      { type: "place" },
      { type: "celebrateDone" },
      { type: "press", tool: "water" },
      { type: "place" },
    );
    expect(afterWater.step).toBe("celebrate-water");
    expect(beanSpokenKey(afterWater)).toBe("yesWater");
    expect(canHoldPlantTool(afterWater, "water")).toBe(false);

    const finished = reduceBean(afterWater, { type: "celebrateDone" });
    expect(finished.step).toBe("complete");
    expect(finished.held).toBeNull();
    expect(finished.instruction).toBeNull();
    expect(finished.miss).toBeNull();
    expect(beanSpokenKey(finished)).toBeNull();
    expect(beanHighlight(finished)).toBeNull();
    expect(beanShowsDropPrompt(finished)).toBe(false);
    expect(beanVisiblePromptCount(finished)).toBe(0);
    expect(displayedPlantProgress(finished)).toEqual({ current: 3, total: 3 });
    expect(displayedPlantProgress(finished).current).toBeLessThanOrEqual(
      displayedPlantProgress(finished).total,
    );
    expect(PLANT_TOOLS).toEqual(["soil", "bean", "water"]);
  });

  it("keeps exactly one primary instruction on every live step", () => {
    const steps = [
      INITIAL_BEAN,
      play({ type: "press", tool: "soil" }),
      play({ type: "press", tool: "soil" }, { type: "place" }),
      play(
        { type: "press", tool: "soil" },
        { type: "place" },
        { type: "celebrateDone" },
      ),
      play(
        { type: "press", tool: "soil" },
        { type: "place" },
        { type: "celebrateDone" },
        { type: "press", tool: "bean" },
      ),
      play(
        { type: "press", tool: "soil" },
        { type: "place" },
        { type: "celebrateDone" },
        { type: "press", tool: "bean" },
        { type: "place" },
      ),
      play(
        { type: "press", tool: "soil" },
        { type: "place" },
        { type: "celebrateDone" },
        { type: "press", tool: "bean" },
        { type: "place" },
        { type: "celebrateDone" },
        { type: "press", tool: "water" },
      ),
    ];
    for (const state of steps) {
      expect(beanVisiblePromptCount(state)).toBe(1);
      expect(beanSpokenKey(state)).toBeTruthy();
      if (state.held) {
        expect(beanSpokenKey(state)).toBe("putInThePot");
        expect(beanShowsDropPrompt(state)).toBe(true);
      } else {
        expect(beanShowsDropPrompt(state)).toBe(false);
        expect(beanSpokenKey(state)).not.toBe("putInThePot");
      }
    }
  });

  it("keeps the held tool and says try the pot after a missed drop", () => {
    const held = play({ type: "press", tool: "soil" });
    const missed = reduceBean(held, { type: "missDrop" });
    expect(missed.held).toBe("soil");
    expect(missed.placed).toEqual([]);
    expect(beanSpokenKey(missed)).toBe("tryThePot");
    expect(beanFeedback(missed)).toEqual({ type: "hint", key: "tryThePot" });
    expect(beanHighlight(missed)).toBe("pot");
  });

  it("shows illustrated marks: done, now, later", () => {
    expect(beanMarks(INITIAL_BEAN)).toEqual([
      { id: "soil", mark: "now" },
      { id: "bean", mark: "later" },
      { id: "water", mark: "later" },
    ]);
    const afterSoil = play(
      { type: "press", tool: "soil" },
      { type: "place" },
      { type: "celebrateDone" },
    );
    expect(beanMarks(afterSoil)).toEqual([
      { id: "soil", mark: "done" },
      { id: "bean", mark: "now" },
      { id: "water", mark: "later" },
    ]);
    expect(beanFeedback(play({ type: "press", tool: "soil" }, { type: "place" }))).toEqual({
      type: "success",
      key: "yesSoil",
    });
  });

  it("restores the next tap from placed tools and does not reopen a completed demo", () => {
    const mid = restoreBeanPlay(["soil"]);
    expect(mid.step).toBe("tap-bean");
    expect(mid.expected).toBe("bean");
    expect(canHoldPlantTool(mid, "soil")).toBe(false);
    expect(canHoldPlantTool(mid, "bean")).toBe(true);
    expect(beanMarks(mid).find((item) => item.id === "soil")?.mark).toBe("done");

    const done = restoreBeanPlay(["soil", "bean", "water"]);
    expect(done.step).toBe("complete");
    expect(beanFeedback(done)).toEqual({ type: "complete" });
    expect(canHoldPlantTool(done, "water")).toBe(false);
  });
});
