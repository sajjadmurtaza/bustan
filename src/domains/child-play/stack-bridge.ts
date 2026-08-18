export const BRIDGE_PIECES = ["left", "right", "plank"] as const;
export type BridgePiece = (typeof BRIDGE_PIECES)[number];
export type StackBuildMode = "bridge" | "tower" | "car";

export function stackBuildMode(activityId?: string): StackBuildMode {
  if (activityId === "build-tower-challenge") return "tower";
  if (activityId === "build-toy-car") return "car";
  return "bridge";
}

export type BridgePhase = "build" | "test" | "held";

export function nextBridgePiece(placed: readonly BridgePiece[]): BridgePiece | null {
  return BRIDGE_PIECES.find((piece) => !placed.includes(piece)) ?? null;
}

export function bridgePhase(
  placed: readonly BridgePiece[],
  tested: boolean,
): BridgePhase {
  if (tested && placed.length === BRIDGE_PIECES.length) return "held";
  if (placed.length === BRIDGE_PIECES.length) return "test";
  return "build";
}

export function canPlaceBridgePiece(
  placed: readonly BridgePiece[],
  piece: BridgePiece,
): boolean {
  return nextBridgePiece(placed) === piece;
}
