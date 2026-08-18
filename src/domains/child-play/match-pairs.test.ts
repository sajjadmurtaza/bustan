import { describe, expect, it } from "vitest";
import { allMatched, dealMatchCards, DEFAULT_MATCH_PAIRS, isMatch } from "./match-pairs";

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
});
