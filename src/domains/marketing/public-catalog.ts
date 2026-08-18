import { ACTIVITIES } from "@/domains/activities/seed";
import type { CategoryId } from "@/lib/types";

export const PUBLIC_CONTENT_DATE = "2026-08-19";

export const FEATURED_PUBLIC_ACTIVITIES = [
  {
    activityId: "nature-grow-bean",
    slug: "grow-a-bean",
    why: "A cup, a bean, and a windowsill turn waiting into something a child can see. The short on-screen practice only names soil, seed, and water so the real pot is the point.",
    parentNote:
      "Help with the first pour of water, then let the child check the cup each day. Dried craft beans are not for eating.",
    realWorld:
      "The child practices one careful verb at a time, then leaves the screen to care for a living seed. That is Bustan’s screen-to-real-world loop.",
  },
  {
    activityId: "build-cardboard-bridge",
    slug: "build-a-bridge",
    why: "Tape and cardboard make a problem a child can test. If the span sags, they try again with a thicker fold or a shorter gap.",
    parentNote:
      "Keep scissors and hot glue away. Offer two boxes and a strip of card, then ask “what would make it stronger?” before fixing it yourself.",
    realWorld:
      "The digital books-and-plank game is only a picture of support. The mission is a bridge that holds a small toy in the room.",
  },
  {
    activityId: "think-count-spoons",
    slug: "find-the-biggest",
    why: "Comparing size is a thinking skill children can use at the table, in the garden, or with blocks. The pictures stay large and word-light.",
    parentNote:
      "After the screen, walk the kitchen or yard and find something bigger, middle, and smallest. Let the child decide, then check together.",
    realWorld:
      "Ordering three real objects is the mission. The app does not keep a score.",
  },
  {
    activityId: "nature-cloud-watch",
    slug: "cloud-watch",
    why: "Looking up together costs nothing and asks for attention, not more video. One fluffy cloud is enough.",
    parentNote:
      "Sit where the child will not step into a road or a pool. Five quiet minutes outdoors beats a long lecture about weather.",
    realWorld:
      "The on-screen cloud is a hint. The mission is to notice a real sky and say what you both see.",
  },
  {
    activityId: "deen-kindness-jar",
    slug: "kindness-jar",
    why: "Kindness becomes visible when a family drops a note or a bead for a real act, not a streak counter.",
    parentNote:
      "Keep the jar where everyone can reach it. Name the act in ordinary words. Do not turn it into a prize chart.",
    realWorld:
      "The child leaves the screen to do one kind thing, then the family marks it. Islamic wording on this activity is reviewed in-app; this page does not add rulings.",
  },
  {
    activityId: "deen-set-table",
    slug: "prepare-the-table",
    why: "Helping with a meal is practical responsibility. A child can carry napkins or place spoons without a performance.",
    parentNote:
      "Give one job that matches their height and strength. Hot dishes and knives stay with an adult.",
    realWorld:
      "The mission is a real table for a real meal. Bustan does not replace family teaching at food time.",
  },
  {
    activityId: "move-obstacle",
    slug: "jump-and-crawl",
    why: "A short movement path uses furniture cushions, not a playground app. The child repeats pictured steps, then does them on the floor.",
    parentNote:
      "Clear hard edges. No jumping from sofas onto tile. One adult nearby is enough.",
    realWorld:
      "The stretch-path pictures are a rehearsal. The mission is moving a real body through a safe path.",
  },
  {
    activityId: "think-shadow-shapes",
    slug: "shadow-shapes",
    why: "Light and shadow are everyday science. A lamp and a spoon teach more than another cartoon about night and day.",
    parentNote:
      "An adult places the lamp on a stable table. Never let a child move a hot bulb. Guess the object, then swap.",
    realWorld:
      "Matching pictures on screen is only practice. The mission is a real shadow on the wall.",
  },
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
