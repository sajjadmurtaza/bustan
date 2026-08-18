import { describe, expect, it } from "vitest";
import { InvalidMissionTransitionError } from "@/shared/errors/domain-error";
import {
  canTransition,
  fromLegacyStatus,
  applyMissionCommand,
  nextMissionState,
  resumePath,
} from "./mission-machine";

describe("mission state machine", () => {
  it("allows the happy path", () => {
    expect(nextMissionState("not_started", "digital_demo")).toBe("digital_demo");
    expect(nextMissionState("digital_demo", "away")).toBe("away");
    expect(nextMissionState("away", "ready_to_reflect")).toBe("ready_to_reflect");
    expect(nextMissionState("ready_to_reflect", "completed")).toBe("completed");
    expect(nextMissionState("completed", "digital_demo")).toBe("digital_demo");
  });

  it("rejects invalid transitions", () => {
    expect(canTransition("not_started", "completed")).toBe(false);
    expect(canTransition("not_started", "away")).toBe(false);
    expect(canTransition("digital_demo", "ready_to_reflect")).toBe(false);
    expect(canTransition("away", "completed")).toBe(false);
    expect(canTransition("ready_to_reflect", "away")).toBe(true);
    expect(() => nextMissionState("digital_demo", "completed")).toThrow(
      InvalidMissionTransitionError,
    );
    expect(() => nextMissionState("away", "digital_demo")).toThrow(
      InvalidMissionTransitionError,
    );
    expect(() => nextMissionState("completed", "away")).toThrow(
      InvalidMissionTransitionError,
    );
  });

  it("maps resume routes from lifecycle status", () => {
    expect(resumePath("nature-grow-bean", "digital_demo")).toBe(
      "/child/mission/nature-grow-bean",
    );
    expect(resumePath("nature-grow-bean", "away")).toBe(
      "/child/mission/nature-grow-bean/away",
    );
    expect(resumePath("nature-grow-bean", "ready_to_reflect")).toBe(
      "/child/mission/nature-grow-bean/reflect",
    );
    expect(resumePath("nature-grow-bean", "completed")).toBeNull();
    expect(resumePath(null, "away")).toBeNull();
  });

  it("migrates legacy status names", () => {
    expect(fromLegacyStatus("demo")).toBe("digital_demo");
    expect(fromLegacyStatus("reflect")).toBe("ready_to_reflect");
    expect(fromLegacyStatus("complete")).toBe("completed");
    expect(fromLegacyStatus(null)).toBe("not_started");
  });

  it("applies child events without exploding on repeats", () => {
    expect(applyMissionCommand("not_started", "start_demo")).toBe("digital_demo");
    expect(applyMissionCommand("digital_demo", "start_demo")).toBe("digital_demo");
    expect(applyMissionCommand("digital_demo", "start_real_world")).toBe("away");
    expect(applyMissionCommand("away", "start_real_world")).toBe("away");
    expect(applyMissionCommand("away", "return")).toBe("ready_to_reflect");
    expect(applyMissionCommand("ready_to_reflect", "return")).toBe("ready_to_reflect");
    expect(applyMissionCommand("ready_to_reflect", "complete")).toBe("completed");
    expect(applyMissionCommand("completed", "complete")).toBe("completed");
    expect(applyMissionCommand("completed", "start_demo")).toBe("digital_demo");
    expect(applyMissionCommand("ready_to_reflect", "start_real_world")).toBe("away");
  });
});
