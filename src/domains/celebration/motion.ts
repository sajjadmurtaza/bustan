export function celebrationReduceMotion(
  osPrefers: boolean,
  parentSetting: boolean,
): boolean {
  return osPrefers || parentSetting;
}

export function celebrationAudio(soundEnabled: boolean, voiceEnabled: boolean) {
  return {
    playSound: soundEnabled,
    speak: voiceEnabled,
  };
}
