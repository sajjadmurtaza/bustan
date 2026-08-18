import { describe, expect, it } from "vitest";
import {
  PARENT_NAV,
  PARENT_NAV_IDS,
  parentMoreNav,
  parentMoreSectionActive,
  parentNavActive,
  parentPrimaryNav,
} from "./navigation";

describe("parent navigation", () => {
  it("keeps one stable order", () => {
    expect(PARENT_NAV.map((item) => item.id)).toEqual([...PARENT_NAV_IDS]);
    expect(parentPrimaryNav().map((item) => item.id)).toEqual([
      "home",
      "now",
      "library",
      "garden",
    ]);
    expect(parentMoreNav().map((item) => item.id)).toEqual(["settings", "help"]);
  });

  it("marks library and nested activity pages as Library", () => {
    expect(parentNavActive("/parents/activities", "/parents/activities")).toBe(true);
    expect(
      parentNavActive("/parents/activities/nature-grow-bean", "/parents/activities"),
    ).toBe(true);
    expect(parentNavActive("/parents/home", "/parents/activities")).toBe(false);
    expect(parentNavActive("/parents/settings", "/parents/settings")).toBe(true);
  });

  it("treats Settings and Help as the More section", () => {
    expect(parentMoreSectionActive("/parents/settings")).toBe(true);
    expect(parentMoreSectionActive("/parents/help")).toBe(true);
    expect(parentMoreSectionActive("/parents/home")).toBe(false);
    expect(parentMoreSectionActive("/parents/now")).toBe(false);
  });
});
