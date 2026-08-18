import { beforeEach, describe, expect, it } from "vitest";
import { emptyStore, migrateStore } from "@/lib/store/migrate";
import { CURRENT_SCHEMA_VERSION } from "@/shared/storage/persist.schema";
import {
  loadStore,
  memoryAdapter,
  resetMemoryStore,
  saveStore,
  setStoreAdapter,
} from "@/lib/store/local-store";
import { familyService } from "@/domains/family/family-service";
import { reflectionService } from "@/domains/reflection/reflection-service";
import type { Child } from "@/lib/types";

const child = (nickname: string): Omit<Child, "id"> => ({
  nickname,
  age: 7,
  avatar: { skin: "warm", hair: "dark", hijab: false },
  interests: ["build"],
  goals: ["build"],
  locationPreference: "indoor",
  typicalMinutes: 20,
  availableMaterials: ["cardboard"],
  parentAvailable: true,
});

describe("local store", () => {
  beforeEach(() => {
    resetMemoryStore();
  });

  it("creates an empty versioned store", () => {
    const store = loadStore();
    expect(store.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(store.settings.preferredLocale).toBeNull();
    expect(store.family.children).toEqual([]);
    expect(store.settings.accessibility.sound).toBe(true);
    expect(store.settings.accessibility.voice).toBe(true);
  });

  it("round-trips family data", () => {
    familyService.addChild(child("Lina"));
    const again = loadStore();
    expect(again.family.children[0]?.nickname).toBe("Lina");
  });

  it("keeps a parent signed in when the stored session was cleared", () => {
    const migrated = migrateStore({
      auth: {
        parent: {
          id: "parent_1",
          email: "parent@example.com",
          passwordHash: "x",
        },
        sessionParentId: null,
      },
    });
    expect(migrated.auth.parent?.id).toBe("parent_1");
    expect(migrated.auth.sessionParentId).toBe("parent_1");
  });

  it("migrates missing schema without dropping children", () => {
    const raw = {
      family: {
        children: [{ ...child("Yusuf"), id: "child_1" }],
        activeChildId: "child_1",
      },
    };
    const migrated = migrateStore(raw);
    expect(migrated.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(migrated.settings.preferredLocale).toBeNull();
    expect(migrated.family.children[0]?.nickname).toBe("Yusuf");
    expect(migrated.settings.accessibility.reducedMotion).toBe(false);
    expect(migrated.settings.accessibility.voice).toBe(true);
    expect(migrated.settings.accessibility.sound).toBe(true);
  });

  it("falls back to an empty store when persisted JSON is invalid", () => {
    memoryAdapter.set("{not-json");
    setStoreAdapter(memoryAdapter);
    const store = loadStore();
    expect(store.family.children).toEqual([]);
    expect(store.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(store.settings.preferredLocale).toBeNull();
  });

  it("does not throw when a storage write fails", () => {
    setStoreAdapter({
      get: () => JSON.stringify(emptyStore()),
      set: () => {
        throw new Error("quota");
      },
      clear: () => undefined,
    });
    expect(() => saveStore(emptyStore())).not.toThrow();
  });

  it("keeps completions isolated per child", () => {
    const a = familyService.addChild(child("Ayla"));
    const b = familyService.addChild(child("Omar"));
    reflectionService.record({
      childId: a.id,
      activityId: "build-cardboard-bridge",
      outcome: "completed",
    });
    expect(reflectionService.listForChild(a.id)).toHaveLength(1);
    expect(reflectionService.listForChild(b.id)).toHaveLength(0);
    saveStore(emptyStore());
  });
});
