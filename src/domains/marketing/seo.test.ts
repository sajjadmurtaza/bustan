import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/domains/activities/seed";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, htmlLang } from "@/i18n/config";
import { FAQS } from "./seo-copy";
import {
  OG_LOCALE,
  PUBLIC_RESTS,
  absoluteUrl,
  alternateUrls,
  breadcrumbs,
  indexableRests,
  isNoindexRest,
  jsonLd,
  localeFromPath,
  localePath,
  restPath,
  seoFor,
  siteUrl,
  switchLocale,
} from "./seo";

describe("locale helpers", () => {
  it("builds locale paths without a trailing slash on home", () => {
    expect(localePath("en")).toBe("/en");
    expect(localePath("ar", "parents/activities")).toBe("/ar/parents/activities");
  });

  it("switches locale while keeping the rest of the path", () => {
    expect(switchLocale("/en/parents/activities", "de")).toBe("/de/parents/activities");
    expect(restPath("/ja/parents/home")).toBe("parents/home");
    expect(localeFromPath("/ur/child")).toBe("ur");
    expect(localeFromPath("/unknown")).toBe(DEFAULT_LOCALE);
  });
});

describe("seoFor", () => {
  it("gives each public route a unique English title", () => {
    const titles = PUBLIC_RESTS.filter(
      (rest) => !rest.startsWith("parents/activities/"),
    ).map((rest) => seoFor(localePath("en", rest)).title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(indexableRests()).not.toContain("child");
    expect(indexableRests()).toContain("activities");
    expect(indexableRests()).toContain("activities/grow-a-bean");
    expect(indexableRests()).not.toContain("parents/activities");
  });

  it("marks child, onboarding, and parent dashboards as noindex", () => {
    expect(seoFor("/en/child").robots).toBe("noindex, nofollow");
    expect(seoFor("/en/child/mission/think-count-spoons").robots).toBe(
      "noindex, nofollow",
    );
    expect(seoFor("/en/onboarding").robots).toBe("noindex, nofollow");
    expect(seoFor("/en/parents/home").robots).toBe("noindex, nofollow");
    expect(seoFor("/en/parents/settings").robots).toBe("noindex, nofollow");
    expect(seoFor("/en/dev/celebration").robots).toBe("noindex, nofollow");
    expect(seoFor("/en").robots).toBe("index, follow");
    expect(seoFor("/en/parents").robots).toBe("index, follow");
    expect(seoFor("/en/parents/activities").robots).toBe("noindex, nofollow");
    expect(seoFor("/en/parents/help").robots).toBe("noindex, nofollow");
    expect(seoFor("/en/activities/grow-a-bean").robots).toBe("index, follow");
    expect(isNoindexRest("study/review")).toBe(false);
  });

  it("uses 404 copy for unknown public paths", () => {
    expect(seoFor("/en/not-a-page").title).toMatch(/not found/i);
  });

  it("names activity pages from the topic when provided", () => {
    expect(seoFor("/en/activities/grow-a-bean", "Grow Your First Bean").title).toContain(
      "Grow Your First Bean",
    );
    expect(seoFor("/en/activities/grow-a-bean").title).toContain("grow-a-bean");
    expect(
      seoFor(
        "/en/activities/grow-a-bean",
        "Grow Your First Bean",
        "Plant a bean and watch it grow.",
      ).description,
    ).toBe("Plant a bean and watch it grow.");
  });
});

describe("hreflang and schema", () => {
  it("emits reciprocal alternates for every supported locale", () => {
    const alts = alternateUrls("/de/parents");
    expect(alts.map((item) => item.hreflang).sort()).toEqual(
      [...SUPPORTED_LOCALES].map(htmlLang).sort(),
    );
    expect(alts.find((item) => item.locale === "zh")?.hreflang).toBe("zh-Hans");
    expect(alts.every((item) => item.href.startsWith(siteUrl()))).toBe(true);
    expect(alts.find((item) => item.locale === "en")?.href).toBe(
      `${siteUrl()}/en/parents`,
    );
    expect(alts.map((item) => item.locale)).toEqual(
      expect.arrayContaining(["ko", "zh", "ru", "es"]),
    );
    expect(Object.keys(OG_LOCALE).sort()).toEqual([...SUPPORTED_LOCALES].sort());
    for (const locale of SUPPORTED_LOCALES) {
      if (locale === DEFAULT_LOCALE) continue;
      expect(seoFor(localePath(locale)).title).not.toBe(seoFor("/en").title);
      expect(seoFor(localePath(locale)).description).not.toBe(seoFor("/en").description);
    }
  });

  it("adds FAQ schema only on home", () => {
    const home = jsonLd("/en");
    const graph = home["@graph"] as { "@type": string; mainEntity?: unknown[] }[];
    const faq = graph.find((item) => item["@type"] === "FAQPage");
    expect(graph.some((item) => item["@type"] === "Organization")).toBe(true);
    expect(graph.some((item) => item["@type"] === "WebSite")).toBe(true);
    expect(faq?.mainEntity).toHaveLength(FAQS.en.length);
    const library = jsonLd("/en/parents/activities");
    const libraryGraph = library["@graph"] as { "@type": string }[];
    expect(libraryGraph.some((item) => item["@type"] === "FAQPage")).toBe(false);
  });

  it("uses the locale description on WebSite schema", () => {
    const graph = jsonLd("/ar")["@graph"] as { "@type": string; description?: string }[];
    const site = graph.find((item) => item["@type"] === "WebSite");
    expect(site?.description).toBe(seoFor("/ar").description);
    expect(site?.description).not.toBe(seoFor("/en").description);
  });

  it("builds breadcrumbs for the library and an activity", () => {
    const crumbs = breadcrumbs("en", "activities/grow-a-bean", "Grow Your First Bean");
    expect(crumbs[0]?.path).toBe("/en");
    expect(crumbs.at(-1)?.name).toBe("Grow Your First Bean");
    expect(crumbs.at(-1)?.path).toBe("/en/activities/grow-a-bean");
    expect(breadcrumbs("en", "").length).toBe(1);
  });

  it("covers remaining helpers and schema branches", () => {
    expect(seoFor("/ar/parents").title.length).toBeGreaterThan(8);
    expect(seoFor("/en/activities").title).toMatch(/activities/i);
    expect(absoluteUrl("og.svg")).toBe(`${siteUrl()}/og.svg`);
    expect(absoluteUrl("/og.svg")).toBe(`${siteUrl()}/og.svg`);
    expect(ACTIVITIES.length).toBeGreaterThan(20);
    expect(
      (
        jsonLd("/en/activities/grow-a-bean", "Bean")["@graph"] as {
          "@type": string;
        }[]
      ).some((item) => item["@type"] === "LearningResource"),
    ).toBe(true);
    expect(jsonLd("en/parents")["@graph"]).toBeTruthy();
    expect(breadcrumbs("en", "parents").length).toBe(2);
  });
});
