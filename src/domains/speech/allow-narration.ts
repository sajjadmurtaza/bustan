/** Autoplay follows the parent Voice setting. A speaker tap always may speak. */
export function allowNarration(voiceEnabled: boolean, replay = false) {
  return voiceEnabled || replay;
}
