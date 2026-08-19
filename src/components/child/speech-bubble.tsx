"use client";

import { childSurface } from "@/shared/design/tokens";

export function SpeechBubble({
  speaker,
  children,
}: {
  speaker: string;
  children: React.ReactNode;
}) {
  return (
    <div className={childSurface.paper}>
      <p className="text-sm font-extrabold tracking-wide text-emerald">{speaker}</p>
      <p className="mt-1 break-words text-[length:var(--child-speech)] font-semibold leading-snug text-navy">
        {children}
      </p>
    </div>
  );
}
