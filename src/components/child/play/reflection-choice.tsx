"use client";

export type ReflectionFace = "loved" | "okay" | "did_not_enjoy";

export function ReflectionChoice({
  value,
  selected,
  label,
  onSelect,
}: {
  value: ReflectionFace;
  selected: boolean;
  label: string;
  onSelect: (value: ReflectionFace) => void;
}) {
  const face = {
    loved: <circle cx="24" cy="24" r="20" fill="#f4c95d" />,
    okay: <circle cx="24" cy="24" r="20" fill="#d8eef6" />,
    did_not_enjoy: <circle cx="24" cy="24" r="20" fill="#e8d9b0" />,
  }[value];
  const mouth = {
    loved: "M16 28 Q24 36 32 28",
    okay: "M16 30 H32",
    did_not_enjoy: "M16 32 Q24 26 32 32",
  }[value];

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(value)}
      className={`flex min-h-24 flex-col items-center justify-center rounded-[1.6rem] px-2 text-sm font-bold ${
        selected ? "bg-[#f4c95d]" : "bg-[#fffaf0]"
      }`}
    >
      <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden>
        {face}
        <circle cx="18" cy="20" r="2" fill="#1b2b4b" />
        <circle cx="30" cy="20" r="2" fill="#1b2b4b" />
        <path d={mouth} fill="none" stroke="#1b2b4b" strokeWidth="2" />
      </svg>
      {label}
    </button>
  );
}
