import { describe, expect, it } from "vitest";
import { awayRecoveryState } from "./away-recovery";

describe("away recovery", () => {
  it("restores preparation before departure and waiting after departure", () => {
    const now = new Date("2026-08-19T10:00:10.000Z");

    expect(awayRecoveryState(undefined, now, 5000)).toEqual({
      started: false,
      showReturn: false,
      remainingMs: 0,
    });
    expect(awayRecoveryState("2026-08-19T10:00:08.000Z", now, 5000)).toEqual({
      started: true,
      showReturn: false,
      remainingMs: 3000,
    });
    expect(awayRecoveryState("2026-08-19T10:00:01.000Z", now, 5000)).toEqual({
      started: true,
      showReturn: true,
      remainingMs: 0,
    });
  });

  it("treats a malformed departure timestamp as not started", () => {
    expect(awayRecoveryState("not-a-date", new Date(), 5000)).toEqual({
      started: false,
      showReturn: false,
      remainingMs: 0,
    });
  });
});
