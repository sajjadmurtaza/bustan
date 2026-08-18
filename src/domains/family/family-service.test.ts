import { beforeEach, describe, expect, it } from "vitest";
import { resetMemoryStore } from "@/lib/store/local-store";
import { createChild } from "@/shared/testing/factories";
import { familyService } from "./family-service";

function childInput(nickname: string) {
  const child = createChild({ nickname });
  return {
    nickname: child.nickname,
    age: child.age,
    avatar: child.avatar,
    interests: child.interests,
    goals: child.goals,
    locationPreference: child.locationPreference,
    typicalMinutes: child.typicalMinutes,
    availableMaterials: child.availableMaterials,
    parentAvailable: child.parentAvailable,
  };
}

describe("familyService", () => {
  beforeEach(() => {
    resetMemoryStore();
  });

  it("adds a child and makes them active", () => {
    const child = familyService.addChild(childInput("Lina"));
    expect(familyService.getActive()?.id).toBe(child.id);
    expect(familyService.list()).toHaveLength(1);
  });

  it("switches the active child and rejects unknown ids", () => {
    const first = familyService.addChild(childInput("Lina"));
    const second = familyService.addChild(childInput("Yusuf"));
    familyService.setActive(first.id);
    expect(familyService.getActive()?.id).toBe(first.id);
    familyService.updateChild(second.id, { typicalMinutes: 15 });
    expect(
      familyService.list().find((child) => child.id === second.id)?.typicalMinutes,
    ).toBe(15);
    expect(() => familyService.setActive("missing")).toThrow(/not found/);
  });
});
