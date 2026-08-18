import type { CelebrationCoverage, CelebrationIntensity } from "./types";

export function celebrationCoverage(
  intensity: CelebrationIntensity,
): CelebrationCoverage {
  return intensity === "micro" ? "local" : "viewport";
}
