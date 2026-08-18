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

export type MatchFace = "object" | "shadow";

export type MatchCard = {
  key: string;
  pairId: string;
  picture: MatchPictureId;
  face: MatchFace;
};

export function dealMatchCards(
  pairs: readonly MatchPairDef[] = DEFAULT_MATCH_PAIRS,
): MatchCard[] {
  return pairs.flatMap((pair) => [
    { key: `${pair.id}-a`, pairId: pair.id, picture: pair.picture, face: "object" },
    { key: `${pair.id}-b`, pairId: pair.id, picture: pair.picture, face: "object" },
  ]);
}

export function dealShadowCards(
  pairs: readonly MatchPairDef[] = DEFAULT_MATCH_PAIRS,
): MatchCard[] {
  const objects = pairs.map((pair) => ({
    key: `${pair.id}-object`,
    pairId: pair.id,
    picture: pair.picture,
    face: "object" as const,
  }));
  const shadows = pairs.map((pair) => ({
    key: `${pair.id}-shadow`,
    pairId: pair.id,
    picture: pair.picture,
    face: "shadow" as const,
  }));
  return objects.flatMap((object, index) => [
    object,
    shadows[(index + 1) % shadows.length]!,
  ]);
}

export function isMatch(a: MatchCard, b: MatchCard): boolean {
  return a.pairId === b.pairId && a.key !== b.key;
}

export function allMatched(matchedKeys: readonly string[], total: number): boolean {
  return matchedKeys.length === total && total > 0;
}
