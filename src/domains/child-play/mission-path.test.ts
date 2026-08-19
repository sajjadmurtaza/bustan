import { describe, expect, it } from "vitest";
import { missionLoopCurrent, missionLoopMarks } from "./mission-path";

describe("mission loop path", () => {
  it("marks picture as now before the child leaves the screen", () => {
    expect(missionLoopCurrent("digital_demo")).toBe("picture");
    expect(missionLoopMarks("digital_demo")).toEqual({
      picture: "now",
      real: "pending",
      back: "pending",
      garden: "pending",
    });
  });

  it("marks the real job as now while away", () => {
    expect(missionLoopMarks("away")).toEqual({
      picture: "done",
      real: "now",
      back: "pending",
      garden: "pending",
    });
  });

  it("marks come-back as now on reflect, with garden still pending", () => {
    expect(missionLoopMarks("ready_to_reflect")).toEqual({
      picture: "done",
      real: "done",
      back: "now",
      garden: "pending",
    });
  });

  it("does not treat the garden as done until they leave the loop", () => {
    expect(missionLoopCurrent("completed")).toBe("garden");
    expect(missionLoopMarks("completed").garden).toBe("now");
    expect(missionLoopMarks("completed").back).toBe("done");
  });

  it("treats an unset mission as still on the picture", () => {
    expect(missionLoopCurrent(null)).toBe("picture");
    expect(missionLoopCurrent("not_started")).toBe("picture");
    expect(missionLoopMarks(undefined).picture).toBe("now");
  });

  it("covers every lifecycle mark so the path cannot skip or repeat a bead", () => {
    const rows = [
      {
        status: "not_started",
        marks: { picture: "now", real: "pending", back: "pending", garden: "pending" },
      },
      {
        status: "digital_demo",
        marks: { picture: "now", real: "pending", back: "pending", garden: "pending" },
      },
      {
        status: "away",
        marks: { picture: "done", real: "now", back: "pending", garden: "pending" },
      },
      {
        status: "ready_to_reflect",
        marks: { picture: "done", real: "done", back: "now", garden: "pending" },
      },
      {
        status: "completed",
        marks: { picture: "done", real: "done", back: "done", garden: "now" },
      },
    ] as const;
    for (const row of rows) {
      expect(missionLoopMarks(row.status)).toEqual(row.marks);
    }
  });
});
