import { prefersReducedMotion } from "@/shared/lib/reduced-motion";

export function celebrationReduceMotion(
  osPrefers: boolean,
  parentSetting: boolean,
): boolean {
  return prefersReducedMotion(osPrefers, parentSetting);
}

export function celebrationAudio(soundEnabled: boolean, voiceEnabled: boolean) {
  return {
    playSound: soundEnabled,
    speak: voiceEnabled,
  };
}
