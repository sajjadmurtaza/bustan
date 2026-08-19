import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ACTIVITIES } from "../src/domains/activities/seed";
import {
  LOCALE_CONFIG,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "../src/i18n/config";
import { MESSAGE_NAMESPACES } from "../src/i18n/load-messages";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors: string[] = [];

function load(locale: SupportedLocale, ns: string): unknown {
  const file = join(root, "src/i18n/locales", locale, `${ns}.json`);
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(
      `${locale}/${ns}.json: ${error instanceof Error ? error.message : error}`,
    );
    return {};
  }
}

function keys(value: unknown, prefix = ""): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    keys(child, prefix ? `${prefix}.${key}` : key),
  );
}

function leafKind(value: unknown): "array" | "object" | "string" | "other" {
  if (Array.isArray(value)) return "array";
  if (value && typeof value === "object") return "object";
  if (typeof value === "string") return "string";
  return "other";
}

function leafKinds(value: unknown, prefix = ""): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return prefix ? { [prefix]: leafKind(value) } : {};
  }
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      Object.entries(leafKinds(child, prefix ? `${prefix}.${key}` : key)),
    ),
  );
}

function placeholders(value: unknown): string[] {
  if (typeof value === "string") {
    return [...value.matchAll(/\{([a-zA-Z]+)/g)].flatMap((match) =>
      match[1] ? [match[1]] : [],
    );
  }
  if (Array.isArray(value)) return value.flatMap(placeholders);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(placeholders);
  }
  return [];
}

function emptyLeaves(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return value.trim() ? [] : [prefix];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      typeof item === "string" && !item.trim() ? [`${prefix}[${index}]`] : [],
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      emptyLeaves(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [];
}

const REQUIRED_ACTIVITY_FIELDS = [
  "title",
  "childTitle",
  "description",
  "instructions",
  "safety",
  "parentSupport",
] as const;

const english = Object.fromEntries(MESSAGE_NAMESPACES.map((ns) => [ns, load("en", ns)]));

for (const locale of SUPPORTED_LOCALES) {
  const config = LOCALE_CONFIG[locale];
  if (config.direction !== (locale === "ar" || locale === "ur" ? "rtl" : "ltr")) {
    errors.push(`${locale}: unexpected direction ${config.direction}`);
  }
  for (const ns of MESSAGE_NAMESPACES) {
    const actual = load(locale, ns);
    const expected = new Set(keys(english[ns]));
    const found = new Set(keys(actual));
    for (const key of expected) {
      if (!found.has(key)) errors.push(`${locale}/${ns}: missing ${key}`);
    }
    for (const key of found) {
      if (!expected.has(key)) errors.push(`${locale}/${ns}: extra ${key}`);
    }
    const expectedKinds = leafKinds(english[ns]);
    const actualKinds = leafKinds(actual);
    for (const key of expected) {
      if (
        expectedKinds[key] &&
        actualKinds[key] &&
        expectedKinds[key] !== actualKinds[key]
      ) {
        errors.push(
          `${locale}/${ns}: ${key} is ${actualKinds[key]}, English is ${expectedKinds[key]}`,
        );
      }
    }
    for (const leaf of emptyLeaves(actual, `${locale}/${ns}`)) {
      if (
        !leaf.includes("quran") &&
        !leaf.includes("hadith") &&
        !leaf.includes("islamic")
      ) {
        errors.push(`empty: ${leaf}`);
      }
    }
    const expectedPh = placeholders(english[ns]).sort().join(",");
    const actualPh = placeholders(actual).sort().join(",");
    if (expectedPh !== actualPh && ns !== "activities") {
      errors.push(`${locale}/${ns}: interpolation tokens drifted from English`);
    }
  }

  const activities = load(locale, "activities") as Record<string, unknown>;
  for (const activity of ACTIVITIES) {
    const overlay = activities[activity.id];
    if (!overlay || typeof overlay !== "object") {
      errors.push(`${locale}/activities: missing ${activity.id}`);
      continue;
    }
    const row = overlay as Record<string, unknown>;
    for (const field of REQUIRED_ACTIVITY_FIELDS) {
      const value = row[field];
      const emptyList = Array.isArray(value) && value.length === 0;
      const emptyText = typeof value === "string" && !value.trim();
      if (value === undefined || emptyList || emptyText) {
        errors.push(`${locale}/activities/${activity.id}: missing ${field}`);
      }
    }
  }
}

const coverage = SUPPORTED_LOCALES.map((locale) => {
  const missing = errors.filter((item) => item.startsWith(`${locale}/`)).length;
  return `${locale.padEnd(12)} ${missing === 0 ? "100%" : `gaps:${missing}`}`;
});

const leftoverEnglish = [
  "I have an idea",
  "Start my real adventure",
  "Start real-world adventure",
  "Today's Adventure",
  "Growing level 0",
  "Child audio",
  "Soft world sounds",
  "Mute all child audio",
  "Not explored yet",
  "Start Your Family",
  "Parent Space",
  "How Bustan works",
  "Biggest to smallest",
  "Now in order!",
  "See the world",
  "Misk is waiting.",
  "Bustan will be here when you come back.",
  "Go outside",
  "No public profiles",
  "Real-world first",
  "Count the Spoons",
  "Spoon Hunt",
  "Find the Biggest!",
  "Let's Find the Spoons!",
  "On your child's screen",
  "Resume adventure",
  "Which spoon is biggest?",
  "Look at the tray!",
  "No adventure is open right now.",
  "Ask a grown-up to help with this one.",
  "What's happening?",
  "Nothing special",
  "Helping at home",
  "Getting ready",
  "Going outside",
  "Have another look.",
  "Breadcrumb",
  "Now tap the {item}!",
  "Get your grown-up.",
  "Oops! What could help?",
  "Could you buy the book AND the snack?",
  "Add a family moment",
  "Nothing is late.",
  "Bustan idea",
  "Make Grandma a card",
  "Adventure in progress",
  "Bustan moment",
  "Possible Bustan moment",
  "Use idea",
  "Add something",
  "Prepare for swimming",
  "What will you need?",
  "Help set the table",
  "Grow Your First Bean",
  "Find the matching pairs.",
  "Who it is for",
  "Child privacy",
  "Islamic notes",
  "Not a ruling guide",
  "A useful evening",
  "Ramadan family missions you can actually do",
  "Why children enjoy it",
  "What you need",
  "Simple steps",
  "Parent involvement",
  "Real-world learning",
  "Islamic character note",
  "Activities in this guide",
  "Parent advice",
  "Activities in this group",
  "How to choose",
  "Start your family on this device",
  "Usually none",
  "Nothing special",
  "Screen-free activities for Muslim kids",
];

const HARDCODED_PUBLIC_HEADINGS = [
  "Who it is for",
  "Child privacy",
  "Why children enjoy it",
  "What you need",
  "Simple steps",
  "Parent involvement",
  "Real-world learning",
  "Activities in this guide",
  "Parent advice",
  "How to choose",
  "Updated {",
];

const PUBLIC_PAGE_FILES = [
  "src/app/[locale]/about/page.tsx",
  "src/app/[locale]/ramadan/page.tsx",
  "src/app/[locale]/ramadan/activities/page.tsx",
  "src/app/[locale]/guides/[slug]/page.tsx",
  "src/app/[locale]/activities/page.tsx",
  "src/app/[locale]/activities/[slug]/page.tsx",
];

const leftoverAllow = new Set([
  "Bustan",
  "PIN",
  "Misk",
  "Noor",
  "Lina",
  "Samir",
  "Hana",
  "Zayd",
  "Amina",
  "Deen",
  "Allah",
  "Qur'an",
  "Alhamdulillah",
  "sadaqah",
  "salah",
  "wudu",
  "Email",
  "Saheeh International",
  "Assalamu alaikum, {name}",
  "approved",
  "draft",
]);

const sameAsEnglishAllowByLocale: Record<string, Set<string>> = {
  fr: new Set([
    "Parent",
    "Parents",
    "Sources",
    "Communication",
    "{count, plural, one {# minute} other {# minutes}}",
    "{count} min",
    "60+ min",
  ]),
  es: new Set(["{count} min", "60+ min", "Color {hex}"]),
  id: new Set(["Email"]),
};

function leafStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(leafStrings);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(leafStrings);
  }
  return [];
}

