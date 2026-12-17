import { describe, expect, it } from "vitest";
import { SUPPORTED_LOCALES, htmlLang } from "@/i18n/config";
import { FAQS } from "./seo-copy";
import {
  PUBLIC_RESTS,
  alternateUrls,
  indexableRests,
  isNoindexRest,
  localePath,
  seoFor,
} from "./seo";

describe("SEO QA gates", () => {
  it("keeps indexable pages titled, described, canonical-ready, and out of noindex", () => {
    const titles = new Map<string, string>();
    for (const rest of indexableRests()) {
      expect(isNoindexRest(rest)).toBe(false);
      for (const locale of SUPPORTED_LOCALES) {
        const topic = rest.startsWith("activities/")
          ? rest.slice("activities/".length)
          : undefined;
        const seo = seoFor(localePath(locale, rest), topic);
        expect(seo.title.length).toBeGreaterThan(8);
        expect(seo.description.length).toBeGreaterThan(16);
        expect(seo.robots).toBe("index, follow");
        const key = `${locale}:${seo.title}`;
        expect(titles.has(key), key).toBe(false);
        titles.set(key, rest);
        const alts = alternateUrls(localePath(locale, rest));
        expect(alts.map((item) => item.hreflang).sort()).toEqual(
          [...SUPPORTED_LOCALES].map(htmlLang).sort(),
        );
        expect(alts.every((item) => item.href.startsWith("http"))).toBe(true);
        expect(new Set(alts.map((item) => item.href)).size).toBe(
          SUPPORTED_LOCALES.length,
        );
      }
    }
    expect(PUBLIC_RESTS).toEqual(indexableRests());
  });

  it("does not put private utility rests in the sitemap list", () => {
    expect(indexableRests().some((rest) => isNoindexRest(rest))).toBe(false);
    expect(isNoindexRest("child")).toBe(true);
    expect(isNoindexRest("onboarding")).toBe(true);
    expect(isNoindexRest("parents/home")).toBe(true);
    expect(isNoindexRest("parents/now")).toBe(true);
  });

  it("gives every locale a full FAQ set", () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(FAQS[locale].length).toBe(FAQS.en.length);
      expect(FAQS[locale].every((item) => item.q.length > 4 && item.a.length > 16)).toBe(
        true,
      );
    }
  });
});
