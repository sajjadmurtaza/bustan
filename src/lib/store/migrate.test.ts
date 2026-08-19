import { describe, expect, it } from "vitest";
import { CURRENT_SCHEMA_VERSION } from "@/shared/storage/persist.schema";
import { migrateStore } from "./migrate";

describe("storage migrations", () => {
  it("upgrades v1 mission names without dropping children", () => {
    const migrated = migrateStore({
      schemaVersion: 1,
      family: {
        children: [{ id: "child_1", nickname: "Yusuf", age: 7 }],
        activeChildId: "child_1",
      },
      progress: {
        completions: [],
        missions: {
          child_1: {
            lastActiveMissionId: "nature-grow-bean",
            missionStatus: "demo",
            missionStartedAt: "2026-08-18T10:00:00.000Z",
          },
        },
      },
    });
    expect(migrated.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(migrated.family.children[0]?.nickname).toBe("Yusuf");
    expect(migrated.progress.missions.child_1?.missionStatus).toBe("digital_demo");
  });

  it("falls back safely for non-objects", () => {
    const migrated = migrateStore("nope");
    expect(migrated.family.children).toEqual([]);
    expect(migrated.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
  });

  it("keeps recoverable children from partial state", () => {
    const migrated = migrateStore({
      family: {
        children: [{ id: "child_1", nickname: "Yusuf", age: 7 }],
        activeChildId: "child_1",
      },
    });
    expect(migrated.family.children[0]?.nickname).toBe("Yusuf");
    expect(migrated.family.children[0]?.locationPreference).toBe("either");
    expect(migrated.settings.accessibility.sound).toBe(true);
    expect(migrated.settings.accessibility.voice).toBe(true);
  });

  it("turns on spoken prompts when upgrading stores that defaulted them off", () => {
    const migrated = migrateStore({
      schemaVersion: 3,
      settings: {
        accessibility: {
          reducedMotion: false,
          sound: false,
          voice: false,
          ambientSound: false,
          highContrast: false,
          textScale: "normal",
        },
      },
    });
    expect(migrated.settings.accessibility.voice).toBe(true);
    expect(migrated.settings.accessibility.sound).toBe(true);
  });

  it("keeps an explicit mute after the audio default upgrade", () => {
    const migrated = migrateStore({
      schemaVersion: CURRENT_SCHEMA_VERSION,
      settings: {
        accessibility: {
          reducedMotion: false,
          sound: false,
          voice: false,
          ambientSound: false,
          highContrast: false,
          textScale: "normal",
        },
      },
    });
    expect(migrated.settings.accessibility.voice).toBe(false);
    expect(migrated.settings.accessibility.sound).toBe(false);
  });

  it("drops unusable child records but keeps valid siblings", () => {
    const migrated = migrateStore({
      schemaVersion: "nope",
      family: {
        children: [
          { nickname: "Missing id" },
          { id: "child_ok", nickname: "Lina", age: 5 },
        ],
        activeChildId: 12,
      },
      progress: { completions: "bad", missions: null },
    });
    expect(migrated.family.children.map((child) => child.nickname)).toEqual(["Lina"]);
    expect(migrated.family.activeChildId).toBe("child_ok");
    expect(migrated.progress.completions).toEqual([]);
  });

  it("drops malformed real-world departure timestamps", () => {
    const migrated = migrateStore({
      progress: {
        missions: {
          child_1: {
            lastActiveMissionId: "nature-grow-bean",
            missionStatus: "away",
            awayStartedAt: "not-a-date",
          },
        },
      },
    });

    expect(migrated.progress.missions.child_1?.awayStartedAt).toBeUndefined();
  });
});
