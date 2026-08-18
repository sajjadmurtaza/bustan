import { InvalidMissionTransitionError } from "@/shared/errors/domain-error";
import { routes } from "@/config/routes";

export const MISSION_STATUSES = [
  "not_started",
  "digital_demo",
  "away",
  "ready_to_reflect",
  "completed",
] as const;

export type MissionLifecycle = (typeof MISSION_STATUSES)[number];

const TRANSITIONS: Record<MissionLifecycle, readonly MissionLifecycle[]> = {
  not_started: ["digital_demo"],
  digital_demo: ["away"],
  away: ["ready_to_reflect"],
  ready_to_reflect: ["completed"],
  completed: ["digital_demo"],
};

/**
 * Mission flow is a single state machine so Child Mode never stores
 * "demo vs away vs reflect" as unrelated booleans that can drift.
 */
export function canTransition(from: MissionLifecycle, to: MissionLifecycle): boolean {
  return TRANSITIONS[from].includes(to);
}

export function nextMissionState(
  from: MissionLifecycle,
  to: MissionLifecycle,
): MissionLifecycle {
  if (!canTransition(from, to)) {
    throw new InvalidMissionTransitionError(from, to);
  }
  return to;
}

export function resumePath(
  activityId: string | null,
  status: MissionLifecycle | null,
): string | null {
  if (!activityId || !status || status === "not_started" || status === "completed") {
    return null;
  }
  if (status === "digital_demo") return routes.childMission(activityId);
  if (status === "away") return routes.childAway(activityId);
  return routes.childReflect(activityId);
}

export function fromLegacyStatus(value: string | null | undefined): MissionLifecycle {
  if (value === "demo" || value === "digital_demo") return "digital_demo";
  if (value === "away") return "away";
  if (value === "reflect" || value === "ready_to_reflect") return "ready_to_reflect";
  if (value === "complete" || value === "completed") return "completed";
  return "not_started";
}
