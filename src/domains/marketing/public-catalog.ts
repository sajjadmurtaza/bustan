import { ACTIVITIES } from "@/domains/activities/seed";
import type { CategoryId } from "@/lib/types";

export const PUBLIC_CONTENT_DATE = "2026-08-19";

export const FEATURED_PUBLIC_ACTIVITIES = [
  { activityId: "nature-grow-bean", slug: "grow-a-bean" },
  { activityId: "build-cardboard-bridge", slug: "build-a-bridge" },
  { activityId: "think-count-spoons", slug: "find-the-biggest" },
  { activityId: "nature-cloud-watch", slug: "cloud-watch" },
  { activityId: "deen-kindness-jar", slug: "kindness-jar" },
  { activityId: "deen-set-table", slug: "prepare-the-table" },
  { activityId: "move-obstacle", slug: "jump-and-crawl" },
  { activityId: "think-shadow-shapes", slug: "shadow-shapes" },
] as const;

export type FeaturedPublicActivity = (typeof FEATURED_PUBLIC_ACTIVITIES)[number];

export const PUBLIC_CATEGORY_SLUGS = [
  "think",
  "build",
  "grow",
  "create",
  "move",
  "character",
] as const;

export type PublicCategorySlug = (typeof PUBLIC_CATEGORY_SLUGS)[number];

export const PUBLIC_AGE_SLUGS = ["age-3-5", "age-6-8"] as const;

export const PUBLIC_GUIDE_SLUGS = [
  "screen-free-muslim-kids",
  "islamic-character-for-kids",
  "replacing-cartoons-with-real-play",
] as const;

export const CATEGORY_TO_PUBLIC: Record<CategoryId, PublicCategorySlug> = {
  think: "think",
  build: "build",
  nature: "grow",
  create: "create",
  move: "move",
  deen: "character",
};

export const PUBLIC_TO_CATEGORY: Record<PublicCategorySlug, CategoryId> = {
  think: "think",
  build: "build",
  grow: "nature",
  create: "create",
  move: "move",
  character: "deen",
};

export function publicSlugForActivity(activityId: string): string | null {
  return (
    FEATURED_PUBLIC_ACTIVITIES.find((item) => item.activityId === activityId)?.slug ??
    null
  );
}

export function featuredBySlug(slug: string): FeaturedPublicActivity | undefined {
  return FEATURED_PUBLIC_ACTIVITIES.find((item) => item.slug === slug);
}

export function featuredActivityIds(): string[] {
  return FEATURED_PUBLIC_ACTIVITIES.map((item) => item.activityId);
}

export function activitiesForPublicCategory(slug: PublicCategorySlug) {
  const categoryId = (Object.entries(CATEGORY_TO_PUBLIC).find(
    ([, value]) => value === slug,
  )?.[0] ?? "think") as CategoryId;
  return ACTIVITIES.filter((activity) => activity.categoryId === categoryId);
}

export function activitiesForAgeBand(slug: (typeof PUBLIC_AGE_SLUGS)[number]) {
  if (slug === "age-3-5") {
    return ACTIVITIES.filter((activity) => activity.ageMin <= 5 && activity.ageMax >= 3);
  }
  return ACTIVITIES.filter((activity) => activity.ageMin <= 8 && activity.ageMax >= 6);
}

export function isReservedPublicActivitySegment(slug: string): boolean {
  return (
    (PUBLIC_CATEGORY_SLUGS as readonly string[]).includes(slug) ||
    (PUBLIC_AGE_SLUGS as readonly string[]).includes(slug)
  );
}

export const PUBLIC_STATIC_RESTS = [
  "about",
  "activities",
  ...PUBLIC_CATEGORY_SLUGS.map((slug) => `activities/${slug}`),
  ...PUBLIC_AGE_SLUGS.map((slug) => `activities/${slug}`),
  ...PUBLIC_GUIDE_SLUGS.map((slug) => `guides/${slug}`),
  "ramadan",
  "ramadan/activities",
] as const;

export const PUBLIC_ACTIVITY_RESTS = FEATURED_PUBLIC_ACTIVITIES.map(
  (item) => `activities/${item.slug}`,
);
