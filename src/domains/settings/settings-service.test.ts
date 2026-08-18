import { beforeEach, describe, expect, it } from "vitest";
import { resetMemoryStore } from "@/lib/store/local-store";
import { parentGate } from "./parent-gate";
import { settingsService } from "./settings-service";

describe("settingsService", () => {
  beforeEach(() => {
    resetMemoryStore();
  });

  it("stores a four-digit PIN and rejects invalid pins", () => {
    settingsService.setPin("1234");
    expect(settingsService.get().parentPin).toBeTruthy();
    expect(() => settingsService.setPin("12")).toThrow(/4 digits/);
    settingsService.setPin(null);
    expect(settingsService.get().parentPin).toBeNull();
  });

  it("updates accessibility without touching other settings", () => {
    settingsService.updateAccessibility({ reducedMotion: true, textScale: "large" });
    expect(settingsService.get().accessibility.reducedMotion).toBe(true);
    expect(settingsService.get().accessibility.textScale).toBe("large");
    expect(settingsService.get().accessibility.sound).toBe(true);
  });

  it("verifies a stored PIN through the parent gate", () => {
    settingsService.setPin("2468");
    const challenge = parentGate.challenge();
    expect(challenge.type).toBe("pin");
    expect(parentGate.verify("2468", challenge)).toBe(true);
    expect(parentGate.verify("0000", challenge)).toBe(false);
  });

  it("mute-all turns off every child audio channel and unmute restores defaults", () => {
    settingsService.updateAccessibility({ sound: true, voice: true, ambientSound: true });
    settingsService.updateAccessibility({
      sound: false,
      voice: false,
      ambientSound: false,
    });
    const muted = settingsService.get().accessibility;
    expect(muted.sound).toBe(false);
    expect(muted.voice).toBe(false);
    expect(muted.ambientSound).toBe(false);
    settingsService.updateAccessibility({ sound: true, voice: true, ambientSound: true });
    const restored = settingsService.get().accessibility;
    expect(restored.sound).toBe(true);
    expect(restored.voice).toBe(true);
    expect(restored.ambientSound).toBe(true);
  });

  it("uses a math challenge when no PIN is set", () => {
    const challenge = parentGate.challenge();
    expect(challenge.type).toBe("math");
    if (challenge.type !== "math") return;
    expect(parentGate.verify(String(challenge.a + challenge.b), challenge)).toBe(true);
    expect(parentGate.verify("0", challenge)).toBe(false);
  });
});
