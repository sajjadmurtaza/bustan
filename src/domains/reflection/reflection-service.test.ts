import { beforeEach, describe, expect, it } from "vitest";
import { resetMemoryStore } from "@/lib/store/local-store";
import { missionService } from "@/domains/mission/mission-service";
import { reflectionService } from "./reflection-service";

describe("reflectionService", () => {
  beforeEach(() => {
    resetMemoryStore();
  });

  it("records a completion and finishes the active mission", () => {
    missionService.start("child_1", "nature-grow-bean");
    missionService.setStatus("child_1", "away");
    const completion = reflectionService.record({
      childId: "child_1",
      activityId: "nature-grow-bean",
      outcome: "completed",
      enjoyment: "loved",
    });
    expect(completion.id).toMatch(/^done_/);
    expect(reflectionService.listForChild("child_1")).toHaveLength(1);
    expect(missionService.get("child_1").missionStatus).toBe("completed");
  });

  it("does not record a second completion for the same active mission", () => {
    missionService.start("child_1", "nature-grow-bean");
    missionService.setStatus("child_1", "away");
    reflectionService.record({
      childId: "child_1",
      activityId: "nature-grow-bean",
      outcome: "completed",
    });
    reflectionService.record({
      childId: "child_1",
      activityId: "nature-grow-bean",
      outcome: "completed",
    });
    expect(reflectionService.listForChild("child_1")).toHaveLength(1);
  });

  it("keeps the completion even if a celebration never finishes", () => {
    missionService.start("child_1", "nature-grow-bean");
    missionService.setStatus("child_1", "away");
    const completion = reflectionService.record({
      childId: "child_1",
      activityId: "nature-grow-bean",
      outcome: "completed",
    });
    expect(completion.id).toBeTruthy();
    expect(missionService.get("child_1").missionStatus).toBe("completed");
    expect(reflectionService.listForChild("child_1")[0]?.id).toBe(completion.id);
  });
});
