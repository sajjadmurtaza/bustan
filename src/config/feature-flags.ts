export const features = {
  ramadanWorld: false,
  voiceNarration: false,
  aiParentAssistant: false,
  visualRegression: false,
} as const;

export type FeatureFlag = keyof typeof features;
