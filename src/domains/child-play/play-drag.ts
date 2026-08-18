export const DRAG_STATES = [
  "idle",
  "pressed",
  "dragging",
  "over-valid-target",
  "over-invalid-target",
  "dropped",
  "success",
] as const;
export type DragState = (typeof DRAG_STATES)[number];

export type DragSense = {
  pointerDown: boolean;
  moved: boolean;
  overValid: boolean;
  holding: boolean;
  success: boolean;
};

export function deriveDragState(sense: DragSense): DragState {
  if (sense.success) return "success";
  if (sense.pointerDown && sense.moved && sense.overValid) return "over-valid-target";
  if (sense.pointerDown && sense.moved) return "dragging";
  if (sense.pointerDown || sense.holding) return "pressed";
  return "idle";
}

export function isLifted(state: DragState): boolean {
  return state === "pressed" || state === "dragging" || state === "over-valid-target";
}

export function dragCursor(state: DragState): "grab" | "grabbing" | "default" {
  if (state === "idle") return "grab";
  if (isLifted(state)) return "grabbing";
  return "default";
}

export function touchLiftOffset(pointerType: string): number {
  return pointerType === "touch" ? -28 : 0;
}
