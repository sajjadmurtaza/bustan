import { describe, expect, it } from "vitest";
import {
  isCorrectPlacement,
  isSortComplete,
  nextHintSize,
  placeSize,
  unplacedSizes,
} from "./sort-sizes";

describe("sort-sizes", () => {
  it("accepts only the matching slot", () => {
    expect(isCorrectPlacement("large", "big")).toBe(true);
    expect(isCorrectPlacement("large", "tiny")).toBe(false);
  });

  it("is complete only when every size sits in its slot", () => {
    let placements = placeSize({}, "large", "big");
    expect(isSortComplete(placements)).toBe(false);
    expect(nextHintSize(placements)).toBe("medium");
    placements = placeSize(placements, "medium", "mid");
    placements = placeSize(placements, "small", "tiny");
    expect(isSortComplete(placements)).toBe(true);
    expect(unplacedSizes(placements)).toEqual([]);
  });
});
