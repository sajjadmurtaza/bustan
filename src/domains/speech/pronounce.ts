import type { SupportedLocale } from "@/i18n/config";

/** Latin-script hints only. Arabic/Urdu text is left to a locale voice. */
const LATIN_ISLAMIC: Record<string, string> = {
  Allah: "Allaah",
  "Qur'an": "Kuran",
  Quran: "Kuran",
  Salah: "Salah",
  Sabr: "Sabr",
  Shukr: "Shukr",
  Amanah: "Amaanah",
  Ihsan: "Ihsaan",
  Sadaqah: "Sadaqah",
  "Jumu'ah": "Jumuah",
  Jumuah: "Jumuah",
  Dua: "Duaa",
};

export function pronounceForTts(text: string, locale: SupportedLocale): string {
  if (locale === "ar" || locale === "ur") return text;
  let next = text;
  for (const [from, to] of Object.entries(LATIN_ISLAMIC)) {
    next = next.replaceAll(from, to);
  }
  return next;
}
