import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/domains/activities/seed";
import {
  FAMILY_MOMENTS,
  MOMENT_MISSION_IDS,
  isMomentMission,
  preferMomentActivities,
} from "./family-moment";

describe("family moment", () => {
  it("maps every moment except any onto real catalog missions", () => {
    const catalogIds = new Set(ACTIVITIES.map((activity) => activity.id));
    for (const moment of FAMILY_MOMENTS) {
      if (moment === "any") continue;
      expect(MOMENT_MISSION_IDS[moment].length).toBeGreaterThan(0);
      for (const id of MOMENT_MISSION_IDS[moment]) {
        expect(catalogIds.has(id)).toBe(true);
      }
    }
  });

  it("keeps the full pool when the moment is any", () => {
    const pool = [{ id: "think-count-spoons" }, { id: "deen-set-table" }];
    expect(preferMomentActivities(pool, "any")).toEqual(pool);
  });

  it("prefers matching missions and falls back if none are in the pool", () => {
    const mixed = [{ id: "think-count-spoons" }, { id: "deen-set-table" }];
    expect(preferMomentActivities(mixed, "help").map((item) => item.id)).toEqual([
      "deen-set-table",
    ]);
    expect(preferMomentActivities([{ id: "think-count-spoons" }], "help")).toEqual([
      { id: "think-count-spoons" },
    ]);
    expect(isMomentMission("deen-set-table", "help")).toBe(true);
    expect(isMomentMission("think-count-spoons", "help")).toBe(false);
  });
});
