import { createId } from "@/lib/ids";
import { progressRepository } from "@/repositories/progress-repository";
import { missionService } from "@/domains/mission/mission-service";
import { systemClock } from "@/shared/lib/clock";
import type { Completion } from "@/lib/types";

export const reflectionService = {
  listForChild(childId: string): Completion[] {
    return progressRepository
      .get()
      .completions.filter((completion) => completion.childId === childId);
  },
  record(
    input: Omit<Completion, "id" | "completedAt"> & { completedAt?: string },
  ): Completion {
    const progress = progressRepository.get();
    const mission = progress.missions[input.childId];
    const startedAt = mission?.missionStartedAt;
    const already = progress.completions.find(
      (item) =>
        item.childId === input.childId &&
        item.activityId === input.activityId &&
        Boolean(startedAt) &&
        item.completedAt >= (startedAt ?? ""),
    );
    if (already && mission?.lastActiveMissionId === input.activityId) {
      if (mission.missionStatus !== "completed") {
        if (mission.missionStatus === "away") {
          missionService.setStatus(input.childId, "ready_to_reflect");
        }
        if (missionService.get(input.childId).missionStatus !== "completed") {
          missionService.setStatus(input.childId, "completed");
        }
      }
      return already;
    }
    const completion: Completion = {
      ...input,
      id: createId("done"),
      completedAt: input.completedAt ?? systemClock.now().toISOString(),
    };
    progressRepository.save({
      ...progress,
      completions: [...progress.completions, completion],
    });
    if (progress.missions[input.childId]?.lastActiveMissionId === input.activityId) {
      const status = progress.missions[input.childId]?.missionStatus;
      if (status === "away") {
        missionService.setStatus(input.childId, "ready_to_reflect");
      }
      if (status !== "completed") {
        missionService.setStatus(input.childId, "completed");
      }
    }
    return completion;
  },
};
