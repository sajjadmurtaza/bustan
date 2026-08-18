import { describe, expect, it } from "vitest";
import { allowNarration } from "./allow-narration";

describe("allowNarration", () => {
  it("blocks autoplay when Spoken prompts are off", () => {
    expect(allowNarration(false)).toBe(false);
    expect(allowNarration(false, false)).toBe(false);
  });

  it("allows autoplay when Spoken prompts are on", () => {
    expect(allowNarration(true)).toBe(true);
  });

  it("allows a speaker tap even when Spoken prompts are off", () => {
    expect(allowNarration(false, true)).toBe(true);
  });
});
