import { describe, expect, it } from "vitest";
import { bridgePhase, canPlaceBridgePiece, nextBridgePiece } from "./stack-bridge";

describe("stack-bridge", () => {
  it("asks for books before the plank", () => {
    expect(nextBridgePiece([])).toBe("left");
    expect(nextBridgePiece(["left"])).toBe("right");
    expect(nextBridgePiece(["left", "right"])).toBe("plank");
    expect(nextBridgePiece(["left", "right", "plank"])).toBeNull();
  });

  it("only accepts the next piece", () => {
    expect(canPlaceBridgePiece([], "plank")).toBe(false);
    expect(canPlaceBridgePiece(["left"], "right")).toBe(true);
  });

  it("reaches test then held after the coin", () => {
    expect(bridgePhase(["left", "right"], false)).toBe("build");
    expect(bridgePhase(["left", "right", "plank"], false)).toBe("test");
    expect(bridgePhase(["left", "right", "plank"], true)).toBe("held");
  });
});
