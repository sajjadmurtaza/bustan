import type { SupportedLocale } from "@/i18n/config";
import { pickVoiceLang } from "./locale-voices";
import { pronounceForTts } from "./pronounce";
import type { SpeakRequest, SpeechProvider } from "./types";

function synth(): SpeechSynthesis | null {
  if (typeof window === "undefined") return null;
  return window.speechSynthesis ?? null;
}

function voicesOf(api: SpeechSynthesis): Promise<SpeechSynthesisVoice[]> {
  const ready = api.getVoices();
  if (ready.length) return Promise.resolve(ready);
  return new Promise((resolve) => {
    const finish = () => {
      api.removeEventListener("voiceschanged", finish);
      resolve(api.getVoices());
    };
    api.addEventListener("voiceschanged", finish);
    window.setTimeout(finish, 280);
  });
}

export function createBrowserSpeechProvider(): SpeechProvider {
  let generation = 0;

  return {
    async speak(input: SpeakRequest) {
      const api = synth();
      if (!api) return;
      const mine = ++generation;
      api.cancel();
      if (api.paused) api.resume();
      // Chrome drops speak() in the same tick as cancel().
      await new Promise<void>((resolve) => {
        window.setTimeout(resolve, 40);
      });
      if (mine !== generation) return;
      const utterance = new SpeechSynthesisUtterance(
        pronounceForTts(input.text, input.locale),
      );
      utterance.lang = input.locale;
      utterance.rate = input.rate ?? (input.voiceRole === "character" ? 0.92 : 0.88);
      utterance.pitch = input.voiceRole === "character" ? 1.08 : 1.04;
      utterance.volume = 1;
      const voice = pickVoiceLang(await voicesOf(api), input.locale);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      }
      api.speak(utterance);
    },
    stop() {
      generation += 1;
      synth()?.cancel();
    },
    async isAvailable(locale: SupportedLocale) {
      const api = synth();
      if (!api) return false;
      return Boolean(pickVoiceLang(api.getVoices(), locale));
    },
  };
}
