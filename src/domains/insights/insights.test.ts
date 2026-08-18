import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/domains/activities/seed";
import { createChild, createCompletion } from "@/shared/testing/factories";
import { emergingInterests, growthMap, weeklyStory } from "./insights";

describe("insights", () => {
  it("maps completed nature missions onto curiosity and quran when sourced", () => {
    const completions = [
      createCompletion({
        childId: "child_test",
        activityId: "nature-grow-bean",
        independence: "independent",
      }),
    ];
    const growth = growthMap("child_test", completions, ACTIVITIES);
    expect(growth.curiosity).toBe(1);
    expect(growth.quran).toBeGreaterThan(0);
    expect(growth.independence).toBe(1);
  });

  it("describes emerging interests after repeated category completions", () => {
    const child = createChild({ nickname: "Lina", interests: ["think"] });
    const completions = [
      createCompletion({
        childId: child.id,
        activityId: "think-count-spoons",
        independence: "independent",
        drawingDataUrl: "data:image/png;base64,xx",
      }),
      createCompletion({
        id: "done_2",
        childId: child.id,
        activityId: "think-memory-tray",
        completedAt: "2026-08-19T10:00:00.000Z",
        independence: "independent",
        drawingDataUrl: "data:image/png;base64,yy",
      }),
    ];
    const notes = emergingInterests(child, completions, ACTIVITIES);
    expect(notes.some((note) => /think/i.test(note))).toBe(true);
  });

  it("writes a weekly story from recent completions only", () => {
    const child = createChild({ nickname: "Lina" });
    const story = weeklyStory(
      child,
      [
        createCompletion({
          childId: child.id,
          activityId: "think-count-spoons",
          completedAt: "2026-08-17T10:00:00.000Z",
        }),
        createCompletion({
          id: "old",
          childId: child.id,
          activityId: "nature-grow-bean",
          completedAt: "2020-01-01T00:00:00.000Z",
        }),
      ],
      ACTIVITIES,
      new Date("2026-08-18T12:00:00.000Z"),
    );
    expect(story.some((line) => /solved or noticed/i.test(line))).toBe(true);
    expect(story.some((line) => /nature/i.test(line))).toBe(false);
  });
});
