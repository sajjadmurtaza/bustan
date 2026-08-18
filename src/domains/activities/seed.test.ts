import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "./seed";
import { CATEGORY_IDS } from "@/domains/garden/garden-service";

describe("activity seed", () => {
  it("has 36 unique activities, 6 per category", () => {
    expect(ACTIVITIES).toHaveLength(36);
    expect(new Set(ACTIVITIES.map((a) => a.id)).size).toBe(36);
    for (const category of CATEGORY_IDS) {
      expect(ACTIVITIES.filter((a) => a.categoryId === category)).toHaveLength(6);
    }
  });

  it("covers every onboarding age with at least one low-or-medium activity", () => {
    for (const age of [3, 4, 5, 6, 7, 8]) {
      expect(
        ACTIVITIES.some(
          (activity) =>
            activity.ageMin <= age &&
            activity.ageMax >= age &&
            activity.safetyLevel !== "high",
        ),
      ).toBe(true);
    }
  });

  it("requires structural safety fields", () => {
    for (const activity of ACTIVITIES) {
      expect(activity.safetyLevel).toMatch(/low|medium|high/);
      expect(activity.supervisionRequired).toMatch(/none|nearby|hands-on/);
      expect(Array.isArray(activity.materialsWarnings)).toBe(true);
      expect(activity.involvement).toBeTruthy();
      expect(activity.preparation).toBeTruthy();
      expect(activity.parentSupport.length).toBeGreaterThan(0);
      expect(activity.safety.length).toBeGreaterThan(0);
      expect(activity.instructions.length).toBeGreaterThan(0);
      expect(activity.skills.length).toBeGreaterThan(0);
      expect(activity.reflectionQuestions.length).toBeGreaterThan(0);
      expect(activity.durationMinutes).toBeGreaterThanOrEqual(5);
      expect(activity.ageMin).toBeLessThanOrEqual(activity.ageMax);
    }
  });

  it("only stores sourced islamic quotations", () => {
    for (const activity of ACTIVITIES) {
      const islam = activity.islamicConnection;
      if (!islam?.quran) continue;
      expect(islam.quran.surah).toBeGreaterThan(0);
      expect(islam.quran.ayah).toBeGreaterThan(0);
      expect(islam.quran.arabic.length).toBeGreaterThan(0);
      expect(islam.quran.translation.length).toBeGreaterThan(0);
    }
  });
});
