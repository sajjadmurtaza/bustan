import { PLANT_TOOLS, type PlantTool } from "./plant-bean";

export type SavedBeanProgress = {
  placed: readonly PlantTool[];
  complete: boolean;
};

const PREFIX = "bustan.plant-bean.";

export function beanProgressKey(childId: string): string {
  return `${PREFIX}${childId}`;
}

export function parseBeanProgress(raw: string | null): SavedBeanProgress | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as { placed?: unknown; complete?: unknown };
    const rawPlaced = value.placed;
    const placed = Array.isArray(rawPlaced)
      ? PLANT_TOOLS.filter((tool) => rawPlaced.includes(tool))
      : [];
    return { placed, complete: value.complete === true || placed.length === 3 };
  } catch {
    return null;
  }
}

export function loadBeanProgress(childId: string): SavedBeanProgress | null {
  if (typeof localStorage === "undefined") return null;
  return parseBeanProgress(localStorage.getItem(beanProgressKey(childId)));
}

export function saveBeanProgress(childId: string, progress: SavedBeanProgress): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(beanProgressKey(childId), JSON.stringify(progress));
}
