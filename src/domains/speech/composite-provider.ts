import type { SupportedLocale } from "@/i18n/config";
import type { SpeakRequest, SpeechProvider } from "./types";

export function createCompositeSpeechProvider(
  providers: SpeechProvider[],
): SpeechProvider {
  return {
    async speak(input: SpeakRequest) {
      for (const provider of providers) {
        try {
          if (await provider.isAvailable(input.locale)) {
            await provider.speak(input);
            return;
          }
        } catch {
          // Next provider. Voice must never break the mission.
        }
      }
    },
    stop() {
      for (const provider of providers) provider.stop();
    },
    async isAvailable(locale: SupportedLocale) {
      for (const provider of providers) {
        if (await provider.isAvailable(locale)) return true;
      }
      return false;
    },
  };
}
