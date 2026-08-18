import { describe, expect, it } from "vitest";
import {
  isCorrectPlantTool,
  isPlantComplete,
  nextPlantTool,
  placePlantTool,
} from "./plant-bean";

describe("plant-bean", () => {
  it("asks for the bean first, then soil, water, and sun", () => {
    expect(nextPlantTool([])).toBe("bean");
    expect(isCorrectPlantTool("bean", [])).toBe(true);
    expect(isCorrectPlantTool("water", [])).toBe(false);
  });

  it("is complete only after every tool is placed in order", () => {
    let done = placePlantTool([], "water");
    expect(done).toEqual([]);
    done = placePlantTool(done, "bean");
    expect(nextPlantTool(done)).toBe("soil");
    done = placePlantTool(done, "soil");
    done = placePlantTool(done, "water");
    done = placePlantTool(done, "sun");
    expect(isPlantComplete(done)).toBe(true);
    expect(nextPlantTool(done)).toBeNull();
  });
});
