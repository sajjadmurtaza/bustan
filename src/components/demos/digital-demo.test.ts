import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/domains/activities/seed";
import { stackBuildMode } from "@/domains/child-play/stack-bridge";

describe("mission demo mapping", () => {
  it("keeps tower, car, and bridge on their own scenes", () => {
    const tower = ACTIVITIES.find((item) => item.id === "build-tower-challenge");
    const car = ACTIVITIES.find((item) => item.id === "build-toy-car");
    const bridge = ACTIVITIES.find((item) => item.id === "build-cardboard-bridge");
    expect(tower?.digitalDemo.kind).toBe("stack-bridge");
    expect(car?.digitalDemo.kind).toBe("stack-bridge");
    expect(bridge?.digitalDemo.kind).toBe("stack-bridge");
    expect(stackBuildMode(tower?.id)).toBe("tower");
    expect(stackBuildMode(car?.id)).toBe("car");
    expect(stackBuildMode(bridge?.id)).toBe("bridge");
  });
});