for (const locale of SUPPORTED_LOCALES) {
  if (locale === "en") continue;
  const blob =
    JSON.stringify(load(locale, "child")) +
    JSON.stringify(load(locale, "parent")) +
    JSON.stringify(load(locale, "activities")) +
    JSON.stringify(load(locale, "public"));
  for (const phrase of leftoverEnglish) {
    if (blob.includes(phrase)) {
      errors.push(`${locale}: leftover English ${JSON.stringify(phrase)}`);
    }
  }

  const allow = sameAsEnglishAllowByLocale[locale] ?? new Set<string>();
  for (const ns of MESSAGE_NAMESPACES) {
    const englishLeaves = leafStrings(english[ns]);
    const actualLeaves = leafStrings(load(locale, ns));
    const englishSet = new Set(englishLeaves);
    for (const value of actualLeaves) {
      if (!value.trim() || leftoverAllow.has(value) || allow.has(value)) continue;
      if (value.length < 4) continue;
      if (!/[A-Za-z]{3,}/.test(value)) continue;
      if (
        englishSet.has(value) &&
        /[A-Za-z]/.test(value) &&
        !/[^\u0000-\u007F]/.test(value)
      ) {
        errors.push(`${locale}/${ns}: leftover English copy ${JSON.stringify(value)}`);
      }
    }
  }
}

for (const relative of PUBLIC_PAGE_FILES) {
  const source = readFileSync(join(root, relative), "utf8");
  for (const heading of HARDCODED_PUBLIC_HEADINGS) {
    if (source.includes(`>${heading}<`) || source.includes(`"${heading}"`)) {
      errors.push(`${relative}: hardcoded ${JSON.stringify(heading)}`);
    }
  }
}

if (errors.length) {
  console.error("i18n validation failed:\n" + errors.slice(0, 80).join("\n"));
  if (errors.length > 80) console.error(`…and ${errors.length - 80} more`);
  process.exit(1);
}

console.log("i18n validation passed.\n" + coverage.join("\n"));
