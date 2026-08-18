import { describe, expect, it } from "vitest";
import { parentSession } from "./parent-session";

describe("parentSession", () => {
  it("treats a fresh tab as unlocked and locks after Child Mode", () => {
    sessionStorage.clear();
    expect(parentSession.isUnlocked()).toBe(true);
    parentSession.lock();
    expect(parentSession.isUnlocked()).toBe(false);
    parentSession.unlock();
    expect(parentSession.isUnlocked()).toBe(true);
  });
});
