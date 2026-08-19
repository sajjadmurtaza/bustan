export type AwayRecoveryState = {
  started: boolean;
  showReturn: boolean;
  remainingMs: number;
};

export function awayRecoveryState(
  awayStartedAt: string | undefined,
  now: Date,
  returnDelayMs: number,
): AwayRecoveryState {
  if (!awayStartedAt) {
    return { started: false, showReturn: false, remainingMs: 0 };
  }
  const startedAtMs = Date.parse(awayStartedAt);
  if (!Number.isFinite(startedAtMs)) {
    return { started: false, showReturn: false, remainingMs: 0 };
  }
  const elapsed = Math.max(0, now.getTime() - startedAtMs);
  const remainingMs = Math.max(0, returnDelayMs - elapsed);
  return { started: true, showReturn: remainingMs === 0, remainingMs };
}
