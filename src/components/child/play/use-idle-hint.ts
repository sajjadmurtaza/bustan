"use client";

import { useCallback, useEffect, useState } from "react";
import {
  hintLevelFromIdle,
  type HintLevel,
  type IdleTiming,
} from "@/domains/child-play/play-machine";
import { childIdle } from "@/shared/design/tokens";

export function useIdleHint(
  active: boolean,
  timing: IdleTiming = childIdle,
): { level: HintLevel; bump: () => void } {
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());

  const bump = useCallback(() => {
    const t = Date.now();
    setStartedAt(t);
    setNow(t);
  }, []);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setNow(Date.now()), 400);
    return () => window.clearInterval(id);
  }, [active]);

  return { level: active ? hintLevelFromIdle(now - startedAt, timing) : 0, bump };
}
