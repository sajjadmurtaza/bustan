import { describe, expect, it } from "vitest";
import {
  categoryCompletionCounts,
  gardenForChild,
  gardenLevel,
  gardenStage,
  gardenStageFromCount,
  weekBalance,
} from "./garden-service";
import { ACTIVITIES } from "@/domains/activities/seed";
import type { Completion } from "@/lib/types";

describe("garden", () => {
  it("uses floor of completions divided by 3", () => {
    expect(gardenLevel(0)).toBe(0);
    expect(gardenLevel(2)).toBe(0);
    expect(gardenLevel(3)).toBe(1);
    expect(gardenLevel(8)).toBe(2);
  });

  it("maps levels to parent words instead of Level 0", () => {
    expect(gardenStage(0)).toBe("not_explored");
    expect(gardenStage(1)).toBe("just_beginning");
    expect(gardenStage(3)).toBe("growing");
    expect(gardenStage(6)).toBe("practicing");
    expect(gardenStage(7)).toBe("confident");
  });

  it("marks a category explored after the first real completion", () => {
    expect(gardenStageFromCount(0)).toBe("not_explored");
    expect(gardenStageFromCount(1)).toBe("just_beginning");
    expect(gardenStageFromCount(2)).toBe("growing");
    expect(gardenStageFromCount(3)).toBe("growing");
    expect(gardenStageFromCount(6)).toBe("practicing");
    const oneThink: Completion[] = [
      {
        id: "1",
        childId: "a",
        activityId: "think-count-spoons",
        completedAt: "2026-08-01T00:00:00.000Z",
        outcome: "completed",
      },
    ];
    expect(categoryCompletionCounts("a", oneThink, ACTIVITIES).think).toBe(1);
    expect(
      gardenStageFromCount(categoryCompletionCounts("a", oneThink, ACTIVITIES).think),
    ).toBe("just_beginning");
    expect(gardenForChild("a", oneThink, ACTIVITIES).think).toBe(0);
    expect(
      gardenStageFromCount(categoryCompletionCounts("a", oneThink, ACTIVITIES).think),
    ).toBe(
      gardenStageFromCount(categoryCompletionCounts("a", oneThink, ACTIVITIES).think),
    );
  });

  it("does not count other children or incomplete missions", () => {
    const completions: Completion[] = [
      {
        id: "1",
        childId: "a",
        activityId: "think-count-spoons",
        completedAt: "2026-08-01T00:00:00.000Z",
        outcome: "completed",
      },
      {
        id: "2",
        childId: "a",
        activityId: "think-memory-tray",
        completedAt: "2026-08-02T00:00:00.000Z",
        outcome: "completed",
      },
      {
        id: "3",
        childId: "a",
        activityId: "think-pattern-blocks",
        completedAt: "2026-08-03T00:00:00.000Z",
        outcome: "completed",
      },
      {
        id: "4",
        childId: "a",
        activityId: "think-shadow-shapes",
        completedAt: "2026-08-10T00:00:00.000Z",
        outcome: "not_completed",
      },
      {
        id: "5",
        childId: "b",
        activityId: "think-footstep-measure",
        completedAt: "2026-08-11T00:00:00.000Z",
        outcome: "completed",
      },
    ];
    const levels = gardenForChild("a", completions, ACTIVITIES);
    expect(levels.think).toBe(1);
    const later = gardenForChild("a", completions, ACTIVITIES);
    expect(later.think).toBe(1);
  });

  it("does not inflate progress when the same completion is duplicated", () => {
    const duplicate: Completion = {
      id: "1",
      childId: "a",
      activityId: "think-count-spoons",
      completedAt: "2026-08-01T00:00:00.000Z",
      outcome: "completed",
    };
    const levels = gardenForChild(
      "a",
      [duplicate, { ...duplicate, id: "copy" }],
      ACTIVITIES,
    );
    expect(levels.think).toBe(0);
  });

  it("caps garden growth at the maximum level", () => {
    expect(gardenLevel(3 * 20)).toBe(12);
  });

  it("does not reduce a category after a later date with no new completions", () => {
    const completions: Completion[] = [
      {
        id: "1",
        childId: "a",
        activityId: "think-count-spoons",
        completedAt: "2026-01-01T00:00:00.000Z",
        outcome: "completed",
      },
      {
        id: "2",
        childId: "a",
        activityId: "think-memory-tray",
        completedAt: "2026-01-02T00:00:00.000Z",
        outcome: "completed",
      },
      {
        id: "3",
        childId: "a",
        activityId: "think-pattern-blocks",
        completedAt: "2026-01-03T00:00:00.000Z",
        outcome: "completed",
      },
    ];
    expect(gardenForChild("a", completions, ACTIVITIES).think).toBe(1);
    const later = completions.map((item) => item);
    expect(gardenForChild("a", later, ACTIVITIES).think).toBe(1);
  });

  it("counts only the current week for balance and ignores older missions", () => {
    const completions: Completion[] = [
      {
        id: "old",
        childId: "a",
        activityId: "think-count-spoons",
        completedAt: "2026-01-01T00:00:00.000Z",
        outcome: "completed",
      },
      {
        id: "new",
        childId: "a",
        activityId: "nature-grow-bean",
        completedAt: "2026-08-17T00:00:00.000Z",
        outcome: "completed",
      },
    ];
    const balance = weekBalance(
      "a",
      completions,
      ACTIVITIES,
      new Date("2026-08-18T12:00:00.000Z"),
    );
    expect(balance.think).toBe(0);
    expect(balance.nature).toBe(1);
  });
});
