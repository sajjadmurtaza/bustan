import { describe, expect, it } from "vitest";
import { imageDataHasInk } from "./canvas-ink";

describe("imageDataHasInk", () => {
  it("treats a blank canvas as no drawing", () => {
    expect(imageDataHasInk(new Uint8ClampedArray(16))).toBe(false);
  });

  it("treats any painted pixel as a drawing", () => {
    const data = new Uint8ClampedArray([0, 0, 0, 0, 27, 43, 75, 255]);
    expect(imageDataHasInk(data)).toBe(true);
  });
});
