import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/domains/activities/seed";
import { FAMILY_MISSIONS, LIFE_SKILL_FAMILIES, familiesForMission } from "./families";
import { LIFE_CHOICE_SPECS } from "./choice-spec";

describe("life skill families", () => {
  it("covers every family with at least one real catalog mission", () => {
    const catalog = new Set(ACTIVITIES.map((activity) => activity.id));
    for (const family of LIFE_SKILL_FAMILIES) {
      const ids = FAMILY_MISSIONS[family];
      expect(ids.length, family).toBeGreaterThan(0);
      expect(
        ids.every((id) => catalog.has(id)),
        family,
      ).toBe(true);
    }
  });

  it("does not invent a navigation family that is not a mission tag", () => {
    expect(LIFE_SKILL_FAMILIES).not.toContain("calendar");
    expect(familiesForMission("deen-clean-space")).toContain("what-would-you-do");
    expect(familiesForMission("create-window-story")).toContain("digital-street-smarts");
    expect(familiesForMission("create-tiny-book")).toContain("ai-literacy");
  });

  it("gives converted missions a curated life-choice spec", () => {
    for (const id of Object.keys(LIFE_CHOICE_SPECS)) {
      const activity = ACTIVITIES.find((item) => item.id === id);
      expect(activity?.digitalDemo.kind).toBe("life-choice");
    }
  });
});
