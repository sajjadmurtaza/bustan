import { describe, expect, it } from "vitest";
import { MOMENT_MISSION_IDS } from "./family-moment";
import {
  firstDayMission,
  recommend,
  recommendBored,
  recommendForPlace,
  recommendNow,
} from "./recommend";
import { ACTIVITIES } from "@/domains/activities/seed";
import { visibleIslamicConnection } from "@/domains/activities/activity-service";
import { NoSafeActivityError } from "@/shared/errors/domain-error";
import {
  createActivity,
  createChild,
  createCompletion,
} from "@/shared/testing/factories";
import type { Child, Completion } from "@/lib/types";

const baseChild: Child = createChild({ id: "child_1" });

describe("recommend", () => {
  it("prefers a building activity for a builder and explains why", () => {
    const result = recommend(baseChild, ACTIVITIES, []);
    expect(result.activity.categoryId).toBe("build");
    expect(result.why).toContain("Lina likes");
    expect(result.why).toContain("20-minute");
  });

  it("never relaxes age or safety", () => {
    const toddler: Child = { ...baseChild, age: 5, parentAvailable: false };
    const result = recommend(toddler, ACTIVITIES, []);
    expect(result.activity.ageMin).toBeLessThanOrEqual(5);
    expect(result.activity.ageMax).toBeGreaterThanOrEqual(5);
    expect(result.activity.safetyLevel).not.toBe("high");
    expect(result.activity.supervisionRequired).not.toBe("hands-on");
  });

  it("falls back by relaxing materials, then interest, then location", () => {
    const picky: Child = {
      ...baseChild,
      availableMaterials: ["unicorn glitter"],
      interests: ["move"],
      locationPreference: "outdoor",
    };
    const result = recommend(picky, ACTIVITIES, []);
    expect(result.activity.ageMin).toBeLessThanOrEqual(7);
    expect(result.relaxed.length).toBeGreaterThan(0);
  });

  it("avoids the last completed category when another option exists", () => {
    const completions: Completion[] = [
      {
        id: "c1",
        childId: "child_1",
        activityId: "build-cardboard-bridge",
        completedAt: "2026-08-18T10:00:00.000Z",
        outcome: "completed",
      },
    ];
    const result = recommend(baseChild, ACTIVITIES, completions);
    expect(result.activity.categoryId).not.toBe("build");
  });

  it("is deterministic for the same child, activities, and history", () => {
    const first = recommend(baseChild, ACTIVITIES, []);
    const second = recommend(baseChild, ACTIVITIES, []);
    expect(first.activity.id).toBe(second.activity.id);
    expect(first.why).toBe(second.why);
  });

  it("throws when no activity is age-safe", () => {
    expect(() =>
      recommend(
        createChild({ age: 5 }),
        [createActivity({ ageMin: 10, ageMax: 12, safetyLevel: "high" })],
        [],
      ),
    ).toThrow(NoSafeActivityError);
  });

  it("never recommends unapproved Islamic copy to Child Mode", () => {
    const result = recommend(baseChild, ACTIVITIES, []);
    expect(
      visibleIslamicConnection(result.activity, "child")?.contentReviewStatus,
    ).not.toBe("draft");
    expect(
      visibleIslamicConnection(result.activity, "child")?.contentReviewStatus,
    ).not.toBe("under_review");
    expect(
      visibleIslamicConnection(result.activity, "child")?.contentReviewStatus,
    ).not.toBe("rejected");
  });

  it("keeps place recommendations inside the requested category", () => {
    const place = recommendForPlace(baseChild, ACTIVITIES, [], "nature", 3);
    expect(place.length).toBeGreaterThan(0);
    expect(place.every((activity) => activity.categoryId === "nature")).toBe(true);
  });

  it("maps a bored vibe onto a matching category when possible", () => {
    const result = recommendBored(baseChild, ACTIVITIES, [], "create");
    expect(result.activity.categoryId).toBe("create");
  });

  it("recommends for a 3-year-old with empty materials", () => {
    const toddler = createChild({
      age: 3,
      interests: ["nature"],
      availableMaterials: [],
      locationPreference: "either",
    });
    expect(
      recommendNow(toddler, ACTIVITIES, [], {
        minutes: 15,
        location: "indoor",
        energy: "calm",
        together: true,
        materials: "household",
      })?.activity.ageMin,
    ).toBeLessThanOrEqual(3);
  });

  it("returns null instead of throwing when nothing is age-safe", () => {
    expect(
      recommendNow(createChild({ age: 3 }), [], [], {
        minutes: 15,
        location: "indoor",
        energy: "calm",
        together: true,
        materials: "household",
      }),
    ).toBeNull();
  });

  it("recommends for every onboarding age", () => {
    for (const age of [3, 4, 5, 6, 7, 8]) {
      expect(
        recommendNow(createChild({ id: "child_1", age }), ACTIVITIES, [], {
          minutes: 15,
          location: "indoor",
          energy: "calm",
          together: true,
          materials: "household",
        })?.activity.id,
      ).toBeTruthy();
    }
  });

  it("prefers a helping mission when the parent says helping at home", () => {
    const without = recommendNow(baseChild, ACTIVITIES, [], {
      minutes: 15,
      location: "indoor",
      energy: "calm",
      together: true,
      materials: "household",
    });
    const withHelp = recommendNow(baseChild, ACTIVITIES, [], {
      minutes: 15,
      location: "indoor",
      energy: "calm",
      together: true,
      materials: "household",
      moment: "help",
    });
    expect(without?.activity.id).toBeTruthy();
    expect(MOMENT_MISSION_IDS.help).toContain(withHelp?.activity.id);
    expect(withHelp?.reasonItems[0]).toEqual({
      id: "fits_moment",
      values: { moment: "help" },
    });
  });

  it("still honors age and safety when a moment is set", () => {
    const toddler = createChild({ age: 3, parentAvailable: false, interests: [] });
    const result = recommendNow(toddler, ACTIVITIES, [], {
      minutes: 15,
      location: "indoor",
      energy: "calm",
      together: false,
      materials: "household",
      moment: "help",
    });
    expect(result?.activity.ageMin).toBeLessThanOrEqual(3);
    expect(result?.activity.safetyLevel).not.toBe("high");
    expect(result?.activity.supervisionRequired).not.toBe("hands-on");
  });

  it("honors a parent 'now' filter without relaxing age or safety", () => {
    const result = recommendNow(baseChild, ACTIVITIES, [], {
      minutes: 15,
      location: "indoor",
      energy: "calm",
      together: true,
      materials: "household",
    });
    expect(result?.activity.ageMin).toBeLessThanOrEqual(7);
    expect(result?.activity.ageMax).toBeGreaterThanOrEqual(7);
    expect(result?.activity.durationMinutes).toBeLessThanOrEqual(25);
  });

  it("still recommends when a child has no interests or materials", () => {
    const open = createChild({
      id: "child_1",
      interests: [],
      availableMaterials: [],
      locationPreference: "either",
      typicalMinutes: 5,
    });
    const result = recommend(open, ACTIVITIES, []);
    expect(result.activity.ageMin).toBeLessThanOrEqual(7);
    expect(result.activity.ageMax).toBeGreaterThanOrEqual(7);
  });

  it("still recommends when every interest is selected", () => {
    const curious = createChild({
      id: "child_1",
      interests: ["think", "build", "nature", "move", "create", "deen"],
    });
    expect(recommend(curious, ACTIVITIES, []).activity.id).toBeTruthy();
  });

  it("honors outdoor-only and indoor-only preferences when possible", () => {
    const outdoor = recommend(
      createChild({ id: "child_1", locationPreference: "outdoor", interests: [] }),
      ACTIVITIES,
      [],
    );
    const indoor = recommend(
      createChild({ id: "child_1", locationPreference: "indoor", interests: [] }),
      ACTIVITIES,
      [],
    );
    expect(["outdoor", "either"]).toContain(outdoor.activity.location);
    expect(["indoor", "either"]).toContain(indoor.activity.location);
  });

  it("uses the bean as the first-day mission until it is saved", () => {
    expect(firstDayMission(ACTIVITIES, [], "child_1")?.id).toBe("nature-grow-bean");
    expect(
      firstDayMission(
        ACTIVITIES,
        [
          createCompletion({
            childId: "child_1",
            activityId: "nature-grow-bean",
          }),
        ],
        "child_1",
      ),
    ).toBeUndefined();
  });

  it("does not offer a just-finished activity when another safe one exists", () => {
    const result = recommend(baseChild, ACTIVITIES, [
      createCompletion({
        childId: "child_1",
        activityId: "nature-grow-bean",
        completedAt: "2026-08-17T10:00:00.000Z",
      }),
      createCompletion({
        childId: "child_1",
        activityId: "think-count-spoons",
        completedAt: "2026-08-18T10:00:00.000Z",
      }),
    ]);
    expect(result.activity.id).not.toBe("think-count-spoons");
    expect(result.activity.id).not.toBe("nature-grow-bean");
  });

  it("does not recommend the same activity as a fallback when a safe alternative exists", () => {
    const recent = createCompletion({
      childId: "child_1",
      activityId: "build-cardboard-bridge",
    });
    const result = recommend(baseChild, ACTIVITIES, [recent]);
    expect(result.activity.id).not.toBe("build-cardboard-bridge");
  });
});

describe("islamic visibility", () => {
  it("hides draft islamic content from children", () => {
    const draft = ACTIVITIES.find((a) => a.id === "nature-shadow-sundial");
    expect(draft).toBeTruthy();
    expect(visibleIslamicConnection(draft!, "child")).toBeNull();
    expect(visibleIslamicConnection(draft!, "parent")?.contentReviewStatus).toBe("draft");
  });

  it("shows approved islamic content to children", () => {
    const approved = ACTIVITIES.find((a) => a.id === "nature-grow-bean");
    expect(visibleIslamicConnection(approved!, "child")?.contentReviewStatus).toBe(
      "approved",
    );
  });
});
