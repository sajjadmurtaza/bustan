export const SIZE_IDS = ["large", "medium", "small"] as const;
export type SizeId = (typeof SIZE_IDS)[number];

export const SLOT_IDS = ["big", "mid", "tiny"] as const;
export type SlotId = (typeof SLOT_IDS)[number];

export const CORRECT_SLOT: Record<SizeId, SlotId> = {
  large: "big",
  medium: "mid",
  small: "tiny",
};

export type SizePlacements = Partial<Record<SlotId, SizeId>>;

export function isCorrectPlacement(size: SizeId, slot: SlotId): boolean {
  return CORRECT_SLOT[size] === slot;
}

export function placeSize(
  placements: SizePlacements,
  size: SizeId,
  slot: SlotId,
): SizePlacements {
  const next: SizePlacements = { ...placements };
  for (const id of SLOT_IDS) {
    if (next[id] === size) delete next[id];
  }
  next[slot] = size;
  return next;
}

export function unplacedSizes(placements: SizePlacements): SizeId[] {
  const used = new Set(Object.values(placements));
  return SIZE_IDS.filter((id) => !used.has(id));
}

export function nextHintSize(placements: SizePlacements): SizeId | null {
  return unplacedSizes(placements)[0] ?? null;
}

export function isSortComplete(placements: SizePlacements): boolean {
  return SIZE_IDS.every((size) => placements[CORRECT_SLOT[size]] === size);
}
