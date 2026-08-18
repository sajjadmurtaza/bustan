import { describe, expect, it } from "vitest";
import { createFixedClock } from "./clock";

describe("clock", () => {
  it("returns the same instant so time-based rules stay deterministic", () => {
    const clock = createFixedClock("2026-08-18T12:00:00.000Z");
    expect(clock.now().toISOString()).toBe("2026-08-18T12:00:00.000Z");
    expect(clock.now()).toBe(clock.now());
  });
});
