"use client";

import type { ReactNode } from "react";
import { VisualHint } from "@/components/child/play/visual-hint";
import type { HintLevel } from "@/domains/child-play/play-machine";

export function CurrentTarget({
  active,
  hintLevel = 1,
  children,
}: {
  active: boolean;
  tapLabel?: string;
  hintLevel?: HintLevel;
  children: ReactNode;
}) {
  return (
    <div className={`relative ${active ? "z-10" : "opacity-40 grayscale-[0.25]"}`}>
      <VisualHint level={active ? hintLevel : 0}>
        <div
          className={
            active
              ? "rounded-[1.8rem] ring-4 ring-[#ffd84d] shadow-[0_0_0_8px_rgba(255,216,77,0.4)]"
              : undefined
          }
        >
          {children}
        </div>
      </VisualHint>
    </div>
  );
}

export function PlayCoach({
  prompt,
  nextLabel,
  step,
  total,
}: {
  prompt: string;
  nextLabel?: string;
  step?: number;
  total?: number;
}) {
  return (
    <div className="min-w-0 touch-pan-y">
      <p
        dir="auto"
        className="max-w-xs text-[length:var(--child-question)] font-extrabold leading-none text-navy"
        aria-live="polite"
        data-testid="play-prompt"
      >
        {prompt}
      </p>
      {step && total ? (
        <p
          className="mt-2 text-[length:var(--child-min)] font-extrabold text-navy/55"
          data-testid="play-progress"
        >
          {step} / {total}
        </p>
      ) : null}
      {nextLabel ? (
        <p
          dir="auto"
          className="mt-1 text-[length:var(--child-min)] font-extrabold text-emerald"
        >
          {nextLabel}
        </p>
      ) : null}
    </div>
  );
}
