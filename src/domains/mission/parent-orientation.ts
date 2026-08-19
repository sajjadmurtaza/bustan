import type { MissionLifecycle } from "@/domains/missions/model/mission-machine";

export const PARENT_ORIENTATION = ["onPicture", "away", "reflect"] as const;
export type ParentOrientation = (typeof PARENT_ORIENTATION)[number];

/** Parent Home/Now/Library read the same open-mission record. */
export function parentOrientation(
  status: MissionLifecycle | string | null | undefined,
): ParentOrientation {
  if (status === "away") return "away";
  if (status === "ready_to_reflect") return "reflect";
  return "onPicture";
}
