import { describe, expect, it } from "vitest";
import { ActivityNotFoundError } from "@/shared/errors/domain-error";
import { activityService } from "./activity-service";

describe("activityService", () => {
  it("lists seeded activities and finds one by id", () => {
    expect(activityService.list().length).toBe(36);
    expect(activityService.get("nature-grow-bean")?.title).toBeTruthy();
  });

  it("throws when a required activity is missing", () => {
    expect(() => activityService.require("missing-activity")).toThrow(
      ActivityNotFoundError,
    );
  });

  it("filters by category, age, and query without dropping safety metadata", () => {
    const nature = activityService.filter({
      categoryId: "nature",
      age: 6,
      query: "bean",
    });
    expect(nature.every((activity) => activity.categoryId === "nature")).toBe(true);
    expect(nature.some((activity) => activity.id === "nature-grow-bean")).toBe(true);
    expect(nature.every((activity) => activity.safetyLevel)).toBe(true);
  });
});
