export function BookPicture({
  className = "h-20 w-20",
  tone = "clay",
}: {
  className?: string;
  tone?: "clay" | "teal";
}) {
  const cover = tone === "teal" ? "#1f8a6e" : "#c9844a";
  const pages = "#fff6e4";
  return (
    <svg viewBox="0 0 80 72" className={className} aria-hidden>
      <rect x="10" y="16" width="52" height="44" rx="4" fill={cover} />
      <path d="M14 20 H58 V56 H14 Z" fill={pages} />
      <path d="M16 28 H54 M16 36 H50 M16 44 H52" stroke="#d8c4a4" strokeWidth="2" />
      <rect x="8" y="14" width="8" height="48" rx="2" fill={cover} />
    </svg>
  );
}

export function PlankPicture({ className = "h-16 w-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 36" className={className} aria-hidden>
      <rect x="4" y="8" width="112" height="20" rx="4" fill="#8b5a2b" />
      <path d="M16 12 H100" stroke="#c9844a" strokeWidth="2" opacity="0.7" />
      <circle cx="22" cy="18" r="2" fill="#5b331d" />
      <circle cx="98" cy="18" r="2" fill="#5b331d" />
    </svg>
  );
}

export function CoinPicture({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <circle cx="32" cy="32" r="22" fill="#f4c95d" />
      <circle cx="32" cy="32" r="16" fill="none" stroke="#e07a3d" strokeWidth="3" />
      <path d="M32 20 V44 M24 28 H40" stroke="#c9844a" strokeWidth="3" />
    </svg>
  );
}
