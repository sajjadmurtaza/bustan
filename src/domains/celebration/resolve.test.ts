import { beforeEach, describe, expect, it } from "vitest";
import { celebrationConfig } from "./config";
import { celebrationCoverage } from "./coverage";
import { celebrationAudio, celebrationReduceMotion } from "./motion";
import { resolveCelebration } from "./resolve";
import {
  beginCelebration,
  celebrationStatus,
  finishCelebration,
  resetCelebrationSession,
} from "./session";

describe("resolveCelebration", () => {
  it("uses a garden burst for bean real-world completion", () => {
    const resolved = resolveCelebration({
      intensity: "real-world",
      achievement: "done_1",
      category: "grow",
      activityId: "nature-grow-bean",
    });
    expect(resolved.tone).toBe("garden");
    expect(resolved.messageKey).toBe("lookItGrew");
    expect(resolved.types).toContain("flowers");
    expect(resolved.types).toContain("sprout");
    expect(resolved.particleCount).toBe(celebrationConfig["real-world"].particleCount);
    expect(resolved.coverage).toBe("viewport");
    expect(resolved.calm).toBe(false);
    expect(resolved.key).toBe("real-world:done_1");
  });

  it("keeps salah calm and never uses a full garden burst", () => {
    const resolved = resolveCelebration({
      intensity: "real-world",
      achievement: "done_salah",
      category: "deen",
      activityId: "deen-salah-practice",
    });
    expect(resolved.tone).toBe("calm");
    expect(resolved.calm).toBe(true);
    expect(resolved.types).toEqual(["lantern", "sparkles"]);
    expect(resolved.particleCount).toBeLessThanOrEqual(8);
    expect(resolved.messageKey).toBe("youDidIt");
  });

  it("maps kindness and bridge to their own messages", () => {
    expect(
      resolveCelebration({
        intensity: "real-world",
        achievement: "kind",
        category: "deen",
        activityId: "deen-kindness-jar",
      }).messageKey,
    ).toBe("thatWasKind");
    expect(
      resolveCelebration({
        intensity: "mission",
        achievement: "bridge",
        category: "build",
        activityId: "build-cardboard-bridge",
      }).messageKey,
    ).toBe("yourBridgeHeld");
  });

  it("keeps micro smaller than mission", () => {
    const micro = resolveCelebration({
      intensity: "micro",
      achievement: "place-large",
      type: "sparkles",
    });
    const mission = resolveCelebration({
      intensity: "mission",
      achievement: "sort-done",
      category: "think",
    });
    expect(micro.particleCount).toBeLessThan(mission.particleCount);
    expect(micro.durationMs).toBeLessThan(mission.durationMs);
    expect(micro.coverage).toBe("local");
    expect(mission.coverage).toBe("viewport");
    expect(micro.types).toEqual(["sparkles"]);
  });
});

describe("celebration session", () => {
  beforeEach(() => {
    resetCelebrationSession();
  });

  it("starts a key once and finishes once", () => {
    expect(beginCelebration("mission:spoons")).toBe("start");
    expect(beginCelebration("mission:spoons")).toBe("already-playing");
    expect(finishCelebration("mission:spoons")).toBe(true);
    expect(finishCelebration("mission:spoons")).toBe(false);
    expect(beginCelebration("mission:spoons")).toBe("done");
    expect(celebrationStatus("mission:spoons")).toBe("done");
  });

  it("does not treat a second achievement as the first", () => {
    expect(beginCelebration("micro:a")).toBe("start");
    expect(beginCelebration("micro:b")).toBe("start");
    expect(finishCelebration("micro:a")).toBe(true);
    expect(celebrationStatus("micro:b")).toBe("playing");
  });
});

describe("celebrationCoverage", () => {
  it("keeps micro local and fills the viewport after a lesson", () => {
    expect(celebrationCoverage("micro")).toBe("local");
    expect(celebrationCoverage("mission")).toBe("viewport");
    expect(celebrationCoverage("real-world")).toBe("viewport");
  });
});

describe("celebrationReduceMotion", () => {
  it("uses the safe variant when the OS or parent setting asks", () => {
    expect(celebrationReduceMotion(false, false)).toBe(false);
    expect(celebrationReduceMotion(true, false)).toBe(true);
    expect(celebrationReduceMotion(false, true)).toBe(true);
  });
});

describe("celebrationAudio", () => {
  it("respects mute and narration off", () => {
    expect(celebrationAudio(false, false)).toEqual({ playSound: false, speak: false });
    expect(celebrationAudio(true, false)).toEqual({ playSound: true, speak: false });
    expect(celebrationAudio(false, true)).toEqual({ playSound: false, speak: true });
  });
});
