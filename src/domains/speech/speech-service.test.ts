import { describe, expect, it, vi } from "vitest";
import { createSpeechService } from "./speech-service";
import type { SpeechProvider } from "./types";

function fakeProvider(): SpeechProvider & { spoken: string[] } {
  const spoken: string[] = [];
  return {
    spoken,
    async speak(input) {
      spoken.push(input.text);
    },
    stop() {
      spoken.push("STOP");
    },
    async isAvailable() {
      return true;
    },
  };
}

describe("speechService", () => {
  it("cancels the current line before a replay and never TTS-recites Qur'an", async () => {
    const provider = fakeProvider();
    const speech = createSpeechService(provider);
    await speech.speak({ text: "Find the biggest one.", locale: "en" });
    await speech.speak({ text: "Find the biggest one.", locale: "en" });
    expect(provider.spoken.filter((item) => item === "STOP").length).toBeGreaterThan(0);
    expect(provider.spoken.filter((item) => item.startsWith("Find")).length).toBe(2);
    await speech.speak({ text: "بسم الله", locale: "ar", kind: "quran" });
    expect(provider.spoken.some((item) => item.includes("بسم"))).toBe(false);
  });

  it("does not speak empty text", async () => {
    const provider = fakeProvider();
    const speech = createSpeechService(provider);
    const speak = vi.spyOn(provider, "speak");
    await speech.speak({ text: "   ", locale: "en" });
    expect(speak).not.toHaveBeenCalled();
  });
});
