import { celebrationConfig, isWorshipActivity } from "./config";
import { celebrationCoverage } from "./coverage";
import {
  celebrationMessageKey,
  celebrationTone,
  celebrationTypesForTone,
  normalizeCelebrationCategory,
} from "./theme";
import type { CelebrationRequest, CelebrationType, ResolvedCelebration } from "./types";

export function celebrationKey(request: CelebrationRequest): string {
  return `${request.intensity}:${request.achievement}`;
}

export function resolveCelebration(request: CelebrationRequest): ResolvedCelebration {
  const category = normalizeCelebrationCategory(request.category);
  const tone = celebrationTone(category, request.activityId);
  const calm = tone === "calm" || isWorshipActivity(request.activityId);
  const preset = celebrationConfig[request.intensity];
  const types = request.type
    ? ([request.type] as readonly CelebrationType[])
    : celebrationTypesForTone(tone);
  const particleCount = calm
    ? Math.min(preset.particleCount, request.intensity === "micro" ? 2 : 8)
    : preset.particleCount;

  return {
    key: celebrationKey(request),
    intensity: request.intensity,
    types,
    tone,
    messageKey: celebrationMessageKey(tone, request.activityId),
    particleCount,
    durationMs: preset.durationMs,
    calm,
    coverage: celebrationCoverage(request.intensity),
  };
}
