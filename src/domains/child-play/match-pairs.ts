export const MATCH_PICTURES = ["leaf", "moon", "seed", "sun"] as const;
export type MatchPictureId = (typeof MATCH_PICTURES)[number];

export type MatchPairDef = {
  id: string;
  picture: MatchPictureId;
};

export const DEFAULT_MATCH_PAIRS: MatchPairDef[] = [
  { id: "leaf", picture: "leaf" },
  { id: "moon", picture: "moon" },
];

export type MatchCard = {
  key: string;
  pairId: string;
  picture: MatchPictureId;
};

export function dealMatchCards(
  pairs: readonly MatchPairDef[] = DEFAULT_MATCH_PAIRS,
): MatchCard[] {
  const cards = pairs.flatMap((pair) => [
    { key: `${pair.id}-a`, pairId: pair.id, picture: pair.picture },
    { key: `${pair.id}-b`, pairId: pair.id, picture: pair.picture },
  ]);
  return cards;
}

export function isMatch(a: MatchCard, b: MatchCard): boolean {
  return a.pairId === b.pairId && a.key !== b.key;
}

export function allMatched(matchedKeys: readonly string[], total: number): boolean {
  return matchedKeys.length === total && total > 0;
}
