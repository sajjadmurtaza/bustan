import { describe, expect, it } from "vitest";
import { HELP_CATEGORY_IDS, HELP_TOPICS, featuredHelpTopics } from "./topics";

describe("help topics", () => {
  it("keeps one shared list with featured questions", () => {
    const ids = HELP_TOPICS.map((topic) => topic.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(featuredHelpTopics().map((topic) => topic.id)).toContain("why-leave");
    expect(HELP_TOPICS.every((topic) => HELP_CATEGORY_IDS.includes(topic.category))).toBe(
      true,
    );
  });
});
