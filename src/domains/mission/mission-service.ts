import { progressRepository } from "@/repositories/progress-repository";
import {
  fromLegacyStatus,
  nextMissionState,
  resumePath,
  type MissionLifecycle,
} from "@/domains/missions/model/mission-machine";
import { systemClock } from "@/shared/lib/clock";
import type { ActiveMission } from "@/lib/types";

const emptyMission = (): ActiveMission => ({
  lastActiveMissionId: null,
  missionStatus: null,
  missionStartedAt: null,
});

export const missionService = {
  get(childId: string): ActiveMission {
    return progressRepository.get().missions[childId] ?? emptyMission();
  },
  start(childId: string, activityId: string): ActiveMission {
    const progress = progressRepository.get();
    const current = progress.missions[childId] ?? emptyMission();
    if (
      current.lastActiveMissionId === activityId &&
      (current.missionStatus === "digital_demo" ||
        current.missionStatus === "away" ||
        current.missionStatus === "ready_to_reflect")
    ) {
      return current;
    }
    const mission: ActiveMission = {
      lastActiveMissionId: activityId,
      missionStatus: "digital_demo",
      missionStartedAt: systemClock.now().toISOString(),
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
    if (from === status) return current;
    const next = nextMissionState(from, status);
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
