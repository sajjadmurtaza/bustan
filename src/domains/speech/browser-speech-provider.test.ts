import { afterEach, describe, expect, it, vi } from "vitest";
import { createBrowserSpeechProvider } from "./browser-speech-provider";

class FakeUtterance {
  text: string;
  lang = "";
  rate = 1;
  pitch = 1;
  volume = 1;
  voice: SpeechSynthesisVoice | null = null;
  constructor(text: string) {
    this.text = text;
  }
}

function stubSynth(voices: Array<Pick<SpeechSynthesisVoice, "lang" | "name">> = []) {
  const speak = vi.fn();
  const cancel = vi.fn();
  const resume = vi.fn();
  const synth = {
    speak,
    cancel,
    resume,
    getVoices: () => voices as SpeechSynthesisVoice[],
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    paused: false,
  };
  Object.defineProperty(window, "speechSynthesis", {
    configurable: true,
    value: synth,
  });
  vi.stubGlobal("SpeechSynthesisUtterance", FakeUtterance);
  return synth;
}

afterEach(() => {
  vi.useRealTimers();
});

describe("browser speech provider", () => {
  it("speaks after cancel so Chrome does not drop the utterance", async () => {
    vi.useFakeTimers();
    const synth = stubSynth();
    const provider = createBrowserSpeechProvider();
    const pending = provider.speak({ text: "Find the biggest one.", locale: "en" });
    expect(synth.cancel).toHaveBeenCalled();
    expect(synth.speak).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(400);
    await pending;
    expect(synth.speak).toHaveBeenCalledOnce();
    const spoken = synth.speak.mock.calls[0]?.[0] as FakeUtterance;
    expect(spoken.pitch).toBe(1);
    expect(spoken.rate).toBeGreaterThanOrEqual(0.75);
    expect(spoken.rate).toBeLessThanOrEqual(0.85);
  });

  it("uses a clear child-like voice instead of Whisper", async () => {
    vi.useFakeTimers();
    const synth = stubSynth([
      { lang: "en-US", name: "Whisper" },
      { lang: "en-US", name: "Samantha" },
    ]);
    const provider = createBrowserSpeechProvider();
    const pending = provider.speak({ text: "Find the biggest one.", locale: "en" });
    await vi.advanceTimersByTimeAsync(400);
    await pending;
    const spoken = synth.speak.mock.calls[0]?.[0] as FakeUtterance;
    expect(spoken.voice?.name).toBe("Samantha");
  });

  it("drops a cancelled line before it starts", async () => {
    vi.useFakeTimers();
    const synth = stubSynth();
    const provider = createBrowserSpeechProvider();
    const first = provider.speak({ text: "First", locale: "en" });
    provider.stop();
    await vi.advanceTimersByTimeAsync(400);
    await first;
    expect(synth.speak).not.toHaveBeenCalled();
  });
});
