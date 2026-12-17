import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LANGUAGE_MENU_LOCALES,
  LOCALE_CONFIG,
  RTL_LOCALES,
  SUPPORTED_LOCALES,
  htmlLang,
  localeDirection,
  parseLocale,
} from "./config";
import { loadMessages } from "@/i18n/load-messages";
import { localizeActivity } from "@/domains/activities/localize-activity";
import { createActivity } from "@/shared/testing/factories";

describe("locale config", () => {
  it("treats English as the default and only Arabic/Urdu as RTL", () => {
    expect(DEFAULT_LOCALE).toBe("en");
    expect(RTL_LOCALES).toEqual(["ar", "ur"]);
    expect(localeDirection("ar")).toBe("rtl");
    expect(localeDirection("ja")).toBe("ltr");
    expect(SUPPORTED_LOCALES).toHaveLength(14);
    expect(LOCALE_CONFIG.ar.nativeName).toBe("العربية");
    expect(LOCALE_CONFIG.ko.nativeName).toBe("한국어");
    expect(LOCALE_CONFIG.zh.nativeName).toBe("中文");
    expect(LOCALE_CONFIG.ru.nativeName).toBe("Русский");
    expect(htmlLang("zh")).toBe("zh-Hans");
    expect(htmlLang("ko")).toBe("ko");
    expect(SUPPORTED_LOCALES.every((code) => LOCALE_CONFIG[code].flag.length > 0)).toBe(
      true,
    );
    expect(LOCALE_CONFIG.ja.flag).toBe("🇯🇵");
    expect(LOCALE_CONFIG.ar.flag).toBe("🇸🇦");
  });

  it("lists the language menu as English first, then A–Z by English name", () => {
    expect(LANGUAGE_MENU_LOCALES[0]).toBe("en");
    expect([...LANGUAGE_MENU_LOCALES]).toEqual([
      "en",
      "ar",
      "bn",
      "fr",
      "de",
      "hi",
      "id",
      "ja",
      "ko",
      "zh",
      "ru",
      "es",
      "tr",
      "ur",
    ]);
    expect(new Set(LANGUAGE_MENU_LOCALES).size).toBe(SUPPORTED_LOCALES.length);
  });

  it("falls back to English for unsupported browser languages", () => {
    expect(parseLocale("pt-BR")).toBe("en");
    expect(parseLocale("ar-SA")).toBe("ar");
    expect(parseLocale("ko-KR")).toBe("ko");
    expect(parseLocale("zh-CN")).toBe("zh");
    expect(parseLocale("zh-Hans")).toBe("zh");
    expect(parseLocale("ru-RU")).toBe("ru");
    expect(parseLocale(undefined)).toBe("en");
  });
});

describe("loadMessages", () => {
  it("loads public copy for every locale the layout can request", async () => {
    const ur = await loadMessages("ur");
    const ar = await loadMessages("ar");
    expect(typeof ur.public.about).toBe("object");
    expect(typeof ar.public.about).toBe("object");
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
