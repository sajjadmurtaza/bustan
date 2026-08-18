export const PLANT_TOOLS = ["bean", "soil", "water", "sun"] as const;
export type PlantTool = (typeof PLANT_TOOLS)[number];

export function nextPlantTool(done: readonly PlantTool[]): PlantTool | null {
  return PLANT_TOOLS.find((tool) => !done.includes(tool)) ?? null;
}

export function isCorrectPlantTool(tool: PlantTool, done: readonly PlantTool[]): boolean {
  return nextPlantTool(done) === tool;
}

export function placePlantTool(done: readonly PlantTool[], tool: PlantTool): PlantTool[] {
  if (done.includes(tool) || !isCorrectPlantTool(tool, done)) return [...done];
  return [...done, tool];
}

export function isPlantComplete(done: readonly PlantTool[]): boolean {
  return PLANT_TOOLS.every((tool) => done.includes(tool));
}
