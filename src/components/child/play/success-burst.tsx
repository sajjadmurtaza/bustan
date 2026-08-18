"use client";

import { Celebration } from "@/components/child/celebration/celebration";
import type { CelebrationType } from "@/domains/celebration/types";

export function SuccessBurst({
  active,
  achievement = "placed",
  type = "sparkles",
}: {
  active: boolean;
  achievement?: string;
  type?: CelebrationType;
}) {
  if (!active) return null;
  return (
    <Celebration
      intensity="micro"
      achievement={achievement}
      type={type}
      playSound={false}
    />
  );
}
