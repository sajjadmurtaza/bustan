import { describe, expect, it } from "vitest";
import { parentOrientation } from "./parent-orientation";

describe("parentOrientation", () => {
  it("maps stored mission status to parent language, never technical names", () => {
    expect(parentOrientation("digital_demo")).toBe("onPicture");
    expect(parentOrientation("away")).toBe("away");
    expect(parentOrientation("ready_to_reflect")).toBe("reflect");
    expect(parentOrientation("not_started")).toBe("onPicture");
    expect(parentOrientation(null)).toBe("onPicture");
  });
});
