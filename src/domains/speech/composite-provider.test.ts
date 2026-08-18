import { describe, expect, it } from "vitest";
import { createCompositeSpeechProvider } from "./composite-provider";
import type { SpeechProvider } from "./types";

function provider(
  label: string,
  available: boolean,
): SpeechProvider & { spoken: string[] } {
  const spoken: string[] = [];
  return {
    spoken,
    async speak(input) {
      spoken.push(`${label}:${input.text}`);
    },
    stop() {
      spoken.push(`${label}:stop`);
    },
    async isAvailable() {
      return available;
    },
  };
}

describe("composite speech provider", () => {
  it("uses the first available provider and stops all", async () => {
    const cloud = provider("cloud", false);
    const browser = provider("browser", true);
    const speech = createCompositeSpeechProvider([cloud, browser]);
    await speech.speak({ text: "Let's start!", locale: "en" });
    expect(cloud.spoken).toEqual([]);
    expect(browser.spoken).toEqual(["browser:Let's start!"]);
    speech.stop();
    expect(browser.spoken.at(-1)).toBe("browser:stop");
  });
});
