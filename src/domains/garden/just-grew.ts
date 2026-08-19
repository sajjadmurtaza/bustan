export const JUST_GREW_KEY = "bustan.justGrew";

export type JustGrew = {
  activityId: string;
  category: "think" | "build" | "nature" | "move" | "create" | "deen";
  completionId: string;
  drawingUrl?: string;
};

export function parseJustGrew(raw: string | null | undefined): JustGrew | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<JustGrew>;
    if (!value.activityId || !value.category || !value.completionId) return null;
    return {
      activityId: value.activityId,
      category: value.category,
      completionId: value.completionId,
      drawingUrl: value.drawingUrl,
    };
  } catch {
    return null;
  }
}

let memory: JustGrew | null = null;

export function stashJustGrew(value: JustGrew) {
  memory = value;
  sessionStorage.setItem(JUST_GREW_KEY, JSON.stringify(value));
}

export function readJustGrew(): JustGrew | null {
  return memory ?? parseJustGrew(sessionStorage.getItem(JUST_GREW_KEY));
}

export function clearJustGrew() {
  memory = null;
  sessionStorage.removeItem(JUST_GREW_KEY);
}
