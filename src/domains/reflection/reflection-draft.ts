import type { ReflectionDraft } from "@/lib/types";
import { progressRepository } from "@/repositories/progress-repository";

export const reflectionDraftService = {
  get(childId: string, activityId: string): ReflectionDraft | null {
    const draft = progressRepository.get().reflectionDrafts?.[childId];
    return draft?.activityId === activityId ? draft : null;
  },
  save(draft: ReflectionDraft): ReflectionDraft {
    const progress = progressRepository.get();
    progressRepository.save({
      ...progress,
      reflectionDrafts: { ...(progress.reflectionDrafts ?? {}), [draft.childId]: draft },
    });
    return draft;
  },
  clear(childId: string): void {
    const progress = progressRepository.get();
    if (!progress.reflectionDrafts?.[childId]) return;
    const reflectionDrafts = { ...progress.reflectionDrafts };
    delete reflectionDrafts[childId];
    progressRepository.save({ ...progress, reflectionDrafts });
  },
};
