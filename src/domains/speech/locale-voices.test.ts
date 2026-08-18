import { describe, expect, it } from "vitest";
import { pickVoiceLang, resolveSpeechLocale } from "./locale-voices";

describe("pickVoiceLang", () => {
  it("prefers an exact BCP-47 tag, then a language prefix", () => {
    const voices = [
      { lang: "de-DE", name: "Anna" },
      { lang: "en-US", name: "Samantha" },
      { lang: "ar-SA", name: "Maged" },
    ];
    expect(pickVoiceLang(voices, "de")?.lang).toBe("de-DE");
    expect(pickVoiceLang(voices, "ar")?.lang).toBe("ar-SA");
    expect(pickVoiceLang([{ lang: "hi", name: "Lekha" }], "hi")?.lang).toBe("hi");
    expect(pickVoiceLang([{ lang: "en-US", name: "Samantha" }], "ja")).toBeNull();
  });

  it("skips whispery novelty voices and prefers a clear child-like voice", () => {
    const voices = [
      { lang: "en-US", name: "Whisper" },
      { lang: "en-US", name: "Albert" },
      { lang: "en-US", name: "Samantha" },
    ];
    expect(pickVoiceLang(voices, "en")?.name).toBe("Samantha");
  });

  it("prefers a child voice when the system has one", () => {
    const voices = [
      { lang: "en-US", name: "Fred" },
      { lang: "en-US", name: "Junior" },
      { lang: "en-GB", name: "Daniel" },
    ];
    expect(pickVoiceLang(voices, "en")?.name).toBe("Junior");
  });
});

describe("resolveSpeechLocale", () => {
  it("never uses location; parent choice wins over device", () => {
    expect(
      resolveSpeechLocale({
        preferredLocale: "ur",
        routeLocale: "de",
        deviceLocale: "ja-JP",
      }),
    ).toBe("ur");
    expect(resolveSpeechLocale({ routeLocale: "ar", deviceLocale: "en-US" })).toBe("ar");
    expect(resolveSpeechLocale({ deviceLocale: "fr-FR" })).toBe("fr");
    expect(resolveSpeechLocale({})).toBe("en");
  });
});
