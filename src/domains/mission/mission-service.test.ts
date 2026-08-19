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
    expect(missionService.isOpen("child_1")).toBe(false);
  });

  it("does not jump from demo to completed", () => {
    missionService.start("child_1", "nature-grow-bean");
    expect(() => missionService.setStatus("child_1", "completed")).toThrow(
      InvalidMissionTransitionError,
    );
  });

  it("does not replace another in-progress mission unless asked", () => {
    missionService.start("child_1", "nature-grow-bean");
    missionService.setStatus("child_1", "away");
    const blocked = missionService.start("child_1", "think-count-spoons");
    expect(blocked.lastActiveMissionId).toBe("nature-grow-bean");
    expect(blocked.missionStatus).toBe("away");
    const replaced = missionService.start("child_1", "think-count-spoons", {
      replace: true,
    });
    expect(replaced.lastActiveMissionId).toBe("think-count-spoons");
    expect(replaced.missionStatus).toBe("digital_demo");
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

  it("starts the real-world step from any persisted lifecycle without throwing", () => {
    expect(
      missionService.beginRealWorld("child_1", "think-count-spoons").missionStatus,
    ).toBe("away");
    missionService.start("child_1", "think-count-spoons");
    expect(
      missionService.beginRealWorld("child_1", "think-count-spoons").missionStatus,
    ).toBe("away");
    missionService.returnFromAway("child_1");
    expect(
      missionService.beginRealWorld("child_1", "think-count-spoons").missionStatus,
    ).toBe("away");
    missionService.returnFromAway("child_1");
    missionService.complete("child_1");
    expect(
      missionService.beginRealWorld("child_1", "think-count-spoons").missionStatus,
    ).toBe("away");
    const again = missionService.beginRealWorld("child_1", "think-count-spoons");
    expect(again.missionStatus).toBe("away");
  });

  it("remembers that the picture play is done so resume skips it", () => {
    missionService.start("child_1", "nature-grow-bean");
    expect(missionService.get("child_1").demoReady).toBe(false);
    missionService.markDemoReady("child_1");
    expect(missionService.get("child_1").demoReady).toBe(true);
    missionService.start("child_1", "nature-grow-bean");
    expect(missionService.get("child_1").demoReady).toBe(true);
  });

  it("remembers that the child already left the screen", () => {
    missionService.beginRealWorld("child_1", "nature-grow-bean");
    expect(missionService.get("child_1").awayStartedAt).toBeUndefined();

    const started = missionService.markAwayStarted("child_1");
    const repeated = missionService.markAwayStarted("child_1");

    expect(started.awayStartedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(repeated.awayStartedAt).toBe(started.awayStartedAt);
  });

  it("keeps welcome state per child", () => {
    expect(missionService.hasWelcome("child_a")).toBe(false);
    missionService.markWelcome("child_a");
    expect(missionService.hasWelcome("child_a")).toBe(true);
    expect(missionService.hasWelcome("child_b")).toBe(false);
  });
});
