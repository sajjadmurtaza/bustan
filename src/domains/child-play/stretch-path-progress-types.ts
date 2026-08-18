export const STRETCH_STEPS = ["stand", "reach", "step", "balance", "rest"] as const;
export type StretchStep = (typeof STRETCH_STEPS)[number];
