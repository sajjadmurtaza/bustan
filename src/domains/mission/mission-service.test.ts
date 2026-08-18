import { beforeEach, describe, expect, it } from "vitest";
import { resetMemoryStore } from "@/lib/store/local-store";
import { InvalidMissionTransitionError } from "@/shared/errors/domain-error";
import { missionService } from "./mission-service";

describe("mission resume", () => {
  beforeEach(() => {
    resetMemoryStore();
  });

  it("starts in digital_demo and resumes to the matching route", () => {
    missionService.start("child_1", "nature-grow-bean");
    expect(missionService.get("child_1").missionStatus).toBe("digital_demo");
    expect(missionService.resumePath("child_1")).toBe("/child/mission/nature-grow-bean");
    missionService.setStatus("child_1", "away");
    expect(missionService.resumePath("child_1")).toBe(
      "/child/mission/nature-grow-bean/away",
    );
    missionService.setStatus("child_1", "ready_to_reflect");
    expect(missionService.resumePath("child_1")).toBe(
      "/child/mission/nature-grow-bean/reflect",
    );
    missionService.setStatus("child_1", "completed");
    expect(missionService.resumePath("child_1")).toBeNull();
  });

  it("does not jump from demo to completed", () => {
    missionService.start("child_1", "nature-grow-bean");
    expect(() => missionService.setStatus("child_1", "completed")).toThrow(
      InvalidMissionTransitionError,
    );
  });

  it("does not reset an in-progress mission when start is repeated", () => {
    const first = missionService.start("child_1", "nature-grow-bean");
    missionService.setStatus("child_1", "away");
    const again = missionService.start("child_1", "nature-grow-bean");
    expect(again.missionStatus).toBe("away");
    expect(again.missionStartedAt).toBe(first.missionStartedAt);
  });

  it("treats a repeated status write as a no-op", () => {
    missionService.start("child_1", "nature-grow-bean");
    const first = missionService.setStatus("child_1", "away");
    const again = missionService.setStatus("child_1", "away");
    expect(again.missionStatus).toBe("away");
    expect(again.missionStartedAt).toBe(first.missionStartedAt);
  });

  it("keeps welcome state per child", () => {
    expect(missionService.hasWelcome("child_a")).toBe(false);
    missionService.markWelcome("child_a");
    expect(missionService.hasWelcome("child_a")).toBe(true);
    expect(missionService.hasWelcome("child_b")).toBe(false);
  });
});
