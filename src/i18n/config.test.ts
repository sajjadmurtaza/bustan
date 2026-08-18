import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LOCALE_CONFIG,
  RTL_LOCALES,
  SUPPORTED_LOCALES,
  localeDirection,
  parseLocale,
} from "./config";
import { localizeActivity } from "@/domains/activities/localize-activity";
import { createActivity } from "@/shared/testing/factories";

describe("locale config", () => {
  it("treats English as the default and only Arabic/Urdu as RTL", () => {
    expect(DEFAULT_LOCALE).toBe("en");
    expect(RTL_LOCALES).toEqual(["ar", "ur"]);
    expect(localeDirection("ar")).toBe("rtl");
    expect(localeDirection("ja")).toBe("ltr");
    expect(SUPPORTED_LOCALES).toHaveLength(11);
    expect(LOCALE_CONFIG.ar.nativeName).toBe("العربية");
  });

  it("falls back to English for unsupported browser languages", () => {
    expect(parseLocale("pt-BR")).toBe("en");
    expect(parseLocale("ar-SA")).toBe("ar");
    expect(parseLocale(undefined)).toBe("en");
  });
});

describe("activity localization", () => {
  it("keeps activity ids stable and overlays translated titles", () => {
    const activity = createActivity({
      id: "nature-grow-bean",
      title: "Grow Your First Bean",
    });
    const localized = localizeActivity(
      activity,
      { title: "Anbau deine erste Bohne", childTitle: "Bohne pflanzen!" },
      "de",
    );
    expect(localized.id).toBe("nature-grow-bean");
    expect(localized.title).toBe("Anbau deine erste Bohne");
    expect(localized.childTitle).toBe("Bohne pflanzen!");
    expect(localized.description).toBe(activity.description);
  });

  it("does not replace Qur'an translation unless the overlay is approved", () => {
    const activity = createActivity({
      islamicConnection: {
        characterTheme: "gratitude",
        explanation: "English explanation",
        contentReviewStatus: "approved",
        quran: {
          surah: 1,
          ayah: 2,
          arabic: "الْحَمْدُ لِلَّهِ",
          translation: "All praise is for Allah.",
          translationSource: "Saheeh International",
        },
      },
    });
    const blocked = localizeActivity(
      activity,
      { quranTranslation: "Unreviewed machine text", quranReviewStatus: "under_review" },
      "fr",
    );
    expect(blocked.islamicConnection?.quran?.translation).toBe(
      "All praise is for Allah.",
    );
    expect(blocked.islamicConnection?.quran?.arabic).toBe("الْحَمْدُ لِلَّهِ");
  });
});
