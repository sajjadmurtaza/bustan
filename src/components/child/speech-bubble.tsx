"use client";

export function SpeechBubble({
  speaker,
  children,
}: {
  speaker: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-w-0 max-w-md flex-1 touch-pan-y rounded-[1.6rem] rounded-bl-sm bg-white px-5 py-4 shadow-[0_10px_30px_rgba(38,50,56,0.08)] ring-1 ring-[#ffd84d]/70">
      <p className="text-sm font-extrabold tracking-wide text-emerald">{speaker}</p>
      <p className="mt-1 break-words text-[length:var(--child-speech)] font-semibold leading-snug text-navy">
        {children}
      </p>
    </div>
  );
}
