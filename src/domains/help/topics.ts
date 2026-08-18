export const HELP_CATEGORY_IDS = [
  "getting-started",
  "child-mode",
  "real-world",
  "parent-mode",
  "garden",
  "language",
  "voice",
  "accessibility",
  "pin",
  "islamic",
  "privacy",
  "troubleshooting",
] as const;

export type HelpCategoryId = (typeof HELP_CATEGORY_IDS)[number];

export type HelpTopic = {
  id: string;
  category: HelpCategoryId;
  featured?: boolean;
};

/** Shared Help source. Copy lives in parent.help i18n. Search can index these ids later. */
export const HELP_TOPICS: readonly HelpTopic[] = [
  { id: "how-works", category: "getting-started" },
  { id: "why-leave", category: "real-world", featured: true },
  { id: "garden-grow", category: "garden", featured: true },
  { id: "how-voice", category: "voice", featured: true },
  { id: "change-language", category: "language", featured: true },
  { id: "enter-parent", category: "parent-mode", featured: true },
  { id: "start-child", category: "child-mode" },
  { id: "pin-lock", category: "pin" },
  { id: "spoken-prompts", category: "voice" },
  { id: "mute-audio", category: "voice" },
  { id: "islamic-content", category: "islamic" },
  { id: "privacy", category: "privacy" },
  { id: "stuck", category: "troubleshooting" },
];

export function featuredHelpTopics(): HelpTopic[] {
  return HELP_TOPICS.filter((topic) => topic.featured);
}

export function helpTopicsByCategory(category: HelpCategoryId): HelpTopic[] {
  return HELP_TOPICS.filter((topic) => topic.category === category);
}
