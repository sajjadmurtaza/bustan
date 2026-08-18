"use client";

export function SpeechBubble({
  speaker,
  children,
}: {
  speaker: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative max-w-md rounded-[1.6rem] rounded-bl-sm bg-[#fffaf0] px-5 py-4 shadow-[0_10px_30px_rgba(27,43,75,0.08)] ring-1 ring-[#e8d9b0]">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald">
        {speaker}
      </p>
      <p className="mt-1 text-lg leading-snug text-navy">{children}</p>
    </div>
  );
}
