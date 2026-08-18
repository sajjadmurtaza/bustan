import { STRETCH_STEPS } from "./stretch-path-progress-types";

export type SavedStretchProgress = {
  demoType: "stretch-path";
  currentStep: number;
  complete: boolean;
};

const PREFIX = "bustan.demo.stretch-path.";

export function stretchProgressKey(childId: string): string {
  return `${PREFIX}${childId}`;
}

export function parseStretchProgress(raw: string | null): SavedStretchProgress | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as {
      demoType?: unknown;
      currentStep?: unknown;
      complete?: unknown;
    };
    if (value.demoType !== "stretch-path") return null;
    const step = Number(value.currentStep);
    if (!Number.isInteger(step) || step < 0) return null;
    const currentStep = Math.min(step, STRETCH_STEPS.length);
    const complete = value.complete === true || currentStep >= STRETCH_STEPS.length;
    return {
      demoType: "stretch-path",
      currentStep: complete ? STRETCH_STEPS.length : currentStep,
      complete,
    };
  } catch {
    return null;
  }
}

export function loadStretchProgress(childId: string): SavedStretchProgress | null {
  if (typeof localStorage === "undefined") return null;
  return parseStretchProgress(localStorage.getItem(stretchProgressKey(childId)));
}

export function saveStretchProgress(
  childId: string,
  progress: SavedStretchProgress,
): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(stretchProgressKey(childId), JSON.stringify(progress));
}
