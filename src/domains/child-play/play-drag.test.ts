import { describe, expect, it } from "vitest";
import {
  deriveDragState,
  dragCursor,
  isLifted,
  touchLiftOffset,
} from "./play-drag";

describe("play-drag", () => {
  it("starts idle and uses grab", () => {
    const state = deriveDragState({
      pointerDown: false,
      moved: false,
      overValid: false,
      holding: false,
      success: false,
    });
    expect(state).toBe("idle");
    expect(dragCursor(state)).toBe("grab");
    expect(isLifted(state)).toBe(false);
  });

  it("lifts on press before the pointer moves", () => {
    const state = deriveDragState({
      pointerDown: true,
      moved: false,
      overValid: false,
      holding: true,
      success: false,
    });
    expect(state).toBe("pressed");
    expect(isLifted(state)).toBe(true);
    expect(dragCursor(state)).toBe("grabbing");
  });

  it("becomes dragging after a move, then over-valid-target near the pot", () => {
    const dragging = deriveDragState({
      pointerDown: true,
      moved: true,
      overValid: false,
      holding: true,
      success: false,
    });
    expect(dragging).toBe("dragging");
    const over = deriveDragState({
      pointerDown: true,
      moved: true,
      overValid: true,
      holding: true,
      success: false,
    });
    expect(over).toBe("over-valid-target");
  });

  it("does not treat a wrong area as a valid target", () => {
    const state = deriveDragState({
      pointerDown: true,
      moved: true,
      overValid: false,
      holding: true,
      success: false,
    });
    expect(state).not.toBe("over-valid-target");
    expect(state).toBe("dragging");
  });

  it("offsets only touch pointers so the object is not under the finger", () => {
    expect(touchLiftOffset("touch")).toBe(-28);
    expect(touchLiftOffset("mouse")).toBe(0);
    expect(touchLiftOffset("pen")).toBe(0);
  });

  it("marks success after a correct drop", () => {
    expect(
      deriveDragState({
        pointerDown: false,
        moved: false,
        overValid: false,
        holding: false,
        success: true,
      }),
    ).toBe("success");
  });
});
