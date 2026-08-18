import { describe, expect, it } from "vitest";
import { gardenForChild } from "@/domains/garden/garden-service";
import { ACTIVITIES } from "@/domains/activities/seed";
import { QA_PROFILE_IDS, QA_PROFILES, stressProfile } from "./qa-profiles";

describe("QA profiles", () => {
  it("covers every required deterministic fixture", () => {
    expect(QA_PROFILE_IDS).toEqual(["A", "B", "C", "D", "E", "F", "G", "H"]);
    expect(QA_PROFILES.A.family.children).toHaveLength(0);
    expect(QA_PROFILES.B.family.children[0]?.age).toBe(5);
    expect(QA_PROFILES.B.progress.completions).toHaveLength(0);
    expect(QA_PROFILES.C.family.children[0]?.age).toBe(8);
    expect(QA_PROFILES.C.progress.completions.length).toBeGreaterThan(3);
    expect(QA_PROFILES.D.family.children).toHaveLength(2);
    expect(QA_PROFILES.E.progress.missions.child_qa_5?.missionStatus).toBe(
      "digital_demo",
    );
    expect(QA_PROFILES.F.progress.missions.child_qa_5?.missionStatus).toBe("away");
    expect(QA_PROFILES.G.progress.missions.child_qa_5?.missionStatus).toBe(
      "ready_to_reflect",
    );
    expect(QA_PROFILES.H.progress.completions.length).toBeGreaterThan(8);
  });

  it("gives the age-8 profile established garden progress", () => {
    const child = QA_PROFILES.C.family.children[0];
    expect(child).toBeTruthy();
    const garden = gardenForChild(
      child!.id,
      QA_PROFILES.C.progress.completions,
      ACTIVITIES,
    );
    expect(garden.think).toBeGreaterThanOrEqual(1);
    expect(garden.build).toBeGreaterThanOrEqual(1);
  });

  it("keeps stress content local to fixtures", () => {
    const store = stressProfile();
    expect(store.family.children[0]?.nickname.length).toBeGreaterThan(40);
    expect(store.progress.completions[0]?.reflectionText).toContain("الْحَمْدُ");
  });
});
