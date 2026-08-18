import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/domains/activities/seed";
import { hasRequiredSources, visibleIslamicConnection } from "./visible-islamic-content";

describe("islamic content visibility", () => {
  it("hides draft content from children and shows it to parents", () => {
    const draft = ACTIVITIES.find((activity) => activity.id === "nature-shadow-sundial");
    expect(draft).toBeTruthy();
    expect(visibleIslamicConnection(draft!, "child")).toBeNull();
    expect(visibleIslamicConnection(draft!, "parent")?.contentReviewStatus).toBe("draft");
  });

  it("shows approved sourced content to children", () => {
    const approved = ACTIVITIES.find((activity) => activity.id === "nature-grow-bean");
    const connection = visibleIslamicConnection(approved!, "child");
    expect(connection?.contentReviewStatus).toBe("approved");
    expect(hasRequiredSources(connection!)).toBe(true);
  });

  it("rejects an approved Qur'an item that is missing a translation source", () => {
    expect(
      hasRequiredSources({
        characterTheme: "gratitude",
        contentReviewStatus: "approved",
        explanation: "Gratitude.",
        quran: {
          surah: 1,
          ayah: 2,
          arabic: "الحمد",
          translation: "Praise",
          translationSource: "",
        },
      }),
    ).toBe(false);
  });

  it("requires sources on every approved islamic connection in the seed", () => {
    for (const activity of ACTIVITIES) {
      const islam = activity.islamicConnection;
      if (!islam || islam.contentReviewStatus !== "approved") continue;
      expect(hasRequiredSources(islam)).toBe(true);
    }
  });
});
