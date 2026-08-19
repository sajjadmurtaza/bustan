import type { MissionLifecycle } from "@/domains/missions/model/mission-machine";

export const MISSION_LOOP_STEPS = ["picture", "real", "back", "garden"] as const;
export type MissionLoopStep = (typeof MISSION_LOOP_STEPS)[number];
export type MissionLoopMark = "done" | "now" | "pending";

export function missionLoopCurrent(
  status: MissionLifecycle | string | null | undefined,
): MissionLoopStep {
  if (status === "away") return "real";
  if (status === "ready_to_reflect") return "back";
  if (status === "completed") return "garden";
  return "picture";
}

export function missionLoopMarks(
  status: MissionLifecycle | string | null | undefined,
): Record<MissionLoopStep, MissionLoopMark> {
  const current = missionLoopCurrent(status);
  const here = MISSION_LOOP_STEPS.indexOf(current);
  return {
    picture: here > 0 ? "done" : "now",
    real: here > 1 ? "done" : here === 1 ? "now" : "pending",
    back: here > 2 ? "done" : here === 2 ? "now" : "pending",
    garden: here === 3 ? "now" : "pending",
  };
}
