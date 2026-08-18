import { describe, expect, it } from "vitest";
import {
  allMatched,
  dealMatchCards,
  dealShadowCards,
  DEFAULT_MATCH_PAIRS,
  isMatch,
} from "./match-pairs";

describe("match pairs", () => {
  it("deals two illustrated cards per pair from activity data", () => {
    const cards = dealMatchCards(DEFAULT_MATCH_PAIRS);
    expect(cards).toHaveLength(4);
    expect(cards.filter((card) => card.pairId === "leaf")).toHaveLength(2);
    expect(isMatch(cards[0]!, cards[1]!)).toBe(true);
    expect(isMatch(cards[0]!, cards[2]!)).toBe(false);
    expect(allMatched(["a", "b", "c", "d"], 4)).toBe(true);
    expect(allMatched(["a", "b"], 4)).toBe(false);
  });

  it("deals each object with a matching shadow, not a twin picture", () => {
    const cards = dealShadowCards(DEFAULT_MATCH_PAIRS);
    expect(cards).toHaveLength(4);
    const leaf = cards.filter((card) => card.pairId === "leaf");
    expect(leaf.map((card) => card.face).sort()).toEqual(["object", "shadow"]);
    expect(isMatch(leaf[0]!, leaf[1]!)).toBe(true);
    expect(leaf[0]!.picture).toBe(leaf[1]!.picture);
    expect(leaf[0]!.key).not.toBe(leaf[1]!.key);
    expect(cards[0]!.pairId).not.toBe(cards[1]!.pairId);
  });
});
