import { afterEach, describe, expect, it } from "vitest";
import {
  JUST_GREW_KEY,
  clearJustGrew,
  parseJustGrew,
  readJustGrew,
  stashJustGrew,
} from "./just-grew";

afterEach(() => {
  sessionStorage.removeItem(JUST_GREW_KEY);
});

describe("just-grew", () => {
  it("reads a valid one-shot garden reveal", () => {
    expect(
      parseJustGrew(
        JSON.stringify({
          activityId: "think-memory-tray",
          category: "think",
          completionId: "done_1",
          drawingUrl: "data:image/png;base64,xx",
        }),
      ),
    ).toEqual({
      activityId: "think-memory-tray",
      category: "think",
      completionId: "done_1",
      drawingUrl: "data:image/png;base64,xx",
    });
  });

  it("ignores empty or broken payloads so reflect cannot replay", () => {
    expect(parseJustGrew(null)).toBeNull();
    expect(parseJustGrew("{")).toBeNull();
    expect(parseJustGrew(JSON.stringify({ activityId: "x" }))).toBeNull();
  });

  it("does not consume the reveal on a second read so Strict Mode cannot eat it", () => {
    stashJustGrew({
      activityId: "think-memory-tray",
      category: "think",
      completionId: "done_1",
    });
    expect(readJustGrew()?.completionId).toBe("done_1");
    expect(readJustGrew()?.completionId).toBe("done_1");
    clearJustGrew();
    expect(readJustGrew()).toBeNull();
  });
});
