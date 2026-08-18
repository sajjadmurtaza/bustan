import { beforeEach, describe, expect, it } from "vitest";
import { createChildActivationGuard } from "./child-activation";
import { markChildTransition, resetChildTransition } from "./child-nav-guard";

describe("child activation guard", () => {
  beforeEach(() => {
    resetChildTransition();
  });

  it("ignores a click that never received pointerdown on this control", () => {
    const guard = createChildActivationGuard();
    expect(guard.consume()).toBe(false);
  });

  it("ignores pointerdown while a child transition is hot", () => {
    markChildTransition();
    const guard = createChildActivationGuard({ arrivalGuard: true });
    guard.pointerDown();
    expect(guard.consume()).toBe(false);
  });

  it("accepts one armed tap, then locks repeats", () => {
    const guard = createChildActivationGuard({ arrivalGuard: true });
    guard.pointerDown();
    expect(guard.consume()).toBe(true);
    guard.pointerDown();
    expect(guard.consume()).toBe(false);
    guard.reset();
    guard.pointerDown();
    expect(guard.consume()).toBe(true);
  });

  it("can accept an immediate pointer on Home-style CTAs", () => {
    markChildTransition();
    const guard = createChildActivationGuard({ arrivalGuard: false });
    guard.pointerDown();
    expect(guard.consume()).toBe(true);
  });

  it("lets keyboard activate without waiting for the tap-through window", () => {
    const guard = createChildActivationGuard();
    guard.arm();
    expect(guard.consume()).toBe(true);
  });
});
