import { describe, expect, it } from "vitest";
import {
  isNeededComplete,
  isSequencePick,
  judgeOption,
  lifeChoiceSpec,
  nextSequenceOption,
  visibleOptions,
} from "./choice-spec";

describe("life choice resolution", () => {
  it("accepts the towel for a spill and not the teddy", () => {
    const spec = lifeChoiceSpec("deen-clean-space");
    const [towel, teddy] = spec!.steps[0]!.options;
    expect(judgeOption(towel!)).toBe("ok");
    expect(judgeOption(teddy!)).toBe("look");
  });

  it("never accepts typing an address or running into the road", () => {
    const street = lifeChoiceSpec("create-window-story")!.steps[0]!.options.find(
      (option) => option.id === "typeStreet",
    );
    const run = lifeChoiceSpec("move-family-walk")!.steps[0]!.options.find(
      (option) => option.id === "run",
    );
    expect(judgeOption(street!)).toBe("redirect");
    expect(judgeOption(run!)).toBe("redirect");
  });

  it("completes packing only when needed items are in and extras are out", () => {
    const step = lifeChoiceSpec("deen-set-table")!.steps[0]!;
    expect(isNeededComplete(step, ["plate", "cup"])).toBe(false);
    expect(isNeededComplete(step, ["plate", "cup", "napkin", "hammer"])).toBe(false);
    expect(isNeededComplete(step, ["plate", "cup", "napkin"])).toBe(true);
  });

  it("asks for shoes before the door", () => {
    const step = lifeChoiceSpec("build-organize-drawer")!.steps[0]!;
    const shoes = step.options.find((option) => option.id === "shoes")!;
    const door = step.options.find((option) => option.id === "door")!;
    expect(isSequencePick(shoes, [], step)).toBe(true);
    expect(isSequencePick(door, [], step)).toBe(false);
    expect(isSequencePick(door, ["shoes", "bag"], step)).toBe(true);
    expect(nextSequenceOption(step, [])?.id).toBe("shoes");
    expect(nextSequenceOption(step, ["shoes"])?.id).toBe("bag");
    expect(nextSequenceOption(step, ["shoes", "bag"])?.id).toBe("door");
  });

  it("shows fewer choices for ages 3–5", () => {
    const step = lifeChoiceSpec("deen-clean-space")!.steps[0]!;
    expect(visibleOptions(step, "little")).toHaveLength(2);
    expect(visibleOptions(step, "growing")).toHaveLength(3);
  });

  it("keeps the whole getting-ready order for ages 3–5", () => {
    const step = lifeChoiceSpec("build-organize-drawer")!.steps[0]!;
    expect(visibleOptions(step, "little").map((option) => option.id)).toEqual([
      "shoes",
      "bag",
      "door",
    ]);
  });
});
