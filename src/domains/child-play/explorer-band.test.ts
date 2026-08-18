import { describe, expect, it } from "vitest";
import { explorerBand, explorerProfile } from "./explorer-band";

describe("explorerBand", () => {
  it("treats preschool ages as Little Explorer", () => {
    expect(explorerBand(3)).toBe("little");
    expect(explorerBand(5)).toBe("little");
    expect(explorerProfile(4).progressiveSizeOrder).toBe(true);
    expect(explorerProfile(4).placeExtraCount).toBe(0);
    expect(explorerProfile(4).hintAfterMisses).toBe(1);
  });

  it("gives ages 6–8 a more independent Growing Explorer UX", () => {
    expect(explorerBand(6)).toBe("growing");
    expect(explorerBand(8)).toBe("growing");
    expect(explorerProfile(7).showSentenceReflection).toBe(false);
    expect(explorerProfile(7).showSlotWords).toBe(true);
    expect(explorerProfile(7).showExplore).toBe(true);
    expect(explorerProfile(7).placeExtraCount).toBe(1);
    expect(explorerProfile(7).hintAfterMisses).toBe(2);
    expect(explorerProfile(4).showExplore).toBe(false);
    expect(explorerProfile(4).awayReturnDelayMs).toBeGreaterThan(
      explorerProfile(7).awayReturnDelayMs,
    );
  });
});
