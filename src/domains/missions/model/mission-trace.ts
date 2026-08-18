import { logger } from "@/shared/lib/logger";
import type { MissionCommand, MissionLifecycle } from "./mission-machine";

export type MissionTrace = {
  mission: string;
  from: MissionLifecycle | string;
  event: MissionCommand | "recover" | "start" | "resume";
  to: MissionLifecycle | string;
  route: string;
};

/** Development-only. Never rendered in Child Mode. */
export function traceMissionTransition(entry: MissionTrace): void {
  logger.debug("mission-transition", {
    mission: entry.mission,
    from: entry.from,
    event: entry.event,
    to: entry.to,
    route: entry.route,
  });
}
