import { PUBLIC_CONTENT_DATE } from "../src/domains/marketing/public-catalog";
import {
  FEATURED_PUBLIC_ACTIVITIES,
  PUBLIC_AGE_SLUGS,
  PUBLIC_CATEGORY_SLUGS,
  isReservedPublicActivitySegment,
} from "../src/domains/marketing/public-catalog";
import {
  alternateUrls,
  indexableRests,
  isNoindexRest,
  jsonLd,
  localePath,
  seoFor,
} from "../src/domains/marketing/seo";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, htmlLang } from "../src/i18n/config";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";

const errors: string[] = [];

function fail(message: string) {
  errors.push(message);
}

for (const rest of indexableRests()) {
  if (isNoindexRest(rest)) fail(`indexable rest is noindex: ${rest}`);
  for (const locale of SUPPORTED_LOCALES) {
    const slug = rest.startsWith("activities/") ? rest.slice("activities/".length) : "";
    const topic = slug && !isReservedPublicActivitySegment(slug) ? slug : undefined;
    const seo = seoFor(localePath(locale, rest), topic);
    if (seo.title.length < 8) fail(`short title ${locale}/${rest}`);
    if (seo.description.length < 16) fail(`short description ${locale}/${rest}`);
    if (seo.robots !== "index, follow") fail(`not indexable ${locale}/${rest}`);
    const alts = alternateUrls(localePath(locale, rest));
    if (alts.length !== SUPPORTED_LOCALES.length) {
      fail(`hreflang count ${locale}/${rest}`);
    }
    if (alts.some((item) => item.hreflang !== htmlLang(item.locale))) {
      fail(`hreflang tag mismatch ${locale}/${rest}`);
    }
    if (seo.title === seoFor(localePath(DEFAULT_LOCALE, rest), topic).title && locale !== DEFAULT_LOCALE) {
      fail(`English title leftover ${locale}/${rest}`);
    }
  }
}

for (const rest of [
  "child",
  "child/mission/x",
  "onboarding",
  "parents/home",
  "parents/settings",
  "parents/activities",
  "parents/activities/nature-grow-bean",
  "parents/help",
  "dev/celebration",
]) {
  if (!isNoindexRest(rest)) fail(`expected noindex: ${rest}`);
}

const map = sitemap();
if (
  map.some((entry) =>
    /\/child|\/parents\/home|\/parents\/settings|\/parents\/activities/.test(entry.url),
  )
) {
  fail("sitemap includes a private route");
}
if (!map.some((entry) => entry.url.endsWith("/en/activities/grow-a-bean"))) {
  fail("sitemap missing grow-a-bean");
}
const homeEn = map.find((entry) => entry.url.endsWith("/en"));
const sitemapLangs = homeEn?.alternates?.languages ?? {};
for (const locale of SUPPORTED_LOCALES) {
  const tag = htmlLang(locale);
  if (!sitemapLangs[tag]?.endsWith(`/${locale}`)) {
    fail(`sitemap missing hreflang ${tag} for /${locale}`);
  }
}
if (!sitemapLangs["x-default"]?.endsWith(`/${DEFAULT_LOCALE}`)) {
  fail("sitemap missing x-default English home");
}
if (!map.some((entry) => entry.url.endsWith("/ja"))) fail("sitemap missing Japanese home");
if (!map.some((entry) => entry.url.endsWith("/ar"))) fail("sitemap missing Arabic home");
if (
  map.some(
    (entry) =>
      entry.lastModified instanceof Date &&
      entry.lastModified.toISOString().slice(0, 10) !== PUBLIC_CONTENT_DATE,
  )
) {
  fail(`sitemap lastModified should be ${PUBLIC_CONTENT_DATE}`);
}

const robotsFile = robots();
const disallow =
  robotsFile.rules === undefined ? [] : ([robotsFile.rules].flat()[0]?.disallow ?? []);
const needed = [
  "/*/child",
  "/*/parents/home",
  "/*/parents/settings",
  "/*/parents/activities",
];
for (const rule of needed) {
  if (!disallow.includes(rule)) fail(`robots missing ${rule}`);
}

const home = jsonLd("/en");
const graph = home["@graph"] as { "@type": string }[];
if (!graph.some((item) => item["@type"] === "Organization"))
  fail("home missing Organization");
if (!graph.some((item) => item["@type"] === "WebSite")) fail("home missing WebSite");
if (!graph.some((item) => item["@type"] === "FAQPage")) fail("home missing FAQPage");

const bean = jsonLd("/en/activities/grow-a-bean", "Grow a Bean");
const beanGraph = bean["@graph"] as { "@type": string }[];
if (!beanGraph.some((item) => item["@type"] === "BreadcrumbList")) {
  fail("activity missing BreadcrumbList");
}
if (!beanGraph.some((item) => item["@type"] === "LearningResource")) {
  fail("activity missing LearningResource");
}

const slugs = FEATURED_PUBLIC_ACTIVITIES.map((item) => item.slug);
if (new Set(slugs).size !== slugs.length) fail("duplicate public slugs");
for (const slug of slugs) {
  if (isReservedPublicActivitySegment(slug)) fail(`featured slug reserved: ${slug}`);
}
if (PUBLIC_CATEGORY_SLUGS.length !== 6) fail("expected six category landings");
if (PUBLIC_AGE_SLUGS.length !== 2) fail("expected two age landings");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("SEO validation passed.");
console.log(`indexable rests: ${indexableRests().length}`);
console.log(`sitemap urls: ${map.length}`);
