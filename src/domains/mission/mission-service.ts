import { progressRepository } from "@/repositories/progress-repository";
import {
  applyMissionCommand,
  fromLegacyStatus,
  nextMissionState,
  resumePath,
  type MissionCommand,
  type MissionLifecycle,
} from "@/domains/missions/model/mission-machine";
import { systemClock } from "@/shared/lib/clock";
import type { ActiveMission } from "@/lib/types";

export type StartMissionOptions = {
  /** Only after an adult confirms they want to close the open mission. */
  replace?: boolean;
};

const emptyMission = (): ActiveMission => ({
  lastActiveMissionId: null,
  missionStatus: null,
  missionStartedAt: null,
});

function isOpenMission(mission: ActiveMission): boolean {
  return (
    Boolean(mission.lastActiveMissionId) &&
    (mission.missionStatus === "digital_demo" ||
      mission.missionStatus === "away" ||
      mission.missionStatus === "ready_to_reflect")
  );
}

export const missionService = {
  get(childId: string): ActiveMission {
    return progressRepository.get().missions[childId] ?? emptyMission();
  },
  isOpen(childId: string): boolean {
    return isOpenMission(missionService.get(childId));
  },
  start(
    childId: string,
    activityId: string,
    options: StartMissionOptions = {},
  ): ActiveMission {
    const progress = progressRepository.get();
    const current = progress.missions[childId] ?? emptyMission();
    if (current.lastActiveMissionId === activityId && isOpenMission(current)) {
      return current;
    }
    if (!options.replace && isOpenMission(current)) {
      return current;
    }
    const mission: ActiveMission = {
      lastActiveMissionId: activityId,
      missionStatus: "digital_demo",
      missionStartedAt: systemClock.now().toISOString(),
      demoReady: false,
    };
    progressRepository.save({
      ...progress,
      missions: { ...progress.missions, [childId]: mission },
    });
    return mission;
  },
  apply(childId: string, command: MissionCommand, activityId?: string): ActiveMission {
    const progress = progressRepository.get();
    const current = progress.missions[childId] ?? emptyMission();
    const from = fromLegacyStatus(current.missionStatus);
    const next = applyMissionCommand(from, command);
    if (
      from === next &&
      current.missionStatus === next &&
      (!activityId || current.lastActiveMissionId === activityId)
    ) {
      return current;
    }
    const mission: ActiveMission = {
      lastActiveMissionId: activityId ?? current.lastActiveMissionId,
      missionStatus: next,
      missionStartedAt: current.missionStartedAt ?? systemClock.now().toISOString(),
      demoReady: current.demoReady,
      awayStartedAt: current.awayStartedAt,
    };
    progressRepository.save({
      ...progress,
      missions: { ...progress.missions, [childId]: mission },
    });
    return mission;
  },
  setStatus(childId: string, status: MissionLifecycle): ActiveMission {
    const progress = progressRepository.get();
    const current = progress.missions[childId] ?? emptyMission();
    const from = fromLegacyStatus(current.missionStatus);
    const next = nextMissionState(from, status);
    if (from === next && current.missionStatus === next) return current;
    const mission: ActiveMission = {
      ...current,
      lastActiveMissionId: current.lastActiveMissionId,
      missionStatus: next,
    };
    progressRepository.save({
      ...progress,
      missions: { ...progress.missions, [childId]: mission },
    });
    return mission;
  },
  beginRealWorld(childId: string, activityId: string): ActiveMission {
    missionService.start(childId, activityId);
    return missionService.apply(childId, "start_real_world", activityId);
  },
  returnFromAway(childId: string): ActiveMission {
    return missionService.apply(childId, "return");
  },
  markAwayStarted(childId: string): ActiveMission {
    const progress = progressRepository.get();
    const current = progress.missions[childId] ?? emptyMission();
    if (current.awayStartedAt || current.missionStatus !== "away") return current;
    const mission: ActiveMission = {
      ...current,
      awayStartedAt: systemClock.now().toISOString(),
    };
    progressRepository.save({
      ...progress,
      missions: { ...progress.missions, [childId]: mission },
    });
    return mission;
  },
  complete(childId: string): ActiveMission {
    const from = fromLegacyStatus(missionService.get(childId).missionStatus);
    if (from === "away") missionService.apply(childId, "return");
    return missionService.apply(childId, "complete");
  },
  markDemoReady(childId: string): ActiveMission {
    const progress = progressRepository.get();
    const current = progress.missions[childId] ?? emptyMission();
    if (current.demoReady || current.missionStatus !== "digital_demo") return current;
    const mission: ActiveMission = { ...current, demoReady: true };
    progressRepository.save({
      ...progress,
      missions: { ...progress.missions, [childId]: mission },
    });
    return mission;
  },
  resumePath(childId: string): string | null {
    const mission = missionService.get(childId);
    return resumePath(
      mission.lastActiveMissionId,
      fromLegacyStatus(mission.missionStatus),
    );
  },
  hasWelcome(childId: string): boolean {
    return progressRepository.get().welcomedChildIds.includes(childId);
  },
  markWelcome(childId: string) {
    const progress = progressRepository.get();
    if (progress.welcomedChildIds.includes(childId)) return;
    progressRepository.save({
      ...progress,
      welcomedChildIds: [...progress.welcomedChildIds, childId],
    });
  },
};
