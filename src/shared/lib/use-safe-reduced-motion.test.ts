import { describe, expect, it } from "vitest";
import { prefersReducedMotion } from "./reduced-motion";

describe("prefersReducedMotion", () => {
  it("honors the parent Reduce animation setting even when the OS does not", () => {
    expect(prefersReducedMotion(false, false)).toBe(false);
    expect(prefersReducedMotion(true, false)).toBe(true);
    expect(prefersReducedMotion(false, true)).toBe(true);
  });
});
