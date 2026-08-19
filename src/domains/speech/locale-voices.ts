import type { SupportedLocale } from "@/i18n/config";
import { DEFAULT_LOCALE, parseLocale } from "@/i18n/config";

/** BCP-47 tags to try, in order, for each app locale. */
export const VOICE_CANDIDATES: Record<SupportedLocale, readonly string[]> = {
  en: ["en-US", "en-GB", "en"],
  ar: ["ar-SA", "ar-AE", "ar-XA", "ar"],
  ur: ["ur-IN", "ur-PK", "ur"],
  ja: ["ja-JP", "ja"],
  de: ["de-DE", "de"],
  fr: ["fr-FR", "fr"],
  hi: ["hi-IN", "hi"],
  bn: ["bn-IN", "bn-BD", "bn"],
  tr: ["tr-TR", "tr"],
  es: ["es-ES", "es-MX", "es"],
  id: ["id-ID", "id"],
  ko: ["ko-KR", "ko"],
  zh: ["zh-CN", "zh-Hans", "zh"],
  ru: ["ru-RU", "ru"],
};

export type VoiceLike = {
  lang: string;
  name?: string;
  localService?: boolean;
  default?: boolean;
};

const AVOID = [
  "whisper",
  "albert",
  "bad news",
  "bahh",
  "bells",
  "boing",
  "bubbles",
  "cellos",
  "deranged",
  "good news",
  "hysterical",
  "organ",
  "trinoids",
  "zarvox",
  "jester",
];

const CHILD_HINTS = ["junior", "princess", "child", "kid", "girl"];
const CLEAR_HINTS = [
  "samantha",
  "karen",
  "moira",
  "tessa",
  "serena",
  "aria",
  "jenny",
  "nova",
  "siri",
  "google",
  "neural",
  "natural",
  "enhanced",
  "premium",
  "female",
  "woman",
  "laila",
  "hoda",
  "maged",
  "majed",
];

function matchesLocale(lang: string, locale: SupportedLocale): boolean {
  const normalized = lang.toLowerCase().replace("_", "-");
  const wanted = VOICE_CANDIDATES[locale];
  return wanted.some(
    (tag) =>
      normalized === tag.toLowerCase() ||
      normalized === tag.split("-")[0] ||
      normalized.startsWith(`${tag.split("-")[0]}-`),
  );
}

function voiceScore(voice: VoiceLike, locale: SupportedLocale): number {
  const name = (voice.name ?? "").toLowerCase();
  if (AVOID.some((item) => name.includes(item))) return -1000;
  let score = 0;
  const lang = voice.lang.toLowerCase().replace("_", "-");
  const wanted = VOICE_CANDIDATES[locale];
  if (wanted.some((tag) => lang === tag.toLowerCase())) score += 8;
  if (CHILD_HINTS.some((item) => name.includes(item))) score += 50;
  if (CLEAR_HINTS.some((item) => name.includes(item))) score += 28;
  if (name.includes("compact") || name.includes("eloquence")) score -= 20;
  if (voice.localService) score += 4;
  if (voice.default) score += 1;
  return score;
}

export function pickVoiceLang<T extends VoiceLike>(
  voices: readonly T[],
  locale: SupportedLocale,
): T | null {
  const matching = voices.filter((voice) => matchesLocale(voice.lang, locale));
  if (!matching.length) return null;
  return (
    [...matching].sort((a, b) => voiceScore(b, locale) - voiceScore(a, locale))[0] ?? null
  );
}

/**
 * Language for speech: parent/app choice first, never geolocation.
 * 1. saved preferred locale 2. active route locale 3. device locale 4. English
 */
export function resolveSpeechLocale(input: {
  preferredLocale?: string | null;
  routeLocale?: string | null;
  deviceLocale?: string | null;
}): SupportedLocale {
  if (input.preferredLocale) return parseLocale(input.preferredLocale);
  if (input.routeLocale) return parseLocale(input.routeLocale);
  if (input.deviceLocale) return parseLocale(input.deviceLocale);
  return DEFAULT_LOCALE;
}
