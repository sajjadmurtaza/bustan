import { describe, expect, it } from "vitest";
import { InvalidMissionTransitionError } from "@/shared/errors/domain-error";
import {
  canTransition,
  fromLegacyStatus,
  applyMissionCommand,
  nextMissionState,
  resumePath,
  visitAwayIntent,
  visitMissionIntent,
  visitReflectIntent,
  mayRenderVisitedMission,
  type MissionCommand,
  type MissionLifecycle,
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

  it("does not replay a finished mission or steal an in-progress one", () => {
    expect(
      visitMissionIntent("think-count-spoons", "think-count-spoons", "completed"),
    ).toEqual({
      action: "redirect",
      path: "/child",
    });
    expect(
      visitMissionIntent("think-count-spoons", "move-obstacle", "digital_demo"),
    ).toEqual({
      action: "redirect",
      path: "/child/mission/move-obstacle",
    });
    expect(visitMissionIntent("move-obstacle", "move-obstacle", "digital_demo")).toEqual({
      action: "start",
    });
    expect(
      visitMissionIntent("move-obstacle", "think-count-spoons", "completed"),
    ).toEqual({
      action: "start",
    });
    expect(visitMissionIntent("move-obstacle", "move-obstacle", "away")).toEqual({
      action: "redirect",
      path: "/child/mission/move-obstacle/away",
    });
    expect(
      visitMissionIntent("move-obstacle", "move-obstacle", "ready_to_reflect"),
    ).toEqual({
      action: "redirect",
      path: "/child/mission/move-obstacle/reflect",
    });
    expect(
      mayRenderVisitedMission(
        "build-tower-challenge",
        "think-count-spoons",
        "digital_demo",
      ),
    ).toBe(false);
    expect(
      mayRenderVisitedMission(
        "build-tower-challenge",
        "build-tower-challenge",
        "digital_demo",
      ),
    ).toBe(true);
  });

  it("recovers away and reflect URLs to the legal phase", () => {
    expect(
      visitAwayIntent("nature-grow-bean", "nature-grow-bean", "ready_to_reflect"),
    ).toEqual({
      action: "redirect",
      path: "/child/mission/nature-grow-bean/reflect",
    });
    expect(visitAwayIntent("nature-grow-bean", "nature-grow-bean", "away")).toEqual({
      action: "start",
    });
    expect(visitAwayIntent("nature-grow-bean", "nature-grow-bean", "completed")).toEqual({
      action: "redirect",
      path: "/child",
    });
    expect(visitReflectIntent("nature-grow-bean", "nature-grow-bean", "away")).toEqual({
      action: "redirect",
      path: "/child/mission/nature-grow-bean/away",
    });
    expect(
      visitReflectIntent("nature-grow-bean", "nature-grow-bean", "digital_demo"),
    ).toEqual({
      action: "redirect",
      path: "/child/mission/nature-grow-bean",
    });
    expect(
      visitReflectIntent("nature-grow-bean", "nature-grow-bean", "completed"),
    ).toEqual({
      action: "redirect",
      path: "/child",
    });
  });

  it("never replays a finished mission from any loop URL", () => {
    const finished = "think-memory-tray" as const;
    expect(visitMissionIntent(finished, finished, "completed")).toEqual({
      action: "redirect",
      path: "/child",
    });
    expect(visitAwayIntent(finished, finished, "completed")).toEqual({
      action: "redirect",
      path: "/child",
    });
    expect(visitReflectIntent(finished, finished, "completed")).toEqual({
      action: "redirect",
      path: "/child",
    });
    expect(resumePath(finished, "completed")).toBeNull();
    expect(mayRenderVisitedMission(finished, finished, "completed")).toBe(false);
  });

  it("sends each loop URL to the matching open phase", () => {
    const id = "think-memory-tray";
    const cases = [
      {
        status: "not_started" as const,
        mission: { action: "start" as const },
        away: { action: "start" as const },
        reflect: { action: "redirect" as const, path: `/child/mission/${id}` },
      },
      {
        status: "digital_demo" as const,
        mission: { action: "start" as const },
        away: { action: "start" as const },
        reflect: { action: "redirect" as const, path: `/child/mission/${id}` },
      },
      {
        status: "away" as const,
        mission: { action: "redirect" as const, path: `/child/mission/${id}/away` },
        away: { action: "start" as const },
        reflect: { action: "redirect" as const, path: `/child/mission/${id}/away` },
      },
      {
        status: "ready_to_reflect" as const,
        mission: { action: "redirect" as const, path: `/child/mission/${id}/reflect` },
        away: { action: "redirect" as const, path: `/child/mission/${id}/reflect` },
        reflect: { action: "start" as const },
      },
      {
        status: "completed" as const,
        mission: { action: "redirect" as const, path: "/child" },
        away: { action: "redirect" as const, path: "/child" },
        reflect: { action: "redirect" as const, path: "/child" },
      },
    ];
    for (const row of cases) {
      expect(visitMissionIntent(id, id, row.status)).toEqual(row.mission);
      expect(visitAwayIntent(id, id, row.status)).toEqual(row.away);
      expect(visitReflectIntent(id, id, row.status)).toEqual(row.reflect);
    }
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

  it("advances exactly one phase per semantic event", () => {
    const path: Array<[MissionCommand, MissionLifecycle]> = [
      ["start_demo", "digital_demo"],
      ["start_real_world", "away"],
      ["return", "ready_to_reflect"],
      ["complete", "completed"],
    ];
    let status: MissionLifecycle = "not_started";
    for (const [event, expected] of path) {
      status = applyMissionCommand(status, event);
      expect(status).toBe(expected);
      expect(applyMissionCommand(status, event)).toBe(expected);
    }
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
