import type { SupportedLocale } from "@/i18n/config";

export type VoiceRole = "guide" | "character";

export type SpeakKind = "instruction" | "quran";

export type SpeakRequest = {
  text: string;
  locale: SupportedLocale;
  voiceRole?: VoiceRole;
  rate?: number;
  /** Qur'an recitation must never go through ordinary TTS. */
  kind?: SpeakKind;
};

export interface SpeechProvider {
  speak(input: SpeakRequest): Promise<void>;
  stop(): void;
  isAvailable(locale: SupportedLocale): Promise<boolean>;
}
