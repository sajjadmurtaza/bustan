import { logger } from "@/shared/lib/logger";
import { createBrowserSpeechProvider } from "./browser-speech-provider";
import { createCloudSpeechProvider } from "./cloud-speech-provider";
import { createCompositeSpeechProvider } from "./composite-provider";
import type { SpeakRequest, SpeechProvider } from "./types";

/**
 * One speech owner. UI asks to speak; it never touches speechSynthesis.
 * Cloud TTS, if added later, stays behind a server route — never a client key.
 */
export function createSpeechService(provider: SpeechProvider) {
  let token = 0;

  return {
    async speak(input: SpeakRequest) {
      if (input.kind === "quran") {
        logger.warn("Ordinary TTS must not recite Qur'an.");
        return;
      }
      const text = input.text.trim();
      if (!text) return;
      token += 1;
      const mine = token;
      provider.stop();
      if (mine !== token) return;
      await provider.speak({ ...input, text });
    },
    stop() {
      token += 1;
      provider.stop();
    },
    isAvailable: (locale: Parameters<SpeechProvider["isAvailable"]>[0]) =>
      provider.isAvailable(locale),
  };
}

export const speechService = createSpeechService(
  createCompositeSpeechProvider([
    createCloudSpeechProvider(),
    createBrowserSpeechProvider(),
  ]),
);
