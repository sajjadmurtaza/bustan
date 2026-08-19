import { beforeEach, describe, expect, it } from "vitest";
import { resetMemoryStore } from "@/lib/store/local-store";
import { reflectionDraftService } from "./reflection-draft";

describe("reflection draft", () => {
  beforeEach(() => resetMemoryStore());

  it("restores the matching mission drawing and feeling after a reload", () => {
    reflectionDraftService.save({
      childId: "child_1",
      activityId: "nature-grow-bean",
      enjoyment: "okay",
      drawingDataUrl: "data:image/png;base64,drawing",
    });

    expect(reflectionDraftService.get("child_1", "nature-grow-bean")).toEqual({
      childId: "child_1",
      activityId: "nature-grow-bean",
      enjoyment: "okay",
      drawingDataUrl: "data:image/png;base64,drawing",
    });
    expect(reflectionDraftService.get("child_1", "think-count-spoons")).toBeNull();
  });

  it("clears a saved draft after completion", () => {
    reflectionDraftService.save({
      childId: "child_1",
      activityId: "nature-grow-bean",
      enjoyment: "loved",
    });

    reflectionDraftService.clear("child_1");

    expect(reflectionDraftService.get("child_1", "nature-grow-bean")).toBeNull();
  });
});
