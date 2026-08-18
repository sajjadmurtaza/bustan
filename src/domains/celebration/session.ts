type SessionStatus = "playing" | "done";

const claims = new Map<string, SessionStatus>();

export function beginCelebration(key: string): "start" | "already-playing" | "done" {
  const current = claims.get(key);
  if (current === "done") return "done";
  if (current === "playing") return "already-playing";
  claims.set(key, "playing");
  return "start";
}

export function finishCelebration(key: string): boolean {
  if (claims.get(key) === "done") return false;
  claims.set(key, "done");
  return true;
}

export function celebrationStatus(key: string): SessionStatus | null {
  return claims.get(key) ?? null;
}

export function resetCelebrationSession() {
  claims.clear();
}
