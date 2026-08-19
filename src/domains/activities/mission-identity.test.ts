import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/domains/activities/seed";
import { catalogIdentity, MISSION_IDENTITY } from "./mission-identity";

describe("mission identity", () => {
  it("covers every catalog mission", () => {
    expect(Object.keys(MISSION_IDENTITY).sort()).toEqual(
      ACTIVITIES.map((activity) => activity.id).sort(),
    );
  });

  it("keeps parent and child titles on the same concept", () => {
    const rows = catalogIdentity();
    expect(
      rows.filter((row) => row.alignment !== "good").map((row) => row.missionId),
    ).toEqual([]);
  });
});
