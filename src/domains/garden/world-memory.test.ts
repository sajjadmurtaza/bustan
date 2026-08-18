import { describe, expect, it } from "vitest";
import { createActivity, createCompletion } from "@/shared/testing/factories";
import {
  childGreeting,
  gardenLook,
  miskPerch,
  growGardenLook,
  nextGardenLook,
  nextMiskPerch,
  worldMemory,
} from "./world-memory";

const activities = [
  createActivity({ id: "nature-grow-bean", categoryId: "nature" }),
  createActivity({ id: "create-thankful-drawing", categoryId: "create" }),
];

describe("worldMemory", () => {
  it("shows a bean plant only after that mission is completed", () => {
    const empty = worldMemory("child_1", [], activities);
    expect(empty.beanPlant).toBe(false);
    const done = worldMemory(
      "child_1",
      [createCompletion({ childId: "child_1", activityId: "nature-grow-bean" })],
      activities,
    );
    expect(done.beanPlant).toBe(true);
    expect(done.birdVisit).toBe(true);
    expect(done.gardenSum).toBeGreaterThanOrEqual(0);
  });

  it("keeps the latest private drawing for the studio", () => {
    const memory = worldMemory(
      "child_1",
      [
        createCompletion({
          childId: "child_1",
          activityId: "create-thankful-drawing",
          drawingDataUrl: "data:image/png;base64,old",
          completedAt: "2026-08-01T10:00:00.000Z",
        }),
        createCompletion({
          childId: "child_1",
          activityId: "nature-grow-bean",
          drawingDataUrl: "data:image/png;base64,new",
          completedAt: "2026-08-10T10:00:00.000Z",
        }),
      ],
      activities,
    );
    expect(memory.latestDrawingUrl).toBe("data:image/png;base64,new");
  });

  it("raises a think flag after a Think mission, not from other categories", () => {
    const activitiesWithThink = [
      ...activities,
      createActivity({ id: "think-count-spoons", categoryId: "think" }),
    ];
    expect(worldMemory("child_1", [], activitiesWithThink).thinkFlag).toBe(false);
    expect(
      worldMemory(
        "child_1",
        [createCompletion({ childId: "child_1", activityId: "nature-grow-bean" })],
        activitiesWithThink,
      ).thinkFlag,
    ).toBe(false);
    expect(
      worldMemory(
        "child_1",
        [createCompletion({ childId: "child_1", activityId: "think-count-spoons" })],
        activitiesWithThink,
      ).thinkFlag,
    ).toBe(true);
  });
});

describe("gardenLook", () => {
  it("starts as empty soil and grows without numeric levels", () => {
    expect(gardenLook(0, false)).toBe("empty");
    expect(gardenLook(1, false)).toBe("sprout");
    expect(gardenLook(2, false)).toBe("young");
    expect(gardenLook(3, false)).toBe("bloom");
    expect(gardenLook(0, true)).toBe("bloom");
  });

  it("keeps a preview garden grown when only gardenLevel is provided", () => {
    expect(gardenLook(0, false, 2)).toBe("young");
    expect(gardenLook(0, false, 3)).toBe("bloom");
    expect(gardenLook(1, false, 3)).toBe("bloom");
  });

  it("lets a poke grow the bed one step", () => {
    expect(nextGardenLook("empty")).toBe("sprout");
    expect(nextGardenLook("sprout")).toBe("young");
    expect(nextGardenLook("young")).toBe("bloom");
    expect(nextGardenLook("bloom")).toBe("bloom");
  });

  it("stacks local pokes on top of persisted growth", () => {
    expect(growGardenLook("empty", 2)).toBe("young");
    expect(growGardenLook("young", 1)).toBe("bloom");
  });

  it("lets Misk hop to the next perch", () => {
    expect(nextMiskPerch("treehouse")).toBe("garden");
    expect(nextMiskPerch("sky")).toBe("treehouse");
  });
});

describe("child greetings", () => {
  it("uses a reviewed grown-world line when something grew", () => {
    expect(childGreeting("child_1", "2026-08-18", true)).toBe("Look! Something grew!");
  });

  it("is deterministic for the same child and day", () => {
    expect(childGreeting("child_1", "2026-08-18", false)).toBe(
      childGreeting("child_1", "2026-08-18", false),
    );
    expect(miskPerch("child_1", "2026-08-18")).toBe(miskPerch("child_1", "2026-08-18"));
  });
});
