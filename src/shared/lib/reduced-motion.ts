export function prefersReducedMotion(osPrefers: boolean, parentSetting: boolean) {
  return osPrefers || parentSetting;
}
