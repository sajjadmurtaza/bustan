import { describe, expect, it } from "vitest";
import { parseStretchProgress } from "./stretch-path-progress";

describe("stretch-path-progress", () => {
  it("restores the current meaningful step", () => {
    const saved = parseStretchProgress(
      JSON.stringify({ demoType: "stretch-path", currentStep: 2, complete: false }),
    );
    expect(saved).toEqual({
      demoType: "stretch-path",
      currentStep: 2,
      complete: false,
    });
  });

  it("treats a finished save as complete", () => {
    const saved = parseStretchProgress(
      JSON.stringify({ demoType: "stretch-path", currentStep: 5, complete: true }),
    );
    expect(saved?.complete).toBe(true);
    expect(saved?.currentStep).toBe(5);
  });

  it("ignores other demo types and broken JSON", () => {
    expect(
      parseStretchProgress(JSON.stringify({ demoType: "plant-bean", currentStep: 1 })),
    ).toBeNull();
    expect(parseStretchProgress("{nope")).toBeNull();
    expect(parseStretchProgress(null)).toBeNull();
  });
});
