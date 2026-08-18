import type { SupportedLocale } from "@/i18n/config";
import type { SpeakRequest, SpeechProvider } from "./types";

const cache = new Map<string, string>();

function cacheKey(input: SpeakRequest): string {
  return `${input.locale}:${input.voiceRole ?? "guide"}:${input.text}`;
}

/**
 * Server-route TTS. Keys stay on the server. Missing audio falls through.
 */
export function createCloudSpeechProvider(): SpeechProvider {
  let current: HTMLAudioElement | null = null;

  return {
    async speak(input: SpeakRequest) {
      const key = cacheKey(input);
      const url = cache.get(key) ?? (await fetchCloudAudio(input));
      if (!url) throw new Error("cloud-unavailable");
      cache.set(key, url);
      current?.pause();
      const audio = new Audio(url);
      current = audio;
      await audio.play();
    },
    stop() {
      current?.pause();
      current = null;
    },
    async isAvailable(locale: SupportedLocale) {
      void locale;
      if (typeof window === "undefined") return false;
      return Boolean(window.localStorage.getItem("bustan.cloudVoice"));
    },
  };
}

async function fetchCloudAudio(input: SpeakRequest): Promise<string | null> {
  const response = await fetch("/api/voice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: input.text,
      locale: input.locale,
      rate: input.rate,
    }),
  });
  if (response.status === 204 || !response.ok) return null;
  const blob = await response.blob();
  if (!blob.size) return null;
  return URL.createObjectURL(blob);
}
