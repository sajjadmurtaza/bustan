import { describe, expect, it } from "vitest";
import { heroCtaKind } from "./hero-cta";

describe("heroCtaKind", () => {
  it("offers family onboarding when no child is configured", () => {
    expect(heroCtaKind(false)).toBe("start_family");
  });

  it("offers the child's adventure when a family is ready", () => {
    expect(heroCtaKind(true)).toBe("start_child");
  });
});
