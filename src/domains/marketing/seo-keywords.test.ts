import { describe, expect, it } from "vitest";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/i18n/config";
import {
  KEYWORD_LANGS,
  KEYWORD_PAIRS,
  keywordsFor,
} from "./seo-keywords";

describe("seo-keywords", () => {
  it("covers every supported locale with native pair fields", () => {
    expect(KEYWORD_LANGS).toEqual(SUPPORTED_LOCALES);
    expect(KEYWORD_PAIRS.length).toBeGreaterThanOrEqual(10);
    expect(KEYWORD_PAIRS.length).toBeLessThanOrEqual(12);

    for (const locale of SUPPORTED_LOCALES) {
      expect(keywordsFor(locale)).toHaveLength(KEYWORD_PAIRS.length);
    }
  });

  it("keeps non-English keywords mostly distinct from English", () => {
    const en = keywordsFor("en");
    for (const locale of SUPPORTED_LOCALES.filter((code) => code !== "en")) {
      const local = keywordsFor(locale as SupportedLocale);
      const differ = local.filter((kw, i) => {
        const english = en[i]!;
        if (kw !== english) return true;
        return /^bustan$/i.test(kw.trim());
      }).length;
      expect(differ / local.length).toBeGreaterThanOrEqual(0.7);
    }
  });

  it("ships home commercial intents without child PII", () => {
    const keys = KEYWORD_PAIRS.map((pair) => pair.key);
    expect(keys).toEqual(
      expect.arrayContaining([
        "brand",
        "muslim-kids-activities",
        "screen-free-muslim-kids",
        "islamic-character-for-kids",
        "ramadan-kids",
        "real-world-missions",
      ]),
    );
    const blob = KEYWORD_PAIRS.flatMap((pair) =>
      SUPPORTED_LOCALES.map((locale) => pair[locale]),
    ).join(" ");
    expect(blob).not.toMatch(/\b(ahmad|fatima|caspar_id|@)\b/i);
  });
});
