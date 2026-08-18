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

export const MISSION_COMMANDS = [
  "start_demo",
  "start_real_world",
  "return",
  "complete",
] as const;

export type MissionCommand = (typeof MISSION_COMMANDS)[number];

const TRANSITIONS: Record<MissionLifecycle, readonly MissionLifecycle[]> = {
  not_started: ["digital_demo"],
  digital_demo: ["away"],
  away: ["ready_to_reflect"],
  ready_to_reflect: ["completed", "away"],
  completed: ["digital_demo"],
};

/** Idempotent child events. Repeats and stale persistence must not crash Child Mode. */
const COMMAND_NEXT: Record<MissionCommand, Record<MissionLifecycle, MissionLifecycle>> = {
  start_demo: {
    not_started: "digital_demo",
    digital_demo: "digital_demo",
    away: "away",
    ready_to_reflect: "ready_to_reflect",
    completed: "digital_demo",
  },
  start_real_world: {
    // Persistence may never have recorded digital_demo (skipped effect, reload).
    // The child already finished the on-screen demo; leaving must still work.
    not_started: "away",
    digital_demo: "away",
    away: "away",
    ready_to_reflect: "away",
    completed: "away",
  },
  return: {
    not_started: "ready_to_reflect",
    digital_demo: "ready_to_reflect",
    away: "ready_to_reflect",
    ready_to_reflect: "ready_to_reflect",
    completed: "completed",
  },
  complete: {
    not_started: "completed",
    digital_demo: "completed",
    away: "completed",
    ready_to_reflect: "completed",
    completed: "completed",
  },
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
  if (from === to) return to;
  if (!canTransition(from, to)) {
    throw new InvalidMissionTransitionError(from, to);
  }
  return to;
}

export function applyMissionCommand(
  from: MissionLifecycle,
  command: MissionCommand,
): MissionLifecycle {
  return COMMAND_NEXT[command][from];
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

export type VisitMissionIntent =
  | { action: "start" }
  | { action: "redirect"; path: string };

/** Opening a mission URL must not steal or replay another mission. */
export function visitMissionIntent(
  activityId: string,
  currentId: string | null,
  status: MissionLifecycle | null,
): VisitMissionIntent {
  if (!currentId || !status || status === "not_started") {
    return { action: "start" };
  }
  if (status === "completed") {
    if (currentId === activityId) {
      return { action: "redirect", path: routes.childHome };
    }
    return { action: "start" };
  }
  if (currentId === activityId) {
    if (status === "away") {
      return { action: "redirect", path: routes.childAway(activityId) };
    }
    if (status === "ready_to_reflect") {
      return { action: "redirect", path: routes.childReflect(activityId) };
    }
    return { action: "start" };
  }
  const path = resumePath(currentId, status);
  return path ? { action: "redirect", path } : { action: "start" };
}

/** First paint must not mount another mission's picture play. */
export function mayRenderVisitedMission(
  activityId: string,
  currentId: string | null,
  status: MissionLifecycle | null,
): boolean {
  return visitMissionIntent(activityId, currentId, status).action === "start";
}

/** Away URL must match a legal away (or recover). */
export function visitAwayIntent(
  activityId: string,
  currentId: string | null,
  status: MissionLifecycle | null,
): VisitMissionIntent {
  if (currentId && currentId !== activityId) {
    const path = resumePath(currentId, status);
    return path ? { action: "redirect", path } : { action: "start" };
  }
  if (status === "ready_to_reflect") {
    return { action: "redirect", path: routes.childReflect(activityId) };
  }
  if (status === "completed") {
    return { action: "redirect", path: routes.childHome };
  }
  return { action: "start" };
}

/** Reflect URL must match a legal reflection (or recover). */
export function visitReflectIntent(
  activityId: string,
  currentId: string | null,
  status: MissionLifecycle | null,
): VisitMissionIntent {
  if (currentId && currentId !== activityId) {
    const path = resumePath(currentId, status);
    return path ? { action: "redirect", path } : { action: "start" };
  }
  if (status === "away") {
    return { action: "redirect", path: routes.childAway(activityId) };
  }
  if (status === "digital_demo" || status === "not_started") {
    return { action: "redirect", path: routes.childMission(activityId) };
  }
  if (status === "completed") {
    return { action: "redirect", path: routes.childHome };
  }
  return { action: "start" };
}

export function fromLegacyStatus(value: string | null | undefined): MissionLifecycle {
  if (value === "demo" || value === "digital_demo") return "digital_demo";
  if (value === "away") return "away";
  if (value === "reflect" || value === "ready_to_reflect") return "ready_to_reflect";
  if (value === "complete" || value === "completed") return "completed";
  return "not_started";
}
