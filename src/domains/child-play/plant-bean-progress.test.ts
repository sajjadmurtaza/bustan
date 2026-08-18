import { describe, expect, it } from "vitest";
import { parseBeanProgress } from "./plant-bean-progress";

describe("plant-bean-progress", () => {
  it("restores a mid-demo save without reopening soil", () => {
    const saved = parseBeanProgress(
      JSON.stringify({ placed: ["soil"], complete: false }),
    );
    expect(saved).toEqual({ placed: ["soil"], complete: false });
  });

  it("treats a finished save as complete even if the flag is missing", () => {
    const saved = parseBeanProgress(
      JSON.stringify({ placed: ["soil", "bean", "water"] }),
    );
    expect(saved?.complete).toBe(true);
    expect(saved?.placed).toEqual(["soil", "bean", "water"]);
  });

  it("ignores unknown tools and broken JSON", () => {
    expect(parseBeanProgress(JSON.stringify({ placed: ["soil", "sun"] }))).toEqual({
      placed: ["soil"],
      complete: false,
    });
    expect(parseBeanProgress("{nope")).toBeNull();
    expect(parseBeanProgress(null)).toBeNull();
  });
});
