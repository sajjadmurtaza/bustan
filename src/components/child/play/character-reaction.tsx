"use client";

import { Character } from "@/components/characters/character";
import {
  guideState,
  type HintLevel,
  type PlayPhase,
} from "@/domains/child-play/play-machine";
import type { CharacterId } from "@/lib/types";

export function CharacterReaction({
  id,
  phase,
  hintLevel,
  size = 120,
}: {
  id: CharacterId;
  phase: PlayPhase;
  hintLevel: HintLevel;
  size?: number;
}) {
  return (
    <Character
      id={id}
      state={guideState(phase, hintLevel)}
      size={size}
      motion={hintLevel >= 2 && id === "misk" ? "attention" : "still"}
    />
  );
}
